/**
 * Development helper: reports console errors, warnings and hydration mismatches
 * on every route. Point it at the dev server, which surfaces problems the
 * production build hides.
 *
 *   node scripts/console-check.mjs [baseUrl]
 */
import puppeteer from "puppeteer-core";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const BASE = process.argv[2] ?? "http://localhost:3000";
const ROUTES = [
  "/",
  "/services",
  "/about",
  "/our-work",
  "/reviews",
  "/contact",
  "/privacy-policy",
  "/no-such-page",
];

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

let problems = 0;

for (const route of ROUTES) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  const messages = [];
  page.on("console", (m) => {
    const type = m.type();
    if (type === "error" || type === "warning") {
      messages.push(`${type}: ${m.text().slice(0, 220)}`);
    }
  });
  page.on("pageerror", (e) => messages.push(`pageerror: ${e.message.slice(0, 220)}`));
  page.on("requestfailed", (r) => {
    // Favicon probes in headless are noise, not a site problem.
    if (!r.url().includes("favicon")) {
      messages.push(`requestfailed: ${r.url().slice(0, 120)}`);
    }
  });

  await page.goto(BASE + route, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));

  const real = messages.filter(
    (m) => !m.includes("Download the React DevTools") && !m.includes("[Fast Refresh]"),
  );

  console.log(`${real.length === 0 ? "clean " : "ISSUES"}  ${route}`);
  real.forEach((m) => console.log(`         ${m}`));
  problems += real.length;

  await page.close();
}

await browser.close();
console.log(`\n${problems === 0 ? "No console errors, warnings or hydration mismatches." : `${problems} message(s) above.`}`);
