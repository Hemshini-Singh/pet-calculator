// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// `site` is REQUIRED — it drives the sitemap, canonical URLs and og:url.
// Update this when the final domain is confirmed (PROJECT.md §1.4).
export default defineConfig({
  site: 'https://petconditionscore.com',
  redirects: {
    '/calculators/pet-age-converter/': '/calculators/dog-age-calculator/',
    '/calculators/pet-calorie-calculator/': '/calculators/dog-food-calculator/',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.endsWith('/500/') &&
        !page.endsWith('/404.html') &&
        !page.endsWith('/500.html'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    format: 'directory',
  },
});
