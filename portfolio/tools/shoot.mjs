// Makes a cover image for every portfolio project. Runs in GitHub Actions
// (.github/workflows/portfolio-shots.yml) and saves portfolio/shots/<slug>.jpg.
// Order: a static image (p.img) is used as is; otherwise a screenshot of p.shot or p.l;
// if that fails (or p.prefer is "diagram"), the project's "How it works" diagram;
// otherwise an illustration template (p.mock: chat, email, course, doc).
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';

const projects = JSON.parse(readFileSync('portfolio/projects.json', 'utf8'));
mkdirSync('portfolio/shots', { recursive: true });
const W = 1440, H = 900;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const canShoot = (u) => /^https:\/\//.test(u || '') && !/\.pdf($|[?#])/i.test(u) && !/forms\.gle|docs\.google|claude\.ai/i.test(u);
const ACC = { 'McAllen Chamber': '#ff5c8a', '1MC West': '#f2c46d', 'Personal': '#8fd3ff', 'Clients': '#6fe3b4' };

const shell = (p, inner) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700&family=Instrument+Serif&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}
body{background:radial-gradient(90% 80% at 100% 0%,${ACC[p.o] || '#8fd3ff'}33,transparent 60%),#06182d;color:#eef4fb;font-family:"Hanken Grotesk",sans-serif;display:flex;align-items:center;justify-content:center;position:relative}
.lab{position:absolute;left:56px;top:44px;font-size:22px;letter-spacing:.14em;text-transform:uppercase;color:${ACC[p.o] || '#8fd3ff'};font-weight:700}
.ttl{position:absolute;left:56px;bottom:44px;font-family:"Instrument Serif",serif;font-size:54px;max-width:760px;line-height:1.05}
.note{position:absolute;right:48px;bottom:48px;font-size:16px;color:#93a8c0;letter-spacing:.1em;text-transform:uppercase}
</style></head><body><div class="lab">${esc(p.o)}</div>${inner}<div class="ttl">${esc(p.n)}</div></body></html>`;

const MOCK = {
  chat: (p) => shell(p, `<div style="position:absolute;right:120px;top:70px;width:420px;height:760px;border-radius:44px;background:#0b141a;border:10px solid #1d2a33;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)">
    <div style="background:#1f2c34;padding:22px 20px;display:flex;gap:12px;align-items:center"><div style="width:40px;height:40px;border-radius:50%;background:#ff5c8a"></div><div><b style="font-size:18px">ChamberBot</b><div style="font-size:13px;color:#8696a0">McAllen Chamber</div></div></div>
    <div style="padding:20px;display:flex;flex-direction:column;gap:12px;font-size:17px;line-height:1.35">
      <div style="align-self:flex-end;background:#005c4b;padding:10px 14px;border-radius:12px 12px 2px 12px;max-width:80%">¿Cómo me hago miembro de la Cámara?</div>
      <div style="align-self:flex-start;background:#1f2c34;padding:10px 14px;border-radius:12px 12px 12px 2px;max-width:85%">¡Hola! Te ayudo con eso. ¿Quieres que te comparta los pasos?</div>
      <div style="align-self:flex-end;background:#005c4b;padding:10px 14px;border-radius:12px 12px 2px 12px;max-width:80%">Yes please, in English</div>
      <div style="align-self:flex-start;background:#1f2c34;padding:10px 14px;border-radius:12px 12px 12px 2px;max-width:85%">Sure! Here's how to get started…</div>
    </div></div><div class="note">Illustration</div>`),
  email: (p) => shell(p, `<div style="position:absolute;right:110px;top:110px;width:560px">
    ${[0, 1, 2].map((i) => `<div style="background:#fff;color:#1f2933;border-radius:16px;padding:22px 26px;margin-top:${i ? -70 : 0}px;margin-left:${i * 40}px;box-shadow:0 20px 50px rgba(0,0,0,.45);position:relative;height:200px">
      <div style="display:flex;gap:12px;align-items:center"><div style="width:36px;height:36px;border-radius:50%;background:#0a2540"></div><div><b>McAllen Chamber of Commerce</b><div style="font-size:13px;color:#6b7280">New member onboarding</div></div></div>
      <div style="height:12px;background:#e5e7eb;border-radius:6px;margin-top:22px;width:80%"></div><div style="height:12px;background:#e5e7eb;border-radius:6px;margin-top:10px;width:60%"></div></div>`).join('')}
    </div><div class="note">Illustration</div>`),
  course: (p) => shell(p, `<div style="position:absolute;right:110px;top:120px;width:560px;background:#fff;color:#1f2933;border-radius:20px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)">
    <div style="height:200px;background:linear-gradient(135deg,#4285f4,#34a853 60%,#fbbc05)"></div>
    <div style="padding:26px"><div style="font-size:14px;color:#6b7280;font-weight:600">Google · Coursera</div><div style="font-size:30px;font-weight:700;margin-top:6px;line-height:1.15">AI literacy for binational communities</div>
    <div style="display:flex;gap:10px;margin-top:18px"><span style="background:#eef2ff;padding:6px 12px;border-radius:999px;font-size:14px">English</span><span style="background:#eef2ff;padding:6px 12px;border-radius:999px;font-size:14px">Español</span></div></div></div><div class="note">Illustration</div>`),
  doc: (p) => shell(p, `<div style="position:absolute;right:120px;top:90px;width:520px;height:700px;background:#fbfaf6;color:#1f2933;border-radius:14px;padding:48px 44px;box-shadow:0 30px 80px rgba(0,0,0,.5)">
    <div style="font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:${ACC[p.o] || '#ff5c8a'};font-weight:700">${esc(p.c)}</div>
    <div style="font-family:'Instrument Serif',serif;font-size:42px;line-height:1.05;margin:12px 0 26px">${esc(p.n)}</div>
    ${[90, 70, 84, 60, 0, 88, 76, 64, 0, 82, 58].map((w) => w ? `<div style="height:12px;background:#e6e3da;border-radius:6px;margin:12px 0;width:${w}%"></div>` : '<div style="height:20px"></div>').join('')}
    </div>`)
};

const diagramPage = (p) => `<!doctype html><html><head><meta charset="utf-8">
<style>html,body{margin:0;width:${W}px;height:${H}px;background:radial-gradient(90% 80% at 100% 0%,${ACC[p.o] || '#8fd3ff'}26,transparent 60%),#06182d;display:flex;align-items:center;justify-content:center;overflow:hidden}
#d{margin:0;display:flex;align-items:center;justify-content:center;width:1300px;height:800px}</style></head>
<body><pre class="mermaid" id="d">${esc(p.ch)}</pre>
<script type="module">import m from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
m.initialize({startOnLoad:false,theme:'base',themeVariables:{darkMode:true,background:'#06182d',primaryColor:'#102c4d',primaryTextColor:'#eef4fb',primaryBorderColor:'#8fd3ff',lineColor:'#8fd3ff',fontFamily:'Hanken Grotesk, sans-serif',fontSize:'20px'}});
await m.run({querySelector:'#d'});const sv=document.querySelector('#d svg');const vb=sv.viewBox.baseVal;const k=Math.min(1300/vb.width,800/vb.height,2.2);sv.removeAttribute('style');sv.setAttribute('width',vb.width*k);sv.setAttribute('height',vb.height*k);document.body.dataset.done='1';</script></body></html>`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, colorScheme: 'dark' });
const out = (p) => `portfolio/shots/${p.s}.jpg`;

for (const p of projects) {
  if (p.img) { console.log('static', p.s); continue; }
  const page = await ctx.newPage();
  let done = false;
  const target = p.shot || p.l;
  if (p.prefer !== 'diagram' && canShoot(target)) {
    try {
      await page.goto(target, { waitUntil: 'networkidle', timeout: 45000 });
      await page.waitForTimeout(target.includes('#') ? 3500 : 6000);
      const url = page.url();
      const text = (await page.evaluate(() => document.body.innerText || '')).slice(0, 2000).toLowerCase();
      const blocked = /login|signin|sign-in|auth/.test(url) || /verify you are human|security verification|log in to continue|sign in to continue|checking your browser/.test(text);
      if (!blocked) { await page.screenshot({ path: out(p), type: 'jpeg', quality: 74 }); done = true; console.log('shot', p.s); }
      else console.log('blocked', p.s, url);
    } catch (e) { console.log('fail', p.s, String(e).slice(0, 100)); }
  }
  if (!done && p.ch) {
    try {
      await page.setContent(diagramPage(p), { waitUntil: 'load' });
      await page.waitForSelector('body[data-done="1"]', { timeout: 30000 });
      await page.waitForTimeout(500);
      await page.screenshot({ path: out(p), type: 'jpeg', quality: 80 }); done = true; console.log('diagram', p.s);
    } catch (e) { console.log('diagram fail', p.s, String(e).slice(0, 100)); }
  }
  if (!done && MOCK[p.mock]) {
    try {
      await page.setContent(MOCK[p.mock](p), { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      await page.screenshot({ path: out(p), type: 'jpeg', quality: 80 }); done = true; console.log('mock', p.s);
    } catch (e) { console.log('mock fail', p.s, String(e).slice(0, 100)); }
  }
  if (!done) console.log('none', p.s);
  await page.close();
}
await browser.close();
