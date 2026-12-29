import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://beaverdam-labs.github.io',
  build: { inlineStylesheets: 'always' },
  markdown: { syntaxHighlight: false },
});
