import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import { rehypeQuietPress } from './src/lib/rehype-quiet-press.mjs';

// SITE_URL y BASE_PATH los fija el despliegue (GitHub Actions). En local: http://localhost:4321/
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  // Los temas son MDX: el plugin adapta ### y las tablas al marcado Quiet Press.
  markdown: {
    processor: unified({ rehypePlugins: [rehypeQuietPress], smartypants: false }),
    syntaxHighlight: false,
  },
  integrations: [mdx()],
  build: { inlineStylesheets: 'never' },
});
