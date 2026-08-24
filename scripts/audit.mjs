/**
 * Factual audit helper.
 *
 * Dumps the visible prose of every page so each sentence can be checked back
 * against the verified source data in src/data/site.ts.
 */
const BASE = "http://localhost:4321";
const ROUTES = [
  "/",
  "/services",
  "/about",
  "/our-work",
  "/reviews",
  "/contact",
  "/privacy-policy",
];

for (const route of ROUTES) {
  const html = await (await fetch(BASE + route)).text();
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&#x2F;/g, "/")
    .replace(/&rsquo;|&#8217;/g, "'")
    .replace(/&mdash;|&#8212;/g, "—");

  const lines = text
    .split("\n")
    .map((s) => s.trim())
    .filter((s) => s.length > 2);

  const deduped = [];
  for (const line of lines) {
    if (deduped[deduped.length - 1] !== line) deduped.push(line);
  }

  console.log(`\n########## ${route}`);
  console.log(deduped.join("\n"));
}
