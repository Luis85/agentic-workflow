import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const siteBase = process.env.GITHUB_PAGES_BASE || '/agentic-workflow/';

export default defineConfig({
  site: 'https://luis85.github.io',
  base: siteBase,
  output: 'static',
  outDir: './dist',
  srcDir: './src',
  publicDir: './public',
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
    define: {
      'import.meta.env.PUBLIC_SITE_BASE': JSON.stringify(siteBase),
    },
    resolve: {
      // Rolldown's native vite resolver requires `tsconfigPaths` to be present
      // as a boolean in resolveOptions (see binding-zH1vcmbM.d.mts:1851).
      // Astro 6 does not seed this field; @tailwindcss/vite spreads it via
      // `createIdResolver`, so the missing field surfaces as a build error
      // ("Missing field tsconfigPaths on BindingViteResolvePluginConfig").
      // Setting it explicitly here unblocks the brand-token bridge build.
      tsconfigPaths: false,
    },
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
