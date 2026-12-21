#!/usr/bin/env node
// PR SEO·링크 체크 — `npm run build` 산출물(dist/)을 검사한다.
//  ① 기사 제목 길이 (RULE-01 v2: 25~34자, 32자 초과는 권고 경고)
//  ② meta description 누락
//  ③ noindex 페이지가 sitemap-0.xml에 포함되었는지
//  ④ 애드센스 승인 전 제휴 링크(naver.me·coupang)나 rel="sponsored" 혼입
//  ⑤ 내부 깨진 링크
//
// 사용:
//   node scripts/check-seo.mjs                       # 전체 기사 대상(엄격)
//   node scripts/check-seo.mjs --changed-files changed-files.txt
//     → PR에서 변경된 콘텐츠 파일에 해당하는 페이지만 ①·②를 오류로 취급하고,
//       나머지 기존 글은 경고로만 표시한다. ③·④·⑤는 명확한 오류이므로 항상 실패 사유.
// 옵션: --dist <dir>(기본 dist) --summary <file> --json <file> --root <dir>(기본 cwd)

import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const arg = (name, fallback = null) => {
  const i = argv.findIndex(a => a === name || a.startsWith(name + '='));
  if (i === -1) return fallback;
  if (argv[i].includes('=')) return argv[i].slice(argv[i].indexOf('=') + 1);
  return argv[i + 1] ?? fallback;
};
const hasFlag = name => argv.includes(name);

const ROOT = path.resolve(arg('--root', process.cwd()));
const DIST = path.resolve(ROOT, arg('--dist', 'dist'));
const SUMMARY_PATH = arg('--summary', null);
const JSON_PATH = arg('--json', null);
const CHANGED_FILES_PATH = arg('--changed-files', null);

const SITE_HOSTS = new Set(['picklognote.com', 'www.picklognote.com']);

// ---------- helpers ----------
const decodeEntities = value => String(value ?? '').replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi, token => {
  const k = token.slice(1, -1);
  if (k[0] === '#') return String.fromCodePoint(k[1].toLowerCase() === 'x' ? parseInt(k.slice(2), 16) : Number(k.slice(1)));
  return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[k.toLowerCase()] ?? token;
});
const decodeSafe = value => { try { return decodeURIComponent(value); } catch { return value; } };
const charCount = text => [...String(text ?? '').normalize('NFC')].length;
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(file) : [file];
});
const normalizeRoute = href => {
  let pathname = href;
  try { pathname = new URL(href, 'https://picklognote.com').pathname; } catch { /* keep */ }
  pathname = decodeSafe(pathname);
  if (!pathname.startsWith('/')) pathname = '/' + pathname;
  if (!pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) pathname += '/';
  return pathname;
};
const parseAttrs = tag => {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  for (const m of tag.matchAll(re)) attrs[m[1].toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? '');
  return attrs;
};
const escapeCmd = text => String(text).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');

// ---------- inputs ----------
if (!fs.existsSync(DIST) || !fs.statSync(DIST).isDirectory()) {
  console.error('dist/ 디렉터리가 없습니다. 먼저 `npm run build`를 실행하세요.');
  process.exit(1);
}

let changedProvided = CHANGED_FILES_PATH !== null;
const changedFiles = changedProvided
  ? fs.readFileSync(path.resolve(ROOT, CHANGED_FILES_PATH), 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean)
  : [];
if (!changedProvided && process.env.SEO_CHANGED_FILES) {
  changedProvided = true;
  changedFiles.push(...process.env.SEO_CHANGED_FILES.split(/\r?\n/).map(s => s.trim()).filter(Boolean));
}

// 제외 목록(사이트맵 필터)은 astro.config.mjs의 excludedFromIndex를 단일 출처로 읽는다.
const readExcludedFromConfig = () => {
  const configFile = path.join(ROOT, 'astro.config.mjs');
  if (!fs.existsSync(configFile)) return new Set();
  const source = fs.readFileSync(configFile, 'utf8');
  const match = source.match(/excludedFromIndex\s*=\s*new Set\(\s*\[([\s\S]*?)\]\s*\)/);
  if (!match) return new Set();
  return new Set([...match[1].matchAll(/['"]([^'"]+)['"]/g)].map(m => normalizeRoute(m[1])));
};

// 제휴 공개 스위치: src/data/affiliate.ts의 affiliatePublicationEnabled
const readAffiliateEnabled = () => {
  const file = path.join(ROOT, 'src/data/affiliate.ts');
  if (!fs.existsSync(file)) return false;
  const match = fs.readFileSync(file, 'utf8').match(/affiliatePublicationEnabled\s*=\s*(true|false)/);
  return match ? match[1] === 'true' : false;
};

// ---------- changed source files → routes ----------
// 변경 파일 중 "기사 본문/메타"를 직접 바꾸는 파일만 기사 단위 검사 범위로 잡는다.
// 공용 레이아웃·컴포넌트·라우트 템플릿이 바뀌면 전체 기사가 범위.
const GLOBAL_TEMPLATE_PATTERNS = [
  /^src\/components\//, /^src\/layouts\//, /^src\/lib\//, /^src\/styles\//,
  /^src\/data\/discovery\.ts$/, /^src\/data\/posts\.ts$/, /^src\/data\/editorial\.ts$/,
  /^astro\.config\.mjs$/, /^src\/pages\/trend\/\[category\]\.astro$/, /^src\/pages\/trend\/read\/\[slug\]\.astro$/,
  /^scripts\/check-(?:titles|faq|editorial)\.mjs$/,
];
const mapChangedFilesToRoutes = files => {
  const routes = new Set();
  let globalScope = false;
  for (const raw of files) {
    const file = raw.replace(/\\/g, '/');
    if (GLOBAL_TEMPLATE_PATTERNS.some(re => re.test(file))) { globalScope = true; continue; }
    let route = null;
    if (/^src\/data\/discover\/[^/]+\.json$/.test(file)) {
      try {
        const story = JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
        if (story && !story.noindex) route = story.href;
      } catch { /* 삭제·이동된 파일 등은 무시 */ }
    } else if (/^src\/pages\/posts\/[^/]+\.astro$/.test(file)) {
      route = '/posts/' + path.basename(file, '.astro') + '/';
    } else if (file === 'src/pages/trend/index.astro') {
      route = '/trend/';
    } else if (/^src\/pages\/trend\/[^/[\]]+\/[^/[\]]+\.astro$/.test(file)) {
      route = '/' + file.replace(/^src\/pages\//, '').replace(/\.astro$/, '') + '/';
    }
    if (route) routes.add(normalizeRoute(route));
  }
  return { routes, globalScope };
};

const { routes: changedRoutes, globalScope } = mapChangedFilesToRoutes(changedFiles);
const scopeAll = !changedProvided || globalScope;
const scopeLabel = !changedProvided
  ? '전체 (변경 파일 목록 미지정)'
  : globalScope
    ? '전체 (공용 템플릿 변경)'
    : changedRoutes.size
      ? `변경 기사 ${changedRoutes.size}개`
      : '변경 콘텐츠 기사 없음';
const inScope = route => scopeAll || changedRoutes.has(route);

// ---------- load dist ----------
const distFiles = new Set(walk(DIST).map(f => path.relative(DIST, f).split(path.sep).join('/')));
const htmlFiles = [...distFiles].filter(f => f.endsWith('.html') && f !== '404.html');

const routeToSource = new Map();
// 게시판 글
for (const f of walk(path.join(ROOT, 'src/pages')).filter(f => f.endsWith('.astro'))) {
  const rel = path.relative(path.join(ROOT, 'src/pages'), f).split(path.sep).join('/');
  if (rel.includes('[')) continue;
  let route = '/' + rel.replace(/\.astro$/, '').replace(/\/index$/, '') + '/';
  route = route.replace(/\/\/+/g, '/');
  if (route === '/404/') continue;
  routeToSource.set(route, 'src/pages/' + rel);
}
// 디스커버리 글
const discoverDir = path.join(ROOT, 'src/data/discover');
if (fs.existsSync(discoverDir)) {
  for (const f of walk(discoverDir).filter(f => f.endsWith('.json'))) {
    try {
      const story = JSON.parse(fs.readFileSync(f, 'utf8'));
      if (story?.href) routeToSource.set(normalizeRoute(story.href), path.relative(ROOT, f).split(path.sep).join('/'));
    } catch { /* ignore */ }
  }
}
routeToSource.set('/trend/', 'src/pages/trend/index.astro');

const pages = [];
for (const rel of htmlFiles) {
  const html = fs.readFileSync(path.join(DIST, rel), 'utf8');
  const route = '/' + rel.replace(/index\.html$/, '');
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].replace(/<[^>]*>/g, '')).trim() : '';
  let description = null;
  let robots = null;
  for (const tag of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = parseAttrs(tag[0]);
    if ((attrs.name || '').toLowerCase() === 'description' && description === null) description = attrs.content ?? '';
    if ((attrs.name || '').toLowerCase() === 'robots' && robots === null) robots = attrs.content ?? '';
  }
  let isArticle = false;
  for (const block of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(block[1]);
      for (const item of Array.isArray(parsed) ? parsed : [parsed]) {
        const type = item && item['@type'];
        if (type === 'Article' || (Array.isArray(type) && type.includes('Article'))) isArticle = true;
      }
    } catch { /* ignore malformed ld+json */ }
  }
  const noindex = /\bnoindex\b/i.test(robots ?? '');
  pages.push({
    rel, route, html, title, description, noindex, isArticle,
    source: routeToSource.get(route) ?? `dist/${rel}`,
  });
}
const articles = pages.filter(p => p.isArticle);

// ---------- sitemap ----------
const issues = []; // {check, level:'error'|'warning', route, source, message}
const addIssue = (check, level, page, message) => {
  issues.push({
    check, level, route: typeof page === 'string' ? null : page.route,
    source: typeof page === 'string' ? null : page.source, message,
  });
};

const sitemapFile = path.join(DIST, 'sitemap-0.xml');
const sitemapPaths = new Set();
if (fs.existsSync(sitemapFile)) {
  const xml = fs.readFileSync(sitemapFile, 'utf8');
  for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
    try {
      const url = new URL(decodeEntities(m[1]));
      if (url.protocol !== 'https:' || !SITE_HOSTS.has(url.hostname)) {
        addIssue('noindex-sitemap', 'warning', 'dist/sitemap-0.xml', `sitemap URL 호스트가 사이트와 다릅니다: ${m[1]}`);
        continue;
      }
      sitemapPaths.add(normalizeRoute(url.pathname));
    } catch {
      addIssue('noindex-sitemap', 'warning', 'dist/sitemap-0.xml', `sitemap URL 형식 오류: ${m[1]}`);
    }
  }
} else {
  addIssue('noindex-sitemap', 'error', 'dist/sitemap-0.xml', 'dist/sitemap-0.xml 이 없습니다.');
}

// ---------- ① 제목 길이 / ② meta description ----------
const articleScoped = (page, check, message) => {
  addIssue(check, inScope(page.route) ? 'error' : 'warning', page, message);
};
for (const page of articles) {
  const length = charCount(page.title);
  if (!page.title) articleScoped(page, 'title', '제목(<title>)이 비어 있습니다.');
  else if (length > 34) articleScoped(page, 'title', `제목이 ${length}자로 34자 상한을 넘었습니다 (RULE-01 v2): ${page.title}`);
  else {
    if (length > 32) addIssue('title', 'warning', page, `제목이 ${length}자입니다(권장 25~32자, 상한 34자): ${page.title}`);
    if (length < 25) addIssue('title', 'warning', page, `제목이 ${length}자로 25자 하한보다 짧습니다(권장 25~32자): ${page.title}`);
  }
  if (page.description === null || page.description.trim() === '') {
    articleScoped(page, 'description', 'meta description이 누락되었습니다.');
  } else {
    const dLength = charCount(page.description.trim());
    if (dLength > 160) addIssue('description', 'warning', page, `meta description이 ${dLength}자로 160자를 넘습니다.`);
    if (dLength < 30) addIssue('description', 'warning', page, `meta description이 ${dLength}자로 짧습니다(권장 50~160자).`);
  }
}
// 기사 외 페이지의 meta description 누락은 경고
for (const page of pages.filter(p => !p.isArticle)) {
  if (page.description === null || page.description.trim() === '') {
    addIssue('description', 'warning', page, 'meta description이 누락되었습니다.');
  }
}

// ---------- ③ noindex 페이지가 sitemap에 포함 ----------
for (const page of pages) {
  if (page.noindex && sitemapPaths.has(normalizeRoute(page.route))) {
    addIssue('noindex-sitemap', 'error', { route: page.route, source: 'astro.config.mjs' },
      `noindex 페이지가 sitemap-0.xml에 포함되어 있습니다: ${page.route} (astro.config.mjs의 excludedFromIndex 확인)`);
  }
}
for (const p of sitemapPaths) {
  if (p === '/' || p.endsWith('/')) {
    const relFile = p === '/' ? 'index.html' : p.slice(1) + 'index.html';
    if (!distFiles.has(relFile)) addIssue('noindex-sitemap', 'warning', 'dist/sitemap-0.xml', `sitemap에 있지만 빌드 산출물에 없는 경로: ${p}`);
  }
}

// ---------- ④ 제휴 링크/표식 혼입 ----------
const affiliateEnabled = readAffiliateEnabled();
const AFFILIATE_HREF = /(?:^|\/\/|\.)naver\.me(?:\/|$)|naver\.me\//i;
const AFFILIATE_HREF2 = /coupang\.com|partners\.coupang|coupangads/i;
for (const page of pages) {
  const hits = new Set();
  const missingSponsored = new Set();
  for (const m of page.html.matchAll(/<a\b[^>]*>/gi)) {
    const attrs = parseAttrs(m[0]);
    const href = attrs.href ?? '';
    const rel = attrs.rel ?? '';
    const isAffiliate = AFFILIATE_HREF.test(href) || AFFILIATE_HREF2.test(href);
    const hasSponsored = /\bsponsored\b/i.test(rel);
    if (isAffiliate) {
      if (!affiliateEnabled) hits.add(href);
      else if (!hasSponsored) missingSponsored.add(href);
    }
    if (hasSponsored && !affiliateEnabled) hits.add(`rel="sponsored" (${href || 'href 없음'})`);
  }
  // 앵커가 아닌 곳에 링크 문자열이 남은 경우도 잡는다(예: 본문 텍스트·스크립트 데이터).
  if (!affiliateEnabled) {
    for (const m of page.html.matchAll(/https?:\/\/[^\s"'<>]*(?:naver\.me\/|coupang\.com\/)[^\s"'<>]*/gi)) {
      const found = m[0];
      if (![...hits].some(h => found.includes(h))) hits.add(found);
    }
  }
  for (const hit of hits) {
    addIssue('affiliate', 'error', page, affiliateEnabled
      ? `제휴 표식 오류: ${hit}`
      : `애드센스 승인 전 제휴 링크/표식(affiliatePublicationEnabled=false)이 공개 HTML에 포함: ${hit}`);
  }
  for (const href of missingSponsored) {
    addIssue('affiliate', inScope(page.route) ? 'error' : 'warning', page, `제휴 링크에 rel="sponsored" 누락: ${href}`);
  }
}

// ---------- ⑤ 내부 깨진 링크 ----------
const existsInDist = pathname => {
  const rel = pathname.replace(/^\/+/, '');
  const candidates = pathname.endsWith('/')
    ? [rel + 'index.html', rel.replace(/\/$/, '')]
    : [rel, rel + '/index.html', rel + '.html'];
  return candidates.some(c => c && distFiles.has(c));
};
let internalLinkCount = 0;
const brokenByPage = new Map();
for (const page of pages) {
  const base = 'https://picklognote.com' + page.route;
  for (const m of page.html.matchAll(/<a\b[^>]*>/gi)) {
    const attrs = parseAttrs(m[0]);
    const href = (attrs.href ?? '').trim();
    if (!href || href.startsWith('#') || /^(?:mailto:|tel:|javascript:|data:|sms:)/i.test(href)) continue;
    let url;
    try { url = new URL(href, base); } catch { continue; }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') continue;
    if (!SITE_HOSTS.has(url.hostname)) continue;
    const pathname = decodeSafe(url.pathname);
    internalLinkCount += 1;
    if (existsInDist(pathname)) continue;
    if (!brokenByPage.has(page)) brokenByPage.set(page, new Set());
    brokenByPage.get(page).add(href);
  }
}
for (const [page, hrefs] of brokenByPage) {
  for (const href of hrefs) addIssue('links', 'error', page, `내부 깨진 링크: ${href}`);
}

// ---------- report ----------
const errors = issues.filter(i => i.level === 'error');
const warnings = issues.filter(i => i.level === 'warning');
const CHECKS = [
  ['title', '① 제목 길이 (RULE-01 v2 · 34자 초과 금지)'],
  ['description', '② meta description 누락'],
  ['noindex-sitemap', '③ noindex 페이지 sitemap 포함'],
  ['affiliate', '④ 애드센스 승인 전 제휴 링크·rel="sponsored" 혼입'],
  ['links', '⑤ 내부 깨진 링크'],
];
const countFor = (check, level) => issues.filter(i => i.check === check && i.level === level).length;
const checkStatus = check => {
  const e = countFor(check, 'error');
  const w = countFor(check, 'warning');
  if (e) return `❌ 오류 ${e}${w ? ` · 경고 ${w}` : ''}`;
  if (w) return `⚠️ 경고 ${w}`;
  return '✅ 통과';
};

const lines = [];
lines.push('## PR SEO·링크 체크 결과');
lines.push('');
lines.push(`- **결과**: ${errors.length ? `❌ 실패 (오류 ${errors.length} · 경고 ${warnings.length})` : `✅ 통과 (오류 0 · 경고 ${warnings.length})`}`);
lines.push(`- **적용 범위(기사별 검사)**: ${scopeLabel}`);
if (changedRoutes.size) lines.push(`- **변경 기사 경로**: ${[...changedRoutes].map(r => '`' + r + '`').join(', ')}`);
lines.push(`- **검사 대상**: 기사 ${articles.length}편 / HTML ${pages.length}개 / 내부 링크 ${internalLinkCount}개 / sitemap URL ${sitemapPaths.size}개`);
lines.push(`- **제휴 공개 스위치(affiliatePublicationEnabled)**: ${affiliateEnabled ? 'ON' : 'OFF'}`);
lines.push('');
lines.push('| 검사 항목 | 결과 |');
lines.push('|---|---|');
for (const [check, label] of CHECKS) lines.push(`| ${label} | ${checkStatus(check)} |`);
lines.push('');
if (issues.length) {
  lines.push('### 상세');
  lines.push('');
  for (const i of issues) {
    const loc = i.route ? `\`${i.route}\`` : '';
    lines.push(`- ${i.level === 'error' ? '❌ **오류**' : '⚠️ 경고'} \`${i.check}\` ${loc ? loc + ' — ' : ''}${i.message}`);
  }
  lines.push('');
}
const markdown = lines.join('\n');
console.log(markdown);

// GitHub Actions annotation
for (const i of issues) {
  const level = i.level === 'error' ? 'error' : 'warning';
  const props = [`title=${escapeCmd(i.check + (i.level === 'error' ? ' 오류' : ' 경고'))}`];
  if (i.source) props.unshift(`file=${escapeCmd(i.source)}`);
  console.log(`::${level} ${props.join(',')}::${escapeCmd(i.message)}`);
}

if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown + '\n');
if (SUMMARY_PATH) fs.writeFileSync(path.resolve(ROOT, SUMMARY_PATH), markdown + '\n');
if (JSON_PATH) {
  fs.writeFileSync(path.resolve(ROOT, JSON_PATH), JSON.stringify({
    ok: errors.length === 0, scope: scopeLabel, errors, warnings,
    counts: { articles: articles.length, pages: pages.length, internalLinks: internalLinkCount, sitemapUrls: sitemapPaths.size },
  }, null, 2));
}
if (errors.length) {
  console.error(`\nSEO·링크 체크 실패: 오류 ${errors.length}건`);
  process.exit(1);
}
console.log(`\nSEO·링크 체크 통과: 오류 0 · 경고 ${warnings.length}건`);
