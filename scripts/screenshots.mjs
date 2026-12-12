// node scripts/screenshots.mjs [baseUrl]  -> ./screenshots/*.png (full page)
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const base = process.argv[2] || 'http://localhost:4321';
const pages = { home: '/', 'basketball-feature': '/basketball/feature/', 'payments-interview': '/payments/interview/', 'basketball-interview': '/basketball/interview/', 'payments-feature': '/payments/feature/', '404': '/nope/' };
const widths = [375, 768, 1280];
mkdirSync('screenshots', { recursive: true });
const browser = await chromium.launch();
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const [name, path] of Object.entries(pages)) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `screenshots/${name}-${w}.png`, fullPage: true });
  }
  await ctx.close();
}
// measure: characters per line in article prose at 1280
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
await page.goto(base + '/basketball/feature/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const m = await page.evaluate(() => {
  const p = document.querySelectorAll('.prose p')[2];
  const r = document.createRange(); r.selectNodeContents(p);
  const lines = new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size;
  return { chars: p.textContent.length, lines, perLine: Math.round(p.textContent.length / lines), width: p.getBoundingClientRect().width, fonts: [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight) };
});
console.log(JSON.stringify(m));
await browser.close();
