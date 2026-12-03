// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.logicielzrj.com',
  // Keep the exact same URLs as the original static site:
  // about.astro -> about.html, fr/index.astro -> fr/index.html
  build: { format: 'preserve' },
  // Collapse whitespace in the generated HTML (smaller pages).
  compressHTML: true,
  devToolbar: { enabled: false },
});
