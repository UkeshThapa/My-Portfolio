import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import {sitemap} from './ops/sitemap.mjs';
import tailwind from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
if (existsSync('.env')) process.loadEnvFile('.env');
if (process.env.PORTFOLIO_PREVIEW === '1' && process.argv.includes('build')) throw new Error('Preview records are development-only');
export default defineConfig({
  integrations:[sitemap(process.env.PORTFOLIO_SITE,process.env.PORTFOLIO_BASE||'/')],
  output:'static', cacheDir:'.astro/build-cache', base:process.env.PORTFOLIO_BASE || '/', site:process.env.PORTFOLIO_SITE || undefined,
  devToolbar:{enabled:false}, vite:{cacheDir:'.astro/vite-cache',plugins:[tailwind()]},
  markdown:{remarkPlugins:[remarkMath],rehypePlugins:[rehypeKatex],shikiConfig:{theme:'github-light'}},
});
