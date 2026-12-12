import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';

// Keep in sync with `site.url` in src/site.config.ts.
export default defineConfig({
  site: 'https://arabic-blog.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    // Plain Markdown -> HTML. smartypants off: the Arabic punctuation stays exactly as written.
    processor: unified({ smartypants: false, gfm: false }),
  },
  build: { inlineStylesheets: 'always' },
});
