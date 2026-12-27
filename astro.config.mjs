// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Where the site lives.
 * - SITE_URL and BASE_PATH win when set (use them for a custom domain).
 * - On GitHub Actions the address comes from the repository name.
 * - Locally it falls back to the live address.
 */
const [owner = 'ABarqawi9', repo = 'ABarqawi9'] = (process.env.GITHUB_REPOSITORY ?? '').split('/').filter(Boolean);
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  site: process.env.SITE_URL ?? `https://${owner.toLowerCase()}.github.io`,
  base: process.env.BASE_PATH ?? (isUserSite ? '/' : `/${repo}/`),
  trailingSlash: 'always',
  output: 'static',
  integrations: [sitemap()],
  markdown: { shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' }, defaultColor: false } },
});
