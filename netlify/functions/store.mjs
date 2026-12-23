/* Angaben und Bilder einer App aus ihrem Eintrag im Play Store, immer in der aktuellen Fassung.
     /api/store/travelflow/de            Preis, Version, Daten und die Liste der Bilder
     /api/store/travelflow/de/<kennung>  eines dieser Bilder
   Die Seite fragt nur hier an, Besucher laden also nichts von Google. Netlify merkt sich die Antworten eine Weile (KEEP).
   Google hat dafür keine offizielle Schnittstelle: Gelesen wird die öffentliche Seite des Eintrags. Ändert Google deren Aufbau,
   fehlt hier die einzelne Angabe oder die Antwort ist 502. Die Website lässt dann weg, was fehlt, und zeigt nie etwas Altes. */
import { createHash } from 'node:crypto';
import { APPS } from '../../src/js/start/inhalt.js';

export const config = { path: ['/api/store/:app/:lang', '/api/store/:app/:lang/:shot'] };

const REGION = { de: 'DE', en: 'US' };
const MAX_SHOTS = 8, WIDTH = 720;
const KEEP = { info: 'public, durable, max-age=3600, stale-while-revalidate=86400', shot: 'public, durable, max-age=604800' };

const attempt = f => { try { return f() ?? null; } catch { return null; } };
const day = seconds => (Number.isFinite(seconds) ? new Date(seconds * 1000).toISOString().slice(0, 10) : null);

/* liest die Seite des Eintrags; jede Angabe für sich, damit eine fehlende die anderen nicht mitnimmt */
export function parse(html) {
  let app = null;
  for (const m of html.matchAll(/AF_initDataCallback\(\{key: '[^']*'.*?data:(.*?), sideChannel: \{\}\}\);<\/script>/gs)) {
    const d = attempt(() => JSON.parse(m[1])[1][2]);
    if (Array.isArray(d) && typeof attempt(() => d[0][0]) === 'string' && Array.isArray(d[78])) { app = d; break; }
  }
  if (!app) return null;
  const offer = attempt(() => JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]).offers[0]);
  const more = app.find(x => x && typeof x === 'object' && !Array.isArray(x) && '146' in x) || {};
  const seen = new Set(), shots = [];
  for (const s of attempt(() => app[78][0]) || []) {
    const url = attempt(() => s[3][2]), size = attempt(() => s[2]);
    // nur hochkante Bilder vom Telefon: Die Liste enthält auch die breite Titelgrafik, und dieselben Bilder mehrfach
    if (!url || !size || seen.has(url) || size[0] <= size[1]) continue;
    seen.add(url); shots.push({ url, h: size[0], w: size[1] });
  }
  return { price: offer && Number.isFinite(Number(offer.price)) ? { amount: Number(offer.price), currency: offer.priceCurrency } : null,
    version: attempt(() => more['141'][0][0][0]), android: attempt(() => more['141'][1][1][0][0][1]),
    released: attempt(() => day(app[10][1][0])), updated: attempt(() => day(more['146'][0][1][0])), shots };
}

const listing = async (app, lang) => {
  const url = new URL(app.store); url.searchParams.set('hl', lang); url.searchParams.set('gl', REGION[lang]);
  const r = await fetch(url, { headers: { 'Accept-Language': lang }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error('Play Store antwortet mit ' + r.status);
  const d = parse(await r.text());
  if (!d) throw new Error('Aufbau des Eintrags nicht erkannt');
  d.shots = d.shots.slice(0, MAX_SHOTS).map(s => ({ ...s, id: createHash('sha256').update(s.url).digest('hex').slice(0, 16) }));
  return d;
};

const none = status => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export default async (req, context) => {
  const { app: id, lang, shot } = context.params;
  const app = APPS.find(a => a.id === id && a.store);
  if (!app || !REGION[lang]) return none(404);
  try {
    const d = await listing(app, lang);
    if (!shot) {
      const { shots, ...facts } = d;
      return Response.json({ ...facts, shots: shots.map(s => ({ src: `/api/store/${id}/${lang}/${s.id}`, w: s.w, h: s.h })) },
        { headers: { 'Cache-Control': 'public, max-age=300', 'Netlify-CDN-Cache-Control': KEEP.info } });
    }
    const s = d.shots.find(x => x.id === shot);                       // nur Bilder aus dem Eintrag, keine beliebigen Adressen
    if (!s) return none(404);
    // -rw: als WebP, -v1: die kleine, verlustbehaftete Fassung (rund 30 statt 250 KB)
    const r = await fetch(`${s.url}=w${WIDTH}-rw-v1`, { signal: AbortSignal.timeout(8000) });
    if (!r.ok || !/^image\//.test(r.headers.get('content-type') || '')) throw new Error('Bild antwortet mit ' + r.status);
    return new Response(r.body, { headers: { 'Content-Type': r.headers.get('content-type'), 'Cache-Control': 'public, max-age=86400', 'Netlify-CDN-Cache-Control': KEEP.shot } });
  } catch (e) { console.error(`${id} ${lang}:`, e.message); return none(502); }
};
