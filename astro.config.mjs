import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import remarkLineBreaks from './src/lib/remark-line-breaks.mjs';
import rehypeImageAttrs from './src/lib/rehype-image-attrs.mjs';

// 正式な公開 URL。サイトマップと canonical に使うので、ドメインを変えるときはここと public/robots.txt を直す。
export default defineConfig({
  site: 'https://rinyaku-website.pages.dev',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkLineBreaks],
    rehypePlugins: [rehypeImageAttrs],
  },
  build: {
    format: 'directory',
  },
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
});
