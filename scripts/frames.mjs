/**
 * Development helper: captures a route as a series of viewport-sized frames.
 *
 * Viewport captures are used rather than `fullPage`, because full-page capture
 * re-lays-out the document and does not reliably reflect scroll-driven state.
 *
 *   node scripts/frames.mjs <outDir> <route> <name> [width] [height]
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const [outDir, route = "/", name = "page", width = "1440", height = "900"] =
  process.argv.slice(2);

await mkdir(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

const page = await browser.newPage();
const w = Number(width);
const h = Number(height);
await page.setViewport({
  width: w,
  height: h,
  deviceScaleFactor: 1,
  isMobile: w < 768,
  hasTouch: w < 768,
});

await page.goto(`http://localhost:4321${route}`, { waitUntil: "networkidle0" });

const total = await page.evaluate(() => document.body.scrollHeight);
const frames = Math.ceil(total / h);

for (let i = 0; i < frames; i += 1) {
  const y = i * h;
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await new Promise((r) => setTimeout(r, 700));
  try {
    await page.waitForFunction(
      () => [...document.images].every((img) => img.complete && img.naturalWidth > 0),
      { timeout: 8000, polling: 300 },
    );
  } catch {
    /* a stray image is not worth aborting the capture */
  }
  await new Promise((r) => setTimeout(r, 400));
  const file = path.join(outDir, `${name}-${String(i + 1).padStart(2, "0")}.png`);
  await page.screenshot({ path: file });
  console.log(file);
}

await browser.close();
