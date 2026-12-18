import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
const excludedFromIndex = new Set(['/trend/beauty/', '/trend/fashion/', '/trend/living/', '/trend/food/', '/trend/tech/', '/trend/experience/', '/trend/food/ube-taro/', '/trend/food/meringue-roll/', '/trend/food/culinary-class-wars-3/', '/trend/tech/sansa-inpeace/']);
export default defineConfig({
  site: 'https://life-economy-hub.underrate.workers.dev',
  integrations: [sitemap({ filter: (page) => !excludedFromIndex.has(new URL(page).pathname) })],
});
