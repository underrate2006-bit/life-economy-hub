#!/usr/bin/env node
// IndexNow 자동 제출 — main push(또는 workflow_dispatch) 시 /trend/·/posts/ 경로를
// https://api.indexnow.org/indexnow (Bing 등 공용) 와 https://searchadvisor.naver.com/indexnow (네이버)로 보낸다.
// 키 파일은 public/<32자 hex>.txt 이고 https://picklognote.com/<key>.txt 에서 200으로 검증된다.
//
// 환경 변수:
//   INDEXNOW_MODE=changed|all   changed(기본): 직전 커밋에서 변경·추가된 콘텐츠 경로, all: 라이브 sitemap-0.xml의 /trend/·/posts/ 전체
//   BEFORE_SHA, AFTER_SHA       changed 모드의 git diff 범위 (없으면 HEAD 기준으로 보정)
//   KEY_WAIT_SECONDS            키 파일 배포 대기 시간(기본 120초)
//   DRY_RUN=1                   실제 POST 없이 대상만 출력
//   SITE_URL                    기본 https://picklognote.com

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const SITE_URL = (process.env.SITE_URL || 'https://picklognote.com').replace(/\/+$/, '');
const HOST = new URL(SITE_URL).hostname;
const MODE = (process.env.INDEXNOW_MODE || 'changed').toLowerCase();
const KEY_WAIT_SECONDS = Number(process.env.KEY_WAIT_SECONDS ?? 120);
const DRY_RUN = process.env.DRY_RUN === '1';
const ENDPOINTS = [
  { name: 'IndexNow 공용 (Bing 등)', url: 'https://api.indexnow.org/indexnow' },
  { name: '네이버 서치어드바이저', url: 'https://searchadvisor.naver.com/indexnow' },
];
const MAX_URLS_PER_REQUEST = 10000;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const log = (...args) => console.log(...args);
const decodeEntities = value => String(value ?? '').replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi, token => {
  const k = token.slice(1, -1);
  if (k[0] === '#') return String.fromCodePoint(k[1].toLowerCase() === 'x' ? parseInt(k.slice(2), 16) : Number(k.slice(1)));
  return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[k.toLowerCase()] ?? token;
});
const normalizeRoute = href => {
  let pathname = href;
  try { pathname = new URL(href, SITE_URL).pathname; } catch { /* keep */ }
  try { pathname = decodeURIComponent(pathname); } catch { /* keep */ }
  if (!pathname.startsWith('/')) pathname = '/' + pathname;
  if (!pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) pathname += '/';
  return pathname;
};

const writeSummary = markdown => {
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown + '\n');
};

const readKey = () => {
  const publicDir = path.join(ROOT, 'public');
  const keyFiles = fs.readdirSync(publicDir).filter(f => /^[0-9a-f]{32}\.txt$/i.test(f));
  if (keyFiles.length !== 1) {
    throw new Error(`public/ 에서 32자 hex IndexNow 키 파일을 1개 찾아야 합니다. 현재: ${keyFiles.length}개`);
  }
  const key = keyFiles[0].replace(/\.txt$/i, '');
  const content = fs.readFileSync(path.join(publicDir, keyFiles[0]), 'utf8').trim();
  if (content !== key) throw new Error(`public/${keyFiles[0]} 내용이 파일명 키와 다릅니다.`);
  return { key, keyFile: `public/${keyFiles[0]}` };
};

// astro.config.mjs의 excludedFromIndex(사이트맵 제외 목록)를 그대로 읽는다.
const readExcluded = () => {
  const configFile = path.join(ROOT, 'astro.config.mjs');
  if (!fs.existsSync(configFile)) return new Set();
  const match = fs.readFileSync(configFile, 'utf8').match(/excludedFromIndex\s*=\s*new Set\(\s*\[([\s\S]*?)\]\s*\)/);
  if (!match) return new Set();
  return new Set([...match[1].matchAll(/['"]([^'"]+)['"]/g)].map(m => normalizeRoute(m[1])));
};

const git = args => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

const isIndexableArticlePath = routePath =>
  (routePath.startsWith('/trend/') || routePath.startsWith('/posts/')) && !readExcluded().has(routePath);

// changed 모드: 직전 커밋에서 바뀐 콘텐츠 파일 → /trend/·/posts/ URL
const collectChangedUrls = () => {
  const after = process.env.AFTER_SHA || git(['rev-parse', 'HEAD']);
  let before = process.env.BEFORE_SHA || '';
  const zero = /^0+$/.test(before);
  if (!before || zero) {
    try { before = git(['rev-parse', `${after}^`]); } catch { before = ''; }
  }
  if (!before) return { urls: [], files: [], range: '(비교 대상 없음)' };
  const files = git(['diff', '--name-only', '--diff-filter=ACMR', before, after]).split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const routes = new Set();
  for (const file of files) {
    let route = null;
    if (/^src\/data\/discover\/[^/]+\.json$/.test(file)) {
      try {
        const story = JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
        if (story?.href && !story.noindex) route = story.href;
      } catch { /* 삭제·이동된 파일은 건너뜀 */ }
    } else if (/^src\/pages\/posts\/[^/]+\.astro$/.test(file)) {
      route = '/posts/' + path.basename(file, '.astro') + '/';
    } else if (file === 'src/pages/trend/index.astro') {
      route = '/trend/';
    } else if (/^src\/pages\/trend\/[^/[\]]+\/[^/[\]]+\.astro$/.test(file)) {
      route = '/' + file.replace(/^src\/pages\//, '').replace(/\.astro$/, '') + '/';
    }
    if (!route) continue;
    const routePath = normalizeRoute(route);
    if (!isIndexableArticlePath(routePath)) continue;
    routes.add(SITE_URL + routePath);
  }
  return { urls: [...routes].sort(), files, range: `${before.slice(0, 7)}..${after.slice(0, 7)}` };
};

async function fetchWithTimeout(url, options = {}, timeoutMs = 30000) {
  return fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) });
}

// all 모드: 라이브 sitemap-0.xml에서 /trend/·/posts/ URL 전체 (배포 직후 지연을 감안해 재시도)
const collectSitemapUrls = async () => {
  const sitemapUrl = `${SITE_URL}/sitemap-0.xml`;
  let xml = null;
  let lastError = null;
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    try {
      const res = await fetchWithTimeout(sitemapUrl, { headers: { 'cache-control': 'no-cache' } }, 20000);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      if (!text.includes('<urlset')) throw new Error('urlset 이 없는 응답');
      xml = text;
      break;
    } catch (error) {
      lastError = error;
      log(`sitemap 조회 ${attempt}/6 실패: ${error.message}`);
      if (attempt < 6) await sleep(10000);
    }
  }
  if (!xml) throw new Error(`sitemap 조회 실패: ${sitemapUrl} (${lastError?.message})`);
  const urls = new Set();
  for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
    try {
      const url = new URL(decodeEntities(m[1]));
      if (url.hostname !== HOST) continue;
      const routePath = normalizeRoute(url.pathname);
      if (!isIndexableArticlePath(routePath)) continue;
      urls.add(SITE_URL + routePath);
    } catch { /* 잘못된 URL 무시 */ }
  }
  return { urls: [...urls].sort(), files: [], range: 'sitemap-0.xml' };
};

const waitForKeyFile = async key => {
  const keyUrl = `${SITE_URL}/${key}.txt`;
  const deadline = Date.now() + KEY_WAIT_SECONDS * 1000;
  let last = '';
  for (;;) {
    try {
      const res = await fetchWithTimeout(keyUrl, { headers: { 'cache-control': 'no-cache' } }, 15000);
      const body = (await res.text()).trim();
      if (res.status === 200 && body === key) {
        log(`키 파일 확인 OK: ${keyUrl} → HTTP 200`);
        return { ok: true, detail: 'HTTP 200 · 키 일치' };
      }
      last = `HTTP ${res.status} · body ${JSON.stringify(body.slice(0, 48))}`;
    } catch (error) {
      last = error.message;
    }
    if (Date.now() >= deadline) {
      log(`키 파일 확인 실패: ${keyUrl} (${last})`);
      return { ok: false, detail: last };
    }
    log(`키 파일 대기 중: ${keyUrl} (${last}) — ${Math.max(0, Math.round((deadline - Date.now()) / 1000))}초 남음`);
    await sleep(10000);
  }
};

const submitToEndpoint = async (endpoint, payload) => {
  if (DRY_RUN) return { status: 'DRY_RUN', ok: true, body: '' };
  let outcome = { status: null, ok: false, body: '' };
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const res = await fetchWithTimeout(endpoint.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      }, 30000);
      const text = await res.text().catch(() => '');
      outcome = { status: res.status, ok: res.status === 200 || res.status === 202, body: text.replace(/\s+/g, ' ').slice(0, 300) };
      if (outcome.ok || (res.status >= 400 && res.status < 500)) break; // 4xx는 재시도해도 같음
    } catch (error) {
      outcome = { status: null, ok: false, body: error.message };
    }
    if (attempt < 2) await sleep(5000);
  }
  return outcome;
};

async function main() {
  const { key } = readKey();
  const keyLocation = `${SITE_URL}/${key}.txt`;
  log(`IndexNow mode=${MODE} site=${SITE_URL} key=${key.slice(0, 4)}…${key.slice(-4)} (${key.length}자)`);

  const { urls, files, range } = (MODE === 'all' || MODE === 'sitemap')
    ? await collectSitemapUrls()
    : collectChangedUrls();

  const summaryLines = [];
  summaryLines.push('## IndexNow 제출 결과');
  summaryLines.push('');
  summaryLines.push(`- **모드**: \`${MODE}\` (${MODE === 'changed' ? '직전 커밋에서 변경·추가된 /trend/·/posts/ 경로' : '라이브 sitemap-0.xml의 /trend/·/posts/ 전체'})`);
  summaryLines.push(`- **범위**: \`${range}\` · 변경 파일 ${files.length}개`);
  summaryLines.push(`- **키 위치**: ${keyLocation}`);
  summaryLines.push(`- **제출 URL 수**: ${urls.length}개`);

  if (!urls.length) {
    log('제출할 /trend/·/posts/ URL이 없습니다. (콘텐츠 변경 없음 — 제출 생략)');
    if (files.length) log(`변경 파일: ${files.join(', ')}`);
    summaryLines.push('- **결과**: ℹ️ 제출할 /trend/·/posts/ URL 없음 — 제출 생략 (정상 종료)');
    writeSummary(summaryLines.join('\n'));
    return 0;
  }

  log(`제출 대상 URL ${urls.length}개:`);
  for (const u of urls.slice(0, 50)) log(`  - ${u}`);
  if (urls.length > 50) log(`  … 외 ${urls.length - 50}개`);

  summaryLines.push('');
  summaryLines.push('<details><summary>제출 URL 목록</summary>');
  summaryLines.push('');
  for (const u of urls.slice(0, 100)) summaryLines.push(`- ${u}`);
  if (urls.length > 100) summaryLines.push(`- … 외 ${urls.length - 100}개`);
  summaryLines.push('');
  summaryLines.push('</details>');
  summaryLines.push('');

  // 키 파일이 실제 사이트에서 200·키 일치로 검증되는지 확인한 뒤 제출한다.
  const keyCheck = DRY_RUN ? { ok: true, detail: 'DRY_RUN' } : await waitForKeyFile(key);
  if (!keyCheck.ok) {
    log(`키 파일 검증을 통과하지 못해 제출을 중단합니다: ${keyCheck.detail}`);
    summaryLines.push(`- **키 파일 확인**: ❌ ${keyCheck.detail}`);
    summaryLines.push('- **결과**: ❌ 실패 (키 파일 200 검증 실패로 제출하지 않음)');
    writeSummary(summaryLines.join('\n'));
    return 1;
  }
  summaryLines.push(`- **키 파일 확인**: ✅ ${keyCheck.detail}`);

  const payload = { host: HOST, key, keyLocation, urlList: urls };
  const results = [];
  for (let i = 0; i < urls.length; i += MAX_URLS_PER_REQUEST) {
    const chunk = { ...payload, urlList: urls.slice(i, i + MAX_URLS_PER_REQUEST) };
    for (const endpoint of ENDPOINTS) {
      const outcome = await submitToEndpoint(endpoint, chunk);
      results.push({ endpoint, ...outcome });
      log(`${endpoint.name} → ${outcome.status ?? 'ERR'} ${outcome.ok ? 'OK' : 'FAIL'}${outcome.body ? ' · ' + outcome.body : ''}`);
    }
  }

  summaryLines.push('');
  summaryLines.push('| 엔드포인트 | 결과 | 응답 |');
  summaryLines.push('|---|---|---|');
  for (const r of results) {
    const status = r.ok ? `✅ HTTP ${r.status}` : `❌ ${r.status ?? 'ERROR'}`;
    summaryLines.push(`| ${r.endpoint.name} <${r.endpoint.url}> | ${status} | ${(r.body || '').replace(/\|/g, '\\|').slice(0, 120)} |`);
  }
  const allOk = results.every(r => r.ok);
  summaryLines.push('');
  summaryLines.push(`- **결과**: ${allOk ? '✅ 제출 성공' : '❌ 일부 엔드포인트 제출 실패'}`);

  writeSummary(summaryLines.join('\n'));
  log('\n' + summaryLines.join('\n'));
  return allOk ? 0 : 1;
}

main()
  .then(code => process.exit(code))
  .catch(error => {
    console.error(`IndexNow 제출 오류: ${error.message}`);
    writeSummary(`## IndexNow 제출 결과\n\n- **결과**: ❌ 오류 — ${error.message}\n`);
    process.exit(1);
  });
