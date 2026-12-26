"use strict";
// The county map on the opening screen: every permitted business is a dot; matching ones light up.
const County = (() => {
  let cv, g, M, dots = [], lit = [], me = null, land = [], cities = [], view, from, to, t0 = 0, raf = 0, W = 0, H = 0, glow = 0, tipEl;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, api = { onPick: null };
  const css = n => getComputedStyle(cv).getPropertyValue(n).trim();
  // Fit a center and half-width (map units) into the canvas.
  const home = () => { const b = box(); return { x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, s: Math.min(W / (b[2] - b[0]), H / (b[3] - b[1])) * 0.94 }; };
  function box() { let a = [1e9, 1e9, -1e9, -1e9]; (dots.length ? dots : [[0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, M.w, M.h]]).forEach(d => { a = [Math.min(a[0], d[7]), Math.min(a[1], d[8]), Math.max(a[2], d[7]), Math.max(a[3], d[8])]; }); return a; }
  const focus = () => { const c = me ? [me.x, me.y] : api.center; if (!c) return home(); const h = home(); return { x: c[0], y: c[1], s: Math.max(h.s, Math.min(W, H) / (M.proj[3] / 69 * (me ? 7 : 12))) }; };
  function go(v) { from = view || v; to = v; t0 = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }
  function tick(now) {
    // On a slow device the frame can be stamped before t0; below 0 the dots get a negative size and the map stops.
    const p = calm ? 1 : Math.min(1, Math.max(0, (now - t0) / 700)), e = 1 - Math.pow(1 - p, 3);
    view = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, s: from.s * Math.pow(to.s / from.s, e) }; glow = e; draw();
    raf = p < 1 ? requestAnimationFrame(tick) : 0;
  }
  const px = (x, y) => [(x - view.x) * view.s + W / 2, (y - view.y) * view.s + H / 2];
  function draw() {
    const r = devicePixelRatio || 1; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
    g.setTransform(r * view.s, 0, 0, r * view.s, r * (W / 2 - view.x * view.s), r * (H / 2 - view.y * view.s));
    g.fillStyle = css("--land"); land.forEach(p => g.fill(p)); g.setTransform(r, 0, 0, r, 0, 0);
    const z = Math.max(1, Math.sqrt(view.s / home().s)); g.fillStyle = css("--dot"); const q = 1.5 * z;
    dots.forEach(d => { const [x, y] = px(d[7], d[8]); if (x > -4 && y > -4 && x < W + 4 && y < H + 4) g.fillRect(x - q / 2, y - q / 2, q, q); });
    if (lit.length) { g.fillStyle = css("--ruby"); g.globalAlpha = 0.85; const R = (lit.length > 400 ? 2.3 : 3.2) * z * (0.3 + 0.7 * glow); lit.forEach(d => { const [x, y] = px(d[7], d[8]); g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); }); g.globalAlpha = 1; }
    g.font = "600 14px 'Schibsted Grotesk',sans-serif"; g.textAlign = "center"; g.lineWidth = 4; g.strokeStyle = css("--paper"); g.fillStyle = css("--ink");
    cities.forEach(c => { const [x, y] = px(c.c[0], c.c[1]); if (c.a * view.s * view.s < 5200) return; g.strokeText(c.n, x, y); g.fillText(c.n, x, y); });
    if (me) { const [x, y] = px(me.x, me.y), m = M.proj[3] / 69 * view.s; g.strokeStyle = css("--ink"); g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, m, 0, 7); g.stroke(); g.fillStyle = css("--ink"); g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.fillStyle = css("--paper"); g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  }
  api.init = map => {
    M = map; cv = document.getElementById("cv"); g = cv.getContext("2d"); tipEl = document.getElementById("dottip");
    land = Object.values(M.zips).map(z => new Path2D(z.d)); cities = Object.entries(M.places).filter(([, p]) => p.city).map(([n, p]) => ({ n, c: p.c, a: p.a }));
    const at = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.addEventListener("click", e => { const [x, y] = at(e); if (api.onPick) api.onPick((x - W / 2) / view.s + view.x, (y - H / 2) / view.s + view.y); });
    cv.addEventListener("pointermove", e => { const [x, y] = at(e); let best = null, bd = 100; lit.forEach(d => { const p = px(d[7], d[8]), k = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (k < bd) { bd = k; best = d; } }); tipEl.hidden = !best; if (best) { tipEl.textContent = best[0]; tipEl.style.left = Math.max(4, Math.min(W - 264, x + 12)) + "px"; tipEl.style.top = (y + 14) + "px"; } });
    cv.addEventListener("pointerleave", () => { tipEl.hidden = true; });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => view && draw());
    if (document.fonts) document.fonts.ready.then(() => view && draw());
  };
  api.resize = () => { const b = cv.parentElement.getBoundingClientRect(), r = devicePixelRatio || 1; W = b.width; H = b.height; if (!W || !H) return; cv.width = W * r; cv.height = H * r; view = to = from = focus(); draw(); };
  api.setDots = rows => { dots = rows.filter(d => d[7] != null); api.resize(); };
  api.light = (rows, m, center) => { lit = rows.filter(d => d[7] != null); me = m; api.center = center; if (W) go(focus()); };
  return api;
})();
