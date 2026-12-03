/* One-off image optimiser. Re-encodes images in public/ only when the result
   is clearly smaller, so running it again is safe (it skips optimised files).
   Usage: node scripts/optimize-images.mjs */
import sharp from 'sharp';
import { readdir, stat, writeFile, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = 'public';
const MIN_SAVING = 0.12; // keep the new file only if it is at least 12% smaller

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p); else yield p;
  }
}

let before = 0, after = 0;
for await (const file of walk(ROOT)) {
  const ext = extname(file).toLowerCase();
  if (!['.webp', '.png', '.jpg', '.jpeg'].includes(ext)) continue;
  const input = await readFile(file);
  let img = sharp(input);
  const meta = await img.metadata();
  let out;
  if (file.endsWith('logo.png') && meta.width > 512) img = img.resize(512, 512);
  if (ext === '.webp') out = await img.webp({ quality: 76, effort: 6, smartSubsample: true }).toBuffer();
  else if (ext === '.png') out = await img.png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 }).toBuffer();
  else out = await img.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  before += input.length;
  if (out.length < input.length * (1 - MIN_SAVING)) {
    await writeFile(file, out);
    after += out.length;
    console.log(`${file}: ${(input.length / 1024).toFixed(0)} KB -> ${(out.length / 1024).toFixed(0)} KB`);
  } else after += input.length;
}
console.log(`\nImages: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
