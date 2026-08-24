/**
 * Resizes the genuine KS Plumbing Services photographs (downloaded from the
 * business's existing website) into web-sized assets in /public/images.
 *
 * Images are only resized and re-encoded — nothing is retouched, cropped or
 * composited, so what the site shows is what the business published.
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.join(process.cwd(), "raw-images");
const OUT = path.join(process.cwd(), "public", "images");

/** Longest-edge target per file. */
const TARGETS = {
  "bathroom-shower.jpg": 1920,
  "logo.png": 900,
  default: 1400,
};

await mkdir(OUT, { recursive: true });

for (const file of await readdir(SRC)) {
  const ext = path.extname(file).toLowerCase();
  const name = path.basename(file, ext);
  const max = TARGETS[file] ?? TARGETS.default;
  const pipeline = sharp(path.join(SRC, file)).rotate().resize({
    width: max,
    height: max,
    fit: "inside",
    withoutEnlargement: true,
  });

  if (ext === ".png") {
    await pipeline.png({ compressionLevel: 9, palette: true }).toFile(path.join(OUT, `${name}.png`));
  } else {
    await pipeline.jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, `${name}.jpg`));
  }

  const { width, height } = await sharp(path.join(OUT, `${name}${ext === ".png" ? ".png" : ".jpg"}`)).metadata();
  console.log(`${name.padEnd(28)} ${width}x${height}`);
}
