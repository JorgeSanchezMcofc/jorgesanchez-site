// Takes a screenshot of every portfolio project that has a public https link.
// Runs in GitHub Actions (see .github/workflows/portfolio-shots.yml). Saves portfolio/shots/<slug>.jpg
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';

const projects = JSON.parse(readFileSync('portfolio/projects.json', 'utf8'));
const skip = (u) => !/^https:\/\//.test(u) || /\.pdf($|\?)/i.test(u) || /forms\.gle|docs\.google|claude\.ai/i.test(u);
mkdirSync('portfolio/shots', { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: 'dark' });
for (const p of projects) {
  if (!p.l || skip(p.l)) { console.log('skip', p.s); continue; }
  const page = await ctx.newPage();
  try {
    await page.goto(p.l, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `portfolio/shots/${p.s}.jpg`, type: 'jpeg', quality: 72 });
    console.log('ok', p.s);
  } catch (e) {
    console.log('fail', p.s, String(e).slice(0, 120));
  }
  await page.close();
}
await browser.close();
