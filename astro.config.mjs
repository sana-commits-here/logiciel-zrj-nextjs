// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.logicielzrj.com',
  // Keep the exact same URLs as the original static site:
  // about.astro -> about.html, fr/index.astro -> fr/index.html
  build: { format: 'preserve' },
  // Keep the HTML output as written (no whitespace collapsing).
  compressHTML: false,
  devToolbar: { enabled: false },
});
