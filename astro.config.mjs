// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

import sitemap from '@astrojs/sitemap';
import wrapTables from './plugins/rehype-wrap-tables.mjs';
import optimizeImages from './plugins/rehype-optimize-images.mjs';
import { tagRedirects } from './src/lib/tag-redirects.mjs';
import { contentRedirects } from './src/lib/content-redirects.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://tarlow.space',
  integrations: [sitemap()],
  // Retired tag and content addresses. Astro emits a small redirect page for
  // each one so old links still land somewhere useful.
  redirects: { ...tagRedirects, ...contentRedirects },
  // The site is tiny and static, so hovering a link can fetch the next page
  // before the click. Hover rather than viewport, to avoid prefetching every
  // link on a listing page.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  // Astro 7 defaults compressHTML to 'jsx', which strips whitespace between
  // inline elements. Keep the v6 HTML-aware behavior until spacing is audited.
  compressHTML: true,
  markdown: {
    // Astro 7 renders Markdown with Sätteri by default. The two HAST plugins
    // below are still written for the unified pipeline, so opt back into it.
    processor: unified(),
    rehypePlugins: [wrapTables, optimizeImages],
  },
});
