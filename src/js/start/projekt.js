/* Die Seite eines Projekts. Jede App hat dieselben Abschnitte in derselben Reihenfolge:
     Kopf · Bilder · Worum es geht · Was die App kann · Was mir wichtig ist · Auf einen Blick · Nächste App
   Was fehlt, fällt weg. Die Wörter stehen in texte.de.js und texte.en.js unter apps.<id>.
   Bilder, Preis, Version und Daten holt die Seite aus dem Play Store (netlify/functions/store.mjs), hier steht nichts davon fest.
   Gebraucht von der Unterseite der Bühne und von der schlichten Seite ohne Bühne. */

const SKELETON = 4;   // so viele leere Rahmen stehen, bis die Bilder da sind
const rows = (list, cls) => `<dl class="d-rows${cls || ''}">${list.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const sec = (h, title, body, attr) => `<section class="d-sec"${attr || ''}><${h} class="d-kind">${title}</${h}>${body}</section>`;
const pairs = o => Object.values(o).map(v => [v.title, v.text]);

export const projekt = ({ txt, lang }) => {
  const words = (navigator.language || '').startsWith(lang) ? navigator.language : lang;
  const date = iso => new Intl.DateTimeFormat(words, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
  const price = p => (p.amount === 0 ? txt('page.free') : new Intl.NumberFormat(words, { style: 'currency', currency: p.currency }).format(p.amount));

  // one request per app and visit; null when the store cannot be reached
  const asked = {};
  const store = a => asked[a.id] || (asked[a.id] = a.store
    ? fetch(`/api/store/${a.id}/${lang}`).then(r => (r.ok ? r.json() : null)).catch(() => null)
    : Promise.resolve(null));

  // what the store knows comes from the store; words written by hand fill in the rest
  const info = (a, s) => {
    const own = a.info || {}, v = Object.assign({}, own), out = [];
    if (a.status) v.state = txt('status.' + a.status);
    if (s) {
      if (s.android) v.device = txt('page.android', { n: String(s.android).replace(/\.0$/, '') });
      if (s.price) v.price = price(s.price);
      if (s.version) v.version = s.version;
      if (s.released) v.released = date(s.released);
      if (s.updated) v.updated = date(s.updated);
    }
    for (const k of ['state', 'device', 'price', 'version', 'released', 'updated', 'languages', 'account']) if (v[k]) out.push([txt('info.' + k), v[k]]);
    return rows(out, ' d-info');
  };

  // h: Überschriftenebene der Abschnitte
  const sections = (a, h) => (a.store ? `<div class="d-shots" data-shots role="group" aria-label="${txt('page.shots')}">${'<i class="d-shot"></i>'.repeat(SKELETON)}</div>` : '')
    + sec(h, txt('page.story'), `<div class="d-story">${a.story.map(p => `<p>${p}</p>`).join('')}</div>`)
    + sec(h, txt('page.can'), rows(pairs(a.can)))
    + (a.values ? sec(h, txt('page.values'), rows(pairs(a.values))) : '')
    + sec(h, txt('page.info'), info(a, null), ' data-info');

  // puts pictures and facts from the store into a page made by sections(); without an answer the pictures go
  const fillStore = (a, box) => store(a).then(s => {
    const strip = box.querySelector('[data-shots]'), facts = box.querySelector('[data-info] dl');
    if (facts && s) facts.outerHTML = info(a, s);
    if (!strip) return;
    if (!s || !s.shots || !s.shots.length) return strip.remove();
    strip.replaceChildren(...s.shots.map((p, i) => {
      const img = new Image(p.w, p.h); img.className = 'd-shot'; img.draggable = false; img.decoding = 'async'; if (i > 4) img.loading = 'lazy';
      img.alt = txt('page.shot', { name: a.name, n: i + 1, all: s.shots.length });
      img.onerror = () => { img.remove(); if (!strip.children.length) strip.remove(); };
      img.src = p.src; return img; }));
    strip.tabIndex = 0; drag(strip); });

  return { store, sections, fillStore };
};

// with a mouse the row of pictures can be pulled; wheel, keys and the scroll bar work anyway
const drag = el => { let x0 = null, s0 = 0;
  el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0 || e.offsetY > el.clientHeight) return; x0 = e.clientX; s0 = el.scrollLeft; el.setPointerCapture(e.pointerId); el.classList.add('pull'); });
  el.addEventListener('pointermove', e => { if (x0 !== null) el.scrollLeft = s0 - (e.clientX - x0); });
  const end = () => { x0 = null; el.classList.remove('pull'); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); };
