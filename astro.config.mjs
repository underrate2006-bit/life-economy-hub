import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// TODO: 개인 도메인 연결 시 site 값을 실제 도메인으로 교체
export default defineConfig({ site: 'https://life-economy-hub.underrate.workers.dev', integrations: [sitemap()] });
