/** Development helper: verifies the lightbox actually paints its photograph. */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const OUT = process.argv[2] ?? process.cwd();
await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

for (const [w, h, label] of [
  [1440, 950, "desktop"],
  [390, 844, "mobile"],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, isMobile: w < 768, hasTouch: w < 768 });
  await page.goto("http://localhost:4321/our-work", { waitUntil: "networkidle0" });
  await page.click("ul li button.group");
  await new Promise((r) => setTimeout(r, 1200));

  const box = await page.evaluate(() => {
    const img = document.querySelector('[role="dialog"] img');
    if (!img) return null;
    const r = img.getBoundingClientRect();
    return {
      w: Math.round(r.width),
      h: Math.round(r.height),
      complete: img.complete,
      natural: img.naturalWidth,
      src: (img.currentSrc || img.src).slice(-55),
    };
  });

  const ok = box && box.w > 150 && box.h > 150 && box.natural > 0;
  console.log(`${ok ? "PASS" : "FAIL"}  lightbox photo (${label}) — ${JSON.stringify(box)}`);
  await page.screenshot({ path: path.join(OUT, `lightbox-${label}.png`) });
  await page.close();
}

await browser.close();
