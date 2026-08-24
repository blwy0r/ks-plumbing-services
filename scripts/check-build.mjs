/**
 * Post-build guard.
 *
 * The enquiry form is the only conversion path on this site that can fail
 * silently: a submission with an empty Web3Forms access key is rejected by the
 * API, and nothing about the page looks wrong. That shipped once already, when
 * an empty environment variable beat the fallback key and the minifier removed
 * the fallback as dead code.
 *
 * So the built bundle is checked for the key it will actually send, and the
 * build fails if it is missing or blank. Runs automatically after `npm run
 * build`.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const CHUNKS = path.join(process.cwd(), ".next", "static", "chunks");

async function jsFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await jsFiles(full)));
    else if (entry.name.endsWith(".js")) found.push(full);
  }
  return found;
}

const files = await jsFiles(CHUNKS);
let endpointSeen = false;
const problems = [];

for (const file of files) {
  const source = await readFile(file, "utf8");
  if (!source.includes("api.web3forms.com")) continue;
  endpointSeen = true;

  const rel = path.relative(process.cwd(), file);

  // An inlined empty key: the exact failure this guard exists for.
  if (/access_key\s*:\s*(""|'')/.test(source)) {
    problems.push(
      `${rel} sends an empty access_key. A defined-but-empty ` +
        `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY will do this — unset it, or give it a real value.`,
    );
    continue;
  }

  // Otherwise the key should be present as a literal somewhere in the chunk.
  const hasKeyLiteral = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/.test(
    source,
  );
  if (!hasKeyLiteral) {
    problems.push(
      `${rel} references the Web3Forms endpoint but contains no access key.`,
    );
  }
}

if (!endpointSeen) {
  console.error(
    "check-build: FAIL — no chunk references api.web3forms.com, so the enquiry\n" +
      "  form cannot submit. The usual cause is an empty access key: the form\n" +
      "  bails out before fetching, and the minifier then removes the request as\n" +
      "  unreachable. Check NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY — unset it, or give\n" +
      "  it a real value.",
  );
  process.exit(1);
}

if (problems.length > 0) {
  console.error("check-build: FAIL");
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log("check-build: enquiry form has a usable Web3Forms access key.");
