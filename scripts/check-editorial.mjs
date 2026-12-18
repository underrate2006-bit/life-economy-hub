import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const directory = new URL('../editorial/candidates/', import.meta.url);
const categories = new Set(['beauty', 'fashion', 'living', 'food', 'tech', 'experience']);
const isText = (value) => typeof value === 'string' && value.trim().length > 0;
const isDate = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
};
const files = (await readdir(directory)).filter((file) => file.endsWith('.json')).sort();
for (const file of files) {
  const candidate = JSON.parse(await readFile(new URL(file, directory), 'utf8'));
  const check = (condition, detail) => assert.ok(condition, `${file}: ${detail}`);
  check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(candidate.slug) && file === `${candidate.slug}.json`, 'slug must match filename');
  check(categories.has(candidate.category), 'unknown category');
  check(['researched', 'draft', 'review'].includes(candidate.status), 'intake is private-to-editorial; publication is not supported');
  check(isDate(candidate.observedOn), 'observation date is required');
  for (const key of ['title', 'searchIntent', 'limits', 'rights']) check(isText(candidate[key]), `missing ${key}`);
  if (candidate.status !== 'researched') check(isText(candidate.draft), 'draft text is required');
  check(Array.isArray(candidate.sources) && candidate.sources.length >= 2, 'provide at least two sources');
  const urls = new Set();
  const publishers = new Set();
  for (const source of candidate.sources) {
    const url = new URL(source.url);
    check(url.protocol === 'https:' && !url.username && !url.password, 'provide an HTTPS public evidence link');
    check(isText(source.publisher) && isText(source.fact), 'source attribution and observed fact are required');
    check(isDate(source.publishedOn) && source.publishedOn <= candidate.observedOn, 'source date must be valid and no later than observation');
    urls.add(url.origin + url.pathname + url.search);
    publishers.add(source.publisher.trim());
  }
  check(urls.size >= 2 && publishers.size >= 2, 'provide two distinct sources and publishers');
}
console.log(`Validated ${files.length} editorial candidate(s); no publication performed.`);
