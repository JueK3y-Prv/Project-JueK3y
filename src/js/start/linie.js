/* Die Linie der Bühne auf der Seite eines Projekts: Sie zeichnet sich beim Öffnen, der Akzentpunkt führt sie,
   und sie weicht Maus und Finger aus wie auf der Startseite. Jede App hat ihre eigene Form, passend zu ihrem Auftritt.
   Steht alles still, rechnet hier nichts. */
const N = 60, H = 72, EASE = t => 1 - Math.pow(1 - t, 4);
const FORM = {   // x von 0 bis 1, Ergebnis in Pixeln um die Mitte
  route: x => 13 * Math.sin(x * 8.2 + .5) * (1 - x * .35) - 12 * (x - .5),
  balance: () => 0,
  orbit: x => 22 - 88 * x * (1 - x)
};

export const linie = (box, scene) => {
  const form = FORM[scene] || FORM.route, tilt = scene === 'balance';
  box.innerHTML = '<svg aria-hidden="true"><path/><circle r="10"/></svg>';
  const svg = box.firstChild, path = svg.firstChild, dot = svg.lastChild;
  const y = new Float32Array(N), v = new Float32Array(N); let w = 0, p = 1, t0 = 0, raf = 0, last = 0, lean = 0, leanV = 0, mx = -1e4, my = 0;
  const draw = () => { const n = p * (N - 1), k = Math.floor(n), at = i => H / 2 + form(i / (N - 1)) + y[i] + (tilt ? lean * (i / (N - 1) - .5) * 2 : 0), X = i => 3 + i / (N - 1) * (w - 14);
    let d = `M${X(0).toFixed(1)} ${at(0).toFixed(1)}`; for (let i = 1; i <= k; i++) d += `L${X(i).toFixed(1)} ${at(i).toFixed(1)}`;
    let ex = X(k), ey = at(k); if (k < N - 1) { const f = n - k; ex += (X(k + 1) - ex) * f; ey += (at(k + 1) - ey) * f; d += `L${ex.toFixed(1)} ${ey.toFixed(1)}`; }
    path.setAttribute('d', d); dot.setAttribute('cx', ex.toFixed(1)); dot.setAttribute('cy', ey.toFixed(1)); };
  const step = now => { if (!box.isConnected) { raf = 0; ro.disconnect(); return; }
    const dt = Math.min(.032, (now - last) / 1000 || .016); last = now; let e = 0;
    if (p < 1) { p = Math.min(1, Math.max(0, EASE(Math.max(0, now - t0) / 1300))); if (now - t0 > 1300) p = 1; e = 1; }
    const goal = tilt && mx > -1e3 ? Math.max(-1, Math.min(1, (mx / w - .5) * 2)) * 15 : 0; leanV += ((goal - lean) * 60 - leanV * 5) * dt; lean += leanV * dt;
    if (tilt) e += Math.abs(leanV) + Math.abs(goal - lean);
    for (let i = 0; i < N; i++) { const x = i / (N - 1) * w, dx = x - mx, dy = H / 2 + form(i / (N - 1)) - my, r = Math.exp(-(dx * dx + dy * dy * 2) / 4200);
      const push = r * 26 * (dy < 0 ? -1 : 1), pull = ((y[i - 1] ?? y[i]) + (y[i + 1] ?? y[i]) - 2 * y[i]) * 420;
      v[i] += ((push - y[i]) * 150 + pull - v[i] * 9) * dt; e += Math.abs(v[i]) * .05 + Math.abs(push - y[i]) * .02; }
    for (let i = 0; i < N; i++) y[i] += v[i] * dt;
    draw(); raf = e > .06 ? requestAnimationFrame(step) : 0; };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const ro = new ResizeObserver(() => { w = box.clientWidth; svg.setAttribute('viewBox', `0 0 ${w} ${H}`); draw(); }); ro.observe(box);
  const area = box.parentElement;
  area.onpointermove = e => { const r = box.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; if (Math.abs(my - H / 2) > 160 && !tilt) mx = -1e4; wake(); };
  area.onpointerleave = area.onpointercancel = () => { mx = -1e4; wake(); };
  return { play: delay => { p = 0; t0 = performance.now() + delay; wake(); } };
};
