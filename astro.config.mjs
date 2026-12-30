import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
const excludedFromIndex = new Set([
  '/trend/beauty/', '/trend/fashion/', '/trend/living/',
  '/trend/food/ube-taro/', '/trend/food/meringue-roll/', '/trend/food/culinary-class-wars-3/', '/trend/tech/sansa-inpeace/',
  // 2026-12-31 애드센스 통과율 개선: 초기 패션·식품·캠페인·단순 행사 글 noindex — src/data/discover/*.json의 noindex: true와 짝을 맞춘다.
  '/trend/read/winter-gwamegi-guide/',
  '/trend/read/winter-leg-warmer-styling/',
  '/trend/read/year-end-velvet-skirt/',
  '/trend/read/fleece-skirt-pants-guide/',
  '/trend/read/sungsimdang-siru-december/',
  '/trend/read/sungsimdang-strawberry-siru-waiting/',
  '/trend/read/undirty-drytic-dada-pink/',
  '/trend/read/korea-university-campus-dating-show-anam/',
  '/trend/read/gentle-monster-ai-glasses-demo/',
  '/trend/read/oneul-sugeo-price-area-2026/',
  '/trend/read/gwanghwamun-lantern-winter-walk/',
]);
export default defineConfig({
  site: 'https://picklognote.com',
  integrations: [sitemap({ filter: (page) => !excludedFromIndex.has(new URL(page).pathname) })],
});
