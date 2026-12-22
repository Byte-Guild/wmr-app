// Vykreslí ikony appky do apps/mobile/assets/brand/ (PNG pro Expo) a zdrojová SVG vedle nich.
// Spuštění z kořene repa: node tools/brand/render.ts
// Potřebuje Playwright s Chromiem (není závislostí repa: `npx playwright install chromium`, nebo
// globální instalace) a přístup na fonts.googleapis.com kvůli písmu Cinzel ve štítcích DEV/STAGING.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { APP_VARIANTS } from "../../apps/mobile/variants.ts";
import { androidForeground, androidMonochrome, favicon, fullIcon, splash } from "./brand.ts";

const out = join(dirname(fileURLToPath(import.meta.url)), "../../apps/mobile/assets/brand");
const { chromium } = createRequire(import.meta.url)("playwright");

const jobs: { file: string; svg: string; size: number }[] = [{ file: "monochrome", svg: androidMonochrome(), size: 1024 }];
for (const v of APP_VARIANTS) {
  jobs.push({ file: `${v}/icon`, svg: fullIcon(v), size: 1024 });
  jobs.push({ file: `${v}/adaptive-foreground`, svg: androidForeground(v), size: 1024 });
  jobs.push({ file: `${v}/splash`, svg: splash(v), size: 1024 });
  jobs.push({ file: `${v}/favicon`, svg: favicon(v), size: 48 });
}

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const j of jobs) {
  mkdirSync(dirname(join(out, j.file)), { recursive: true });
  writeFileSync(join(out, `${j.file}.svg`), j.svg);
  const html = `<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700&display=block" rel="stylesheet"><style>html,body{margin:0;background:transparent}svg{display:block;width:${j.size}px;height:${j.size}px}</style></head><body>${j.svg}</body></html>`;
  await page.setViewportSize({ width: j.size, height: j.size });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // Ikona pro iOS a web je celoplošná (bez průhlednosti), popředí Androidu a favicona průhledné.
  await page.screenshot({ path: join(out, `${j.file}.png`), omitBackground: !j.file.endsWith("/icon"), clip: { x: 0, y: 0, width: j.size, height: j.size } });
}
await browser.close();
console.log(`${jobs.length} icons -> ${out}`);
