/* Die Seite eines Projekts. Jede App hat dieselben Teile in derselben Reihenfolge:
     Kopf · eine Frage mit kurzer Antwort · etwas zum Ausprobieren · Bilder · Fehlt mit Absicht · Angaben · Nächste App
   Was fehlt, fällt weg. Die Wörter stehen in texte.de.js und texte.en.js unter apps.<id>, das Ausprobieren in probe.js.
   Bilder, Preis und Version holt die Seite aus dem Play Store (netlify/functions/store.mjs), hier steht nichts davon fest.
   Gebraucht von der Unterseite der Bühne und von der schlichten Seite ohne Bühne (dort ohne das Ausprobieren). */

const SKELETON = 4;   // so viele leere Rahmen stehen, bis die Bilder da sind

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
    const v = Object.assign({}, a.info);
    if (a.status) v.state = txt('status.' + a.status);
    if (s) {
      if (s.android) v.device = txt('page.android', { n: String(s.android).replace(/\.0$/, '') });
      if (s.price) v.price = price(s.price);
      if (s.version) v.version = s.updated ? txt('page.version', { n: s.version, date: date(s.updated) }) : s.version;
    }
    return `<dl class="d-info">${['state', 'device', 'price', 'version'].filter(k => v[k]).map(k => `<div><dt>${txt('info.' + k)}</dt><dd>${v[k]}</dd></div>`).join('')}</dl>`;
  };

  // h: Überschriftenebene; play: mit dem Teil zum Ausprobieren
  const sections = (a, h, play) => `<section class="d-ask"><${h}>${a.ask}</${h}><div class="d-story">${a.answer.map(p => `<p>${p}</p>`).join('')}</div></section>`
    + (play ? `<div class="d-play" data-play="${a.scene}"></div>` : '')
    + (a.store ? `<div class="d-shots" data-shots role="group" aria-label="${txt('page.shots')}">${'<i class="d-shot"></i>'.repeat(SKELETON)}</div>` : '')
    + `<section class="d-without"><${h} class="d-kind">${txt('page.without')}</${h}><ul>${a.without.map(w => `<li><s>${w}</s></li>`).join('')}</ul></section>`
    + `<section class="d-facts" data-info aria-label="${txt('page.info')}">${info(a, null)}</section>`;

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
