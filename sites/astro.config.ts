import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');

export default defineConfig({
  site: 'https://luis85.github.io',
  base: process.env.GITHUB_PAGES_BASE ?? '/agentic-workflow/',
  output: 'static',
  outDir: './dist',
  srcDir: './src',
  publicDir: './public',
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        allow: [
          repoRoot,
          resolve(repoRoot, 'docs'),
          resolve(repoRoot, 'specs'),
          resolve(repoRoot, 'issues'),
          resolve(repoRoot, '.claude/skills/specorator-design'),
        ],
      },
      watch: {
        ignored: ['!**/docs/adr/**', '!**/docs/glossary/**', '!**/issues/**'],
      },
    },
  },
});
