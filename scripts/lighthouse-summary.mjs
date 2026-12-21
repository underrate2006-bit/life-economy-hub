#!/usr/bin/env node
// Lighthouse CI 결과(.lighthouseci/lhr-*.json)를 읽어 마크다운 요약을 만들고
// $GITHUB_STEP_SUMMARY 와 콘솔에 출력한다. (lhci assert 실패 여부와 무관하게 요약만 담당)

import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(process.argv[2] || '.lighthouseci');
const CATEGORIES = [
  ['performance', 'Performance'],
  ['accessibility', 'Accessibility'],
  ['best-practices', 'Best Practices'],
  ['seo', 'SEO'],
];
const METRICS = [
  ['first-contentful-paint', 'FCP'],
  ['largest-contentful-paint', 'LCP'],
  ['total-blocking-time', 'TBT'],
  ['cumulative-layout-shift', 'CLS'],
  ['speed-index', 'Speed Index'],
];
const pct = score => (typeof score === 'number' ? Math.round(score * 100) : null);
const badge = score => {
  const n = pct(score);
  if (n === null) return '—';
  return `${n >= 90 ? '🟢' : n >= 50 ? '🟡' : '🔴'} ${n}`;
};

const lines = [];
lines.push('## Lighthouse CI 결과');
lines.push('');

if (!fs.existsSync(dir)) {
  lines.push(`- ⚠️ 결과 폴더가 없습니다: \`${path.relative(process.cwd(), dir)}\` (Lighthouse 수집이 실패했을 수 있습니다. 실행 로그를 확인하세요.)`);
  finish(lines);
  process.exit(0);
}

const files = fs.readdirSync(dir).filter(f => /^lhr-.*\.json$/.test(f)).sort();
const reports = [];
for (const file of files) {
  try {
    const lhr = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    reports.push(lhr);
  } catch { /* 깨진 파일 무시 */ }
}

if (!reports.length) {
  lines.push('- ⚠️ Lighthouse 결과(LHR)가 없습니다. Lighthouse 수집 로그를 확인하세요.');
  finish(lines);
  process.exit(0);
}

const byPath = new Map();
for (const lhr of reports) {
  let pathname = lhr.requestedUrl;
  try { pathname = new URL(lhr.requestedUrl).pathname; } catch { /* keep */ }
  if (!byPath.has(pathname)) byPath.set(pathname, []);
  byPath.get(pathname).push(lhr);
}
const formFactor = reports[0]?.configSettings?.formFactor || 'mobile';
lines.push(`- **측정 방식**: ${formFactor === 'desktop' ? '데스크톱' : '모바일'} (Lighthouse 기본 시뮬레이션 스로틀링)`);
lines.push(`- **측정 페이지**: ${byPath.size}개 · 실행 ${reports.length}회`);
lines.push('');
lines.push('| 페이지 | Performance | Accessibility | Best Practices | SEO |');
lines.push('|---|---:|---:|---:|---:|');
const rows = [...byPath.entries()].sort((a, b) => a[0].localeCompare(b[0]));
for (const [pathname, lhrs] of rows) {
  const cells = CATEGORIES.map(([key]) => {
    const scores = lhrs.map(l => pct(l.categories?.[key]?.score)).filter(n => n !== null);
    if (!scores.length) return '—';
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    const keep = avg / 100;
    return badge(keep);
  });
  lines.push(`| \`${pathname}\` | ${cells.join(' | ')} |`);
}
lines.push('');
lines.push('| 페이지 | FCP | LCP | TBT | CLS | Speed Index |');
lines.push('|---|---:|---:|---:|---:|---:|');
for (const [pathname, lhrs] of rows) {
  const lhr = lhrs[0];
  const cells = METRICS.map(([id]) => lhr.audits?.[id]?.displayValue ?? '—');
  lines.push(`| \`${pathname}\` | ${cells.join(' | ')} |`);
}
lines.push('');
const allScores = reports.flatMap(l => CATEGORIES.map(([key]) => pct(l.categories?.[key]?.score)).filter(n => n !== null));
if (allScores.length) {
  const min = Math.min(...allScores);
  const max = Math.max(...allScores);
  lines.push(`- **전체 카테고리 점수 범위**: ${min}~${max}`);
}
lines.push('- 점수 기준: 🟢 90 이상 · 🟡 50~89 · 🔴 50 미만. 상세 리포트는 아티팩트(`lighthouse-report`)에서 내려받을 수 있습니다.');
lines.push('');
finish(lines);

function finish(summaryLines) {
  const markdown = summaryLines.join('\n');
  console.log(markdown);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown + '\n');
}
