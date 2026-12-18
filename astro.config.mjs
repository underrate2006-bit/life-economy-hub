import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
const emptyCategories = new Set(['/trend/beauty/', '/trend/fashion/', '/trend/living/', '/trend/tech/']);
export default defineConfig({
  site: 'https://life-economy-hub.underrate.workers.dev',
  integrations: [sitemap({ filter: (page) => !emptyCategories.has(new URL(page).pathname) })],
});
