/* Das Stück zum Ausprobieren auf jeder Projektseite. Es zeigt in einem Bild, worum es bei der App geht:
     route    Zettel, Mails und Chats liegen durcheinander. Beim Scrollen ordnen sie sich zu einem Reiseplan auf der Linie.
     balance  Ausgaben antippen, der Rest des Monats rechnet mit. Die Linie ist so lang wie das, was übrig ist.
     orbit    Den Akzentpunkt über die Linie ziehen. Aus Tagen wird eine Galaxie aus 1000 Punkten.
   Neue App: eine weitere Funktion in PROBE unter dem Namen ihrer Szene. Wörter: apps.<id>.demo. Braucht gsap. */

const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const css = (el, name) => getComputedStyle(el).getPropertyValue(name).trim();

const PROBE = {
  route(box, { words: T }) {
    const ORDER = ['flight', 'hotel', 'train', 'room'], KEYS = [...ORDER, 'reply'];
    const MESS = { wide: [[.03, .16, -7], [.37, .02, 4], [.7, .2, -4], [.16, .6, 5], [.55, .63, -6]], tall: [[0, .02, -5], [.3, .2, 4], [0, .4, -3], [.26, .6, 5], [.04, .8, -6]] };
    box.innerHTML = '<svg aria-hidden="true"><path/>' + '<circle class="stop" r="0"/>'.repeat(ORDER.length) + '<circle class="dot" r="10"/></svg><ul>'
      + KEYS.map(k => { const w = T[k]; return `<li class="scrap ${k}"><div class="raw"><small>${w.from}</small>${w.raw}</div>${w.title ? `<div class="neat"><small>${w.day}</small><b>${w.title}</b><span>${w.state}</span></div>` : ''}</li>`; }).join('') + '</ul>';
    const svg = box.firstChild, path = svg.firstChild, stops = [...svg.querySelectorAll('.stop')], dot = svg.lastChild, cards = [...box.querySelectorAll('.scrap')];
    const s = { m: 0 }, N = 180, TOP = 112; let W = 0, H = 0, wide = true, neat = false;
    const stopAt = i => (wide ? [i * W / 4 + 12, TOP] : [12, 34 + i * (H - 50) / 4]);
    // one and the same line: a tangle at m = 0, the way through the trip at m = 1
    const at = t => { const m = gsap.parseEase('power3.inOut')(clamp(s.m * 1.5 - t * .5, 0, 1));
      const mx = W * (.5 + .46 * Math.sin(9.1 * t + .3)), my = H * (.48 + .4 * Math.sin(14.3 * t + 1.1));
      return wide ? [lerp(mx, 3 + t * (W - 14), m), lerp(my, TOP, m)] : [lerp(mx, 12, m), lerp(my, 6 + t * (H - 18), m)]; };
    const draw = () => { let d = '', p; for (let i = 0; i < N; i++) { p = at(i / (N - 1)); d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
      path.setAttribute('d', d); dot.setAttribute('cx', p[0]); dot.setAttribute('cy', p[1]);
      stops.forEach((c, i) => { const q = stopAt(i); c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); c.setAttribute('r', 8 * clamp(s.m * 5 - 3 - i * .35, 0, 1)); }); };
    const home = (i, tidy) => { if (!tidy) { const p = MESS[wide ? 'wide' : 'tall'][i], w = cards[i].offsetWidth; return { x: Math.min(p[0] * W, W - w), y: p[1] * H, rotation: p[2], opacity: 1 }; }
      if (i >= ORDER.length) return { y: H, rotation: 24, opacity: 0 };
      const q = stopAt(i); return { x: wide ? q[0] - 12 : 40, y: wide ? TOP + 34 : q[1] - 34, rotation: 0, opacity: 1 }; };
    const set = tidy => { if (tidy === neat) return; neat = tidy; box.classList.toggle('tidy', tidy);
      gsap.to(s, { m: tidy ? 1 : 0, duration: 1.5, ease: 'none', overwrite: true, onUpdate: draw });
      cards.forEach((c, i) => gsap.to(c, { ...home(i, tidy), duration: 1, delay: (tidy ? .15 : 0) + i * .07, ease: tidy ? 'back.out(1.25)' : 'power3.out', overwrite: true })); };
    // any scrap can be picked up; in the plan it goes back to its place
    cards.forEach((c, i) => { let x0, y0, bx, by, on = false;
      c.addEventListener('pointerdown', e => { if (e.button) return; on = true; x0 = e.clientX; y0 = e.clientY; bx = +gsap.getProperty(c, 'x'); by = +gsap.getProperty(c, 'y'); c.setPointerCapture(e.pointerId); c.style.zIndex = 3; gsap.to(c, { scale: 1.05, duration: .2, overwrite: true }); });
      c.addEventListener('pointermove', e => { if (on) gsap.set(c, { x: bx + e.clientX - x0, y: by + e.clientY - y0 }); });
      const up = () => { if (!on) return; on = false; c.style.zIndex = ''; const back = neat ? home(i, true) : { x: clamp(+gsap.getProperty(c, 'x'), 0, W - c.offsetWidth), y: clamp(+gsap.getProperty(c, 'y'), 0, H - c.offsetHeight) };
        gsap.to(c, { ...back, scale: 1, duration: .7, ease: 'elastic.out(1,.6)', overwrite: true }); };
      c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); });
    return { size() { W = box.clientWidth; H = box.clientHeight; wide = W >= 700; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); gsap.killTweensOf([s, ...cards]); s.m = neat ? 1 : 0; cards.forEach((c, i) => gsap.set(c, { ...home(i, neat), scale: 1 })); draw(); },
      // tidies up when the reader gets here, and gets messy again when they scroll back up
      scroll(top, view) { const mid = top + H / 2; if (mid < view * .56) set(true); else if (mid > view * .8) set(false); } };
  },

  balance(box, { words: T, money }) {
    const IN = 2600, OUT = [['rent', 890], ['food', 310], ['save', 300], ['train', 58], ['out', 124]], on = new Set(), s = { v: IN };
    box.innerHTML = `<p class="left"><span class="d-kind">${T.left}</span><b></b></p><div class="beam" aria-hidden="true"><i></i><u></u></div>
      <div class="chips"><span class="chip in">${T.income} <em>+ ${money(IN)}</em></span>${OUT.map(([k, v]) => `<button class="chip" data-k="${k}" aria-pressed="false">${T[k]} <em>\u2212 ${money(v)}</em></button>`).join('')}</div>
      <p class="d-kind">${T.note}</p><p class="sr" role="status"></p>`;
    const num = box.querySelector('b'), beam = box.querySelector('.beam'), bar = beam.firstChild, dot = beam.lastChild, say = box.querySelector('.sr'), btn = [...box.querySelectorAll('button')];
    const show = () => { num.textContent = money(Math.round(s.v)); };
    const rest = () => OUT.reduce((n, [k, v]) => n - (on.has(k) ? v : 0), IN);
    const move = () => { const r = rest(), p = r / IN; gsap.to(s, { v: r, duration: .7, ease: 'power3.out', overwrite: true, onUpdate: show });
      gsap.to(bar, { scaleX: p, duration: 1, ease: 'elastic.out(1,.55)', overwrite: true }); gsap.to(dot, { left: p * 100 + '%', duration: 1, ease: 'elastic.out(1,.55)', overwrite: true });
      gsap.fromTo(beam, { rotation: 0 }, { keyframes: [{ rotation: .9, duration: .14 }, { rotation: 0, duration: .9, ease: 'elastic.out(1,.4)' }], transformOrigin: '0 50%', overwrite: true }); };
    const flip = (b, v) => { const k = b.dataset.k, w = v ?? !on.has(k); on[w ? 'add' : 'delete'](k); b.setAttribute('aria-pressed', String(w)); move(); };
    let auto = [], seen = false;
    btn.forEach(b => b.addEventListener('click', () => { auto.forEach(clearTimeout); auto = []; flip(b); say.textContent = `${T.left}: ${money(rest())}`; }));
    show();
    return { size() {}, stop() { auto.forEach(clearTimeout); },
      // the first expenses come by themselves, the rest is up to the reader
      scroll(top, view) { if (seen || top > view * .7) return; seen = true; auto = btn.slice(0, 3).map((b, i) => setTimeout(() => flip(b, true), 500 + i * 520)); } };
  },

  orbit(box, { words: T }) {
    const ENDS = [7, 21, 66, 90, 365, 1000], ALL = 1000, POW = 2.4, GOLD = Math.PI * (3 - Math.sqrt(5));
    box.innerHTML = `<canvas aria-hidden="true"></canvas><div class="side"><p class="left"><span class="d-kind stage"></span><b></b></p><input type="range" min="0" max="1000" value="0" aria-label="${T.label}"></div>`;
    const cv = box.firstChild, c = cv.getContext('2d'), num = box.querySelector('b'), stage = box.querySelector('.stage'), input = box.querySelector('input'), s = { v: 0 };
    let R = 0, dpr = 1, tw = null, seen = false;
    const draw = () => { const day = Math.round(1 + (ALL - 1) * Math.pow(s.v / 1000, POW)), k = ENDS.findIndex(e => day < e), name = T.stages[k < 0 ? ENDS.length : k];
      const label = T.day.replace('{n}', day); num.textContent = label; stage.textContent = name; input.value = s.v; input.style.setProperty('--p', s.v / 10 + '%'); input.setAttribute('aria-valuetext', `${label}, ${name}`);
      const ink = css(box, '--ink'), off = css(box, '--line'), app = css(box, '--app'), turn = s.v / 1000 * 2.6;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, R * 2, R * 2); c.translate(R, R);
      for (let n = ALL - 1; n >= 0; n--) { const lit = n < day, r = (R - 6) * Math.sqrt((n + 14) / (ALL + 14)), a = n * GOLD + turn * (1 - r / R), fresh = lit ? clamp(1 - (day - n) / Math.max(5, day * .14), 0, 1) : 0;
        c.fillStyle = lit ? (fresh > 0 ? app : ink) : off; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r, (lit ? R * .0105 + fresh * R * .007 : R * .0065), 0, 7); c.fill(); }
      c.fillStyle = app; c.beginPath(); c.arc(0, 0, R * (.03 + .045 * day / ALL), 0, 7); c.fill(); };
    const run = (v, d) => { if (tw) tw.kill(); tw = gsap.to(s, { v, duration: d, ease: 'power2.inOut', onUpdate: draw }); };
    input.addEventListener('input', () => { if (tw) tw.kill(); s.v = +input.value; draw(); });
    const theme = matchMedia('(prefers-color-scheme: dark)'), again = () => draw(); theme.addEventListener('change', again);
    return { size() { dpr = Math.min(devicePixelRatio || 1, 2); R = cv.clientWidth / 2; cv.width = cv.height = R * 2 * dpr; draw(); }, stop() { if (tw) tw.kill(); theme.removeEventListener('change', again); },
      scroll(top, view) { if (seen || top > view * .7) return; seen = true; run(560, 2.6); } };
  }
};

export const probe = (din, scroller, a, { region }) => {
  const box = din.querySelector('[data-play]'), make = PROBE[a.scene];
  const money = v => new Intl.NumberFormat(region, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);
  let p = null; if (box && make) { box.classList.add('play-' + a.scene); p = make(box, { words: a.demo, money }); } else if (box) box.remove();
  // the words left out on purpose are struck out one by one when they come into view
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: scroller, rootMargin: '0px 0px -18% 0px' });
  din.querySelectorAll('.d-without li').forEach(li => io.observe(li));
  let open = false; const look = () => { if (open && p) p.scroll(box.getBoundingClientRect().top, scroller.clientHeight); };
  const ro = new ResizeObserver(() => { if (p) { p.size(); look(); } }); if (p) ro.observe(box);
  scroller.addEventListener('scroll', look, { passive: true });
  const wait = setTimeout(() => { open = true; look(); }, 1100);           // the page opens first
  return { stop() { clearTimeout(wait); io.disconnect(); ro.disconnect(); scroller.removeEventListener('scroll', look); if (p && p.stop) p.stop(); } };
};
