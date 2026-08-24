/**
 * Development helper: reports horizontal overflow and page height at a given
 * width, so layout bugs show up as data rather than guesswork.
 *
 *   node scripts/diag.mjs [width] [route]
 */
import puppeteer from "puppeteer-core";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const width = Number(process.argv[2] ?? 390);
const route = process.argv[3] ?? "/";

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const page = await browser.newPage();
await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
await page.goto(`http://localhost:4321${route}`, { waitUntil: "networkidle0" });

const report = await page.evaluate(() => {
  const doc = document.documentElement;
  const offenders = [];
  for (const el of document.querySelectorAll("*")) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (rect.right > window.innerWidth + 2 || rect.left < -2) {
      offenders.push({
        tag: el.tagName,
        cls: `${el.className}`.slice(0, 100),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        w: Math.round(rect.width),
        h: Math.round(rect.height),
      });
    }
  }
  return {
    innerWidth: window.innerWidth,
    scrollWidth: doc.scrollWidth,
    scrollHeight: doc.scrollHeight,
    bodyScrollHeight: document.body.scrollHeight,
    offenders: offenders.slice(0, 15),
  };
});

console.log(JSON.stringify(report, null, 1));
await browser.close();
