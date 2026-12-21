// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { rehypeReveal, rehypeSuits } from './src/lib/rehype-reveal.mjs';

// A user site (<username>.github.io) is served from the domain root, so no `base` is needed.
// If you later add a custom domain, change `site` and add public/CNAME.
export default defineConfig({
  site: 'https://aryan-mehta0402.github.io',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  markdown: {
    // remark/rehype pipeline: maths (KaTeX), Hint/Solution blocks, and !S !H !D !C suit symbols.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, rehypeReveal, rehypeSuits],
    }),
    shikiConfig: { theme: 'github-light' },
  },
});
