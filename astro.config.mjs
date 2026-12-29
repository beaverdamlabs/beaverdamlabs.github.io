import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://beaverdamlabs.github.io',
  build: { inlineStylesheets: 'always' },
  markdown: { syntaxHighlight: false },
});
