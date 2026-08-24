/** Development helper: exercises the interactive parts of the site. */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const OUT = process.argv[2] ?? path.join(process.cwd(), "screenshots");
const BASE = "http://localhost:4321";

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

const problems = [];
const check = (label, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? ` — ${detail}` : ""}`);
  if (!ok) problems.push(label);
};

/* ---------------------------------------------------------------- mobile nav */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(BASE, { waitUntil: "networkidle0" });

  const headerCall = await page.evaluate(() => {
    const header = document.querySelector("header");
    const links = [...header.querySelectorAll('a[href^="tel:"]')];
    return links.filter((a) => a.getBoundingClientRect().width > 0).length;
  });
  check("header call button hidden on phone", headerCall === 0, `${headerCall} visible`);

  const barLinks = await page.evaluate(() => {
    const bar = document.querySelector('div.fixed.inset-x-0.bottom-0');
    return bar ? [...bar.querySelectorAll("a")].map((a) => a.getAttribute("href")) : [];
  });
  check("sticky bar has call + enquire", barLinks.length === 2, barLinks.join(", "));

  await page.click('button[aria-controls="mobile-navigation"]');
  await new Promise((r) => setTimeout(r, 400));
  const openState = await page.evaluate(() => {
    const panel = document.getElementById("mobile-navigation");
    const toggle = document.querySelector('button[aria-controls="mobile-navigation"]');
    return {
      hidden: panel.hasAttribute("hidden"),
      expanded: toggle.getAttribute("aria-expanded"),
      bodyOverflow: document.body.style.overflow,
      focusInPanel: panel.contains(document.activeElement),
      links: panel.querySelectorAll("a").length,
    };
  });
  check("menu opens", openState.hidden === false && openState.expanded === "true");
  check("menu locks page scroll", openState.bodyOverflow === "hidden");
  check("focus moves into menu", openState.focusInPanel);
  check("menu lists all pages + CTAs", openState.links >= 8, `${openState.links} links`);

  await page.screenshot({ path: path.join(OUT, "mobile-menu-open.png") });

  await page.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 400));
  const closed = await page.evaluate(() => ({
    hidden: document.getElementById("mobile-navigation").hasAttribute("hidden"),
    overflow: document.body.style.overflow,
    focusOnToggle:
      document.activeElement === document.querySelector('button[aria-controls="mobile-navigation"]'),
  }));
  check("Escape closes menu", closed.hidden === true);
  check("scroll lock released", closed.overflow !== "hidden");
  check("focus returns to toggle", closed.focusOnToggle);

  await page.close();
}

/* ------------------------------------------------------- gallery + lightbox */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 950 });
  await page.goto(`${BASE}/our-work`, { waitUntil: "networkidle0" });

  const initial = await page.evaluate(
    () => document.querySelectorAll("ul li button.group").length,
  );
  check("all six projects listed", initial === 6, `${initial}`);

  const buttons = await page.$$('div[role="group"] button');
  await buttons[2].click(); // "Bathroom"
  await new Promise((r) => setTimeout(r, 400));
  const filtered = await page.evaluate(() => ({
    count: document.querySelectorAll("ul li button.group").length,
    pressed: [...document.querySelectorAll('div[role="group"] button')].filter(
      (b) => b.getAttribute("aria-pressed") === "true",
    ).length,
  }));
  check("filter narrows the grid", filtered.count === 1, `${filtered.count} shown`);
  check("exactly one filter is pressed", filtered.pressed === 1);

  await buttons[0].click(); // back to "All work"
  await new Promise((r) => setTimeout(r, 400));

  await page.click("ul li button.group");
  await new Promise((r) => setTimeout(r, 600));
  const lightbox = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return {
      open: Boolean(dialog),
      modal: dialog?.getAttribute("aria-modal"),
      label: dialog?.getAttribute("aria-label"),
      overflow: document.body.style.overflow,
      focused: document.activeElement?.textContent?.trim().slice(0, 20),
    };
  });
  check("lightbox opens", lightbox.open && lightbox.modal === "true", lightbox.label);
  check("lightbox locks scroll", lightbox.overflow === "hidden");
  await page.screenshot({ path: path.join(OUT, "lightbox.png") });

  await page.keyboard.press("ArrowRight");
  await new Promise((r) => setTimeout(r, 400));
  const advanced = await page.evaluate(
    () => document.querySelector('[role="dialog"]').getAttribute("aria-label"),
  );
  check("arrow keys move through photos", advanced !== lightbox.label, advanced);

  await page.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 400));
  const closed = await page.evaluate(() => ({
    open: Boolean(document.querySelector('[role="dialog"]')),
    overflow: document.body.style.overflow,
  }));
  check("Escape closes lightbox", closed.open === false);
  check("scroll lock released", closed.overflow !== "hidden");

  await page.close();
}

/* ------------------------------------------------------------------- form */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 950 });
  await page.goto(`${BASE}/contact`, { waitUntil: "networkidle0" });

  const labelled = await page.evaluate(() => {
    const fields = [...document.querySelectorAll("input, textarea")];
    return fields
      .filter((f) => f.type !== "hidden")
      .map((f) => {
        const label =
          document.querySelector(`label[for="${CSS.escape(f.id)}"]`) ?? f.closest("label");
        return { name: f.name, labelled: Boolean(label) };
      });
  });
  const unlabelled = labelled.filter((f) => !f.labelled);
  check("every field has a label", unlabelled.length === 0, JSON.stringify(unlabelled));

  await page.type('input[name="firstName"]', "Test");
  await page.type('input[name="phone"]', "0871234567");
  await page.type('textarea[name="message"]', "Leaking tap in the kitchen.");

  await page.click('button[type="submit"]');
  await page.waitForFunction(
    () => {
      const status = document.querySelector('[role="status"]');
      return status && status.textContent.trim().length > 0;
    },
    { timeout: 30000 },
  );
  const status = await page.evaluate(() =>
    document.querySelector('[role="status"]').textContent.trim(),
  );
  // Cloudflare challenges headless browsers in front of the Web3Forms endpoint,
  // so delivery is expected to fail here. What matters is that the visitor is
  // then pointed at the phone number rather than left thinking it sent.
  check(
    "failed delivery tells the visitor to call instead",
    status.includes("087 690 3590") && status.startsWith("Sorry"),
    status,
  );
  await page.screenshot({ path: path.join(OUT, "form-fallback.png") });

  await page.close();
}

/* -------------------------------------------------- headings + landmarks */
for (const route of ["/", "/services", "/about", "/our-work", "/reviews", "/contact"]) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 950 });
  await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded" });
  const info = await page.evaluate(() => ({
    h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim()),
    main: document.querySelectorAll("main").length,
    imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
    title: document.title,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    desc: document.querySelector('meta[name="description"]')?.getAttribute("content")?.slice(0, 45),
  }));
  check(
    `${route} — one <h1>, one <main>, alt on all images`,
    info.h1.length === 1 && info.main === 1 && info.imgsNoAlt === 0,
    `h1=${info.h1.length} main=${info.main} noalt=${info.imgsNoAlt}`,
  );
  console.log(`        title: ${info.title}`);
  console.log(`        canonical: ${info.canonical}`);
  await page.close();
}

await browser.close();

console.log(`\n${problems.length === 0 ? "All checks passed." : `${problems.length} failing: ${problems.join("; ")}`}`);
process.exit(problems.length === 0 ? 0 : 1);
