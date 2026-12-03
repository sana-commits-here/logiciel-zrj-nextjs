/* Runs after `astro build`. Astro already minifies what it bundles (_astro/);
   this minifies the plain files copied from public/ (css/, js/).
   Uses lightningcss and the oxc minifier that ship with Astro's toolchain. */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { transform as transformCss } from 'lightningcss';
import { minifySync } from 'rolldown/utils';

const DIST = 'dist';
let before = 0, after = 0;

for (const dir of ['css', 'js']) {
  for (const name of await readdir(join(DIST, dir))) {
    const file = join(DIST, dir, name);
    const ext = extname(name);
    const src = await readFile(file);
    let out;
    if (ext === '.css') {
      out = transformCss({ filename: name, code: src, minify: true }).code;
    } else if (ext === '.js') {
      const res = minifySync(name, src.toString('utf8'), { compress: true, mangle: true });
      if (res.errors && res.errors.length) throw new Error(`${file}: ${res.errors[0].message}`);
      out = Buffer.from(res.code);
    } else continue;
    await writeFile(file, out);
    before += src.length; after += out.length;
    console.log(`  ${dir}/${name}: ${(src.length / 1024).toFixed(1)} KB -> ${(out.length / 1024).toFixed(1)} KB`);
  }
}
console.log(`Minified css/js: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
