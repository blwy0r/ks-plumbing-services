/**
 * Development helper: captures screenshots of the running site so layouts can
 * be reviewed at desktop and phone widths. Not part of the production build.
 *
 *   node scripts/shots.mjs [outputDir] [baseUrl]
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const OUT = process.argv[2] ?? path.join(process.cwd(), "screenshots");
const BASE = process.argv[3] ?? "http://localhost:4321";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";

const PAGES = [
  ["/", "home"],
  ["/services", "services"],
  ["/about", "about"],
  ["/our-work", "our-work"],
  ["/reviews", "reviews"],
  ["/contact", "contact"],
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844, isMobile: true, hasTouch: true },
];

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

for (const viewport of VIEWPORTS) {
  const page = await browser.newPage();
  await page.setViewport({ deviceScaleFactor: 1, ...viewport });
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "no-preference" },
  ]);

  for (const [route, name] of PAGES) {
    await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0", timeout: 60000 });
    // Walk the page so lazy images and scroll-reveals settle before capture.
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let y = 0;
        const step = () => {
          y += window.innerHeight * 0.8;
          window.scrollTo(0, y);
          if (y < document.body.scrollHeight) setTimeout(step, 60);
          else {
            window.scrollTo(0, 0);
            setTimeout(resolve, 400);
          }
        };
        step();
      });
    });
    // Lazy images only start loading once scrolled to; wait for them to finish.
    try {
      await page.waitForFunction(
        () => [...document.images].every((img) => img.complete && img.naturalWidth > 0),
        { timeout: 20000, polling: 400 },
      );
    } catch {
      console.warn(`  (some images did not settle on ${route} @ ${viewport.name})`);
    }
    await new Promise((r) => setTimeout(r, 900));

    const file = path.join(OUT, `${name}-${viewport.name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(file);
  }

  await page.close();
}

await browser.close();
