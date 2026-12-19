import fs from 'node:fs';
import path from 'node:path';
import { assertFaqItems, faqHeading, rawQa } from '../src/lib/faq.mjs';

const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(file) : [file];
});
const fail = message => { throw new Error('RULE-03: ' + message); };
const text = file => fs.readFileSync(file, 'utf8');
const strip = html => html.replace(/<[^>]*>/g, '').trim();
const faqPages = new Map();
let sourcePairs = 0;

for (const file of walk('src/data/discover').filter(x => x.endsWith('.json'))) {
  const article = JSON.parse(text(file));
  let count = 0;
  for (const section of article.sections ?? []) {
    const location = file + ' / ' + section.heading;
    if ((section.paragraphs ?? []).some(p => rawQa.test(p))) {
      fail(location + ' contains a raw Q./A. paragraph. Use structured faq pairs.');
    }
    if (faqHeading.test(section.heading ?? '') && !section.faq) {
      fail(location + ' needs structured faq pairs.');
    }
    if (section.faq !== undefined) {
      assertFaqItems(section.faq, location);
      if ((section.paragraphs ?? []).length || section.table || section.checklist || section.image || section.links?.length) {
        fail(location + ' mixes FAQ with a normal content section. Keep it separate.');
      }
      count += section.faq.length;
    }
  }
  if (count) {
    faqPages.set(article.href, count);
    sourcePairs += count;
  }
}

for (const file of walk('src/pages').filter(x => /\.(astro|mdx?|html)$/.test(x))) {
  const content = text(file);
  for (const heading of content.matchAll(/<h[2-6]\b[^>]*>([\s\S]*?)<\/h[2-6]>/gi)) {
    if (faqHeading.test(strip(heading[1]))) fail(file + ' uses a handwritten FAQ heading. Use Faq.astro.');
  }
  if (/(?:^|\n)\s*#{2,6}\s+[^\n]*(?:FAQ|자주\s*묻는\s*질문|Q\s*&\s*A)/i.test(content)) {
    fail(file + ' uses a handwritten Markdown FAQ. Use Faq.astro.');
  }
  if (/<p\b[^>]*>\s*(?:<[^>]+>\s*)*[QA]\s*[.：:]/i.test(content) ||
      /(?:^|\n)\s*[QA]\s*[.：:]/i.test(content)) fail(file + ' contains an unstructured Q./A. paragraph.');
  if (/<Faq\b/.test(content)) {
    if (!/import\s+Faq\s+from\s+["'][^"']*\/components\/Faq\.astro["']/.test(content)) {
      fail(file + ' must import the common Faq.astro component.');
    }
    if (file.startsWith('src/pages/posts/') && file.endsWith('.astro')) {
      faqPages.set('/posts/' + path.basename(file, '.astro') + '/', 0);
    }
  }
}
console.log('RULE-03 source checks passed: ' + faqPages.size + ' FAQ article routes.');

if (process.argv.includes('--rendered')) {
  const observed = new Map();
  let pairCount = 0;
  for (const file of walk('dist').filter(x => x.endsWith('.html'))) {
    const html = text(file);
    const route = '/' + path.relative('dist', file).replace(/index\.html$/, '');
    const sectionPattern = /<section\b[^>]*class="[^"]*\bpicklog-faq\b[^"]*"[^>]*>([\s\S]*?)<\/section>/gi;
    const sections = [...html.matchAll(sectionPattern)];
    let count = 0;
    for (const section of sections) {
      const content = section[1];
      const questions = [...content.matchAll(/<dt\b[^>]*class="[^"]*\bpicklog-faq-question\b[^"]*"[^>]*>([\s\S]*?)<\/dt>/gi)];
      const answers = [...content.matchAll(/<dd\b[^>]*class="[^"]*\bpicklog-faq-answer\b[^"]*"[^>]*>([\s\S]*?)<\/dd>/gi)];
      if (!questions.length || questions.length !== answers.length || /<details\b/i.test(content)) {
        fail(file + ' has missing/hidden FAQ pairs.');
      }
      const pairs = questions.map((question, i) => {
        const match = question[1].match(/<strong\b[^>]*>([\s\S]*?)<\/strong>/i);
        const answer = answers[i][1].match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
        if (!match || !answer || question.index > answers[i].index || (i + 1 < questions.length && answers[i].index > questions[i + 1].index)) {
          fail(file + ' FAQ must render Q bold and A as its own following block.');
        }
        return { question: strip(match[1]), answer: strip(answer[1]) };
      });
      assertFaqItems(pairs, file);
      count += pairs.length;
    }
    const outside = html.replace(sectionPattern, '');
    for (const heading of outside.matchAll(/<h[2-6]\b[^>]*>([\s\S]*?)<\/h[2-6]>/gi)) {
      if (faqHeading.test(strip(heading[1]))) fail(file + ' contains noncomponent FAQ heading.');
    }
    if (/<p\b[^>]*>\s*(?:<[^>]+>\s*)*[QA]\s*[.：:]/i.test(outside)) {
      fail(file + ' contains raw Q./A. paragraph outside shared component.');
    }
    if (count) { observed.set(route, count); pairCount += count; }
  }
  for (const [route, expected] of faqPages) {
    const found = observed.get(route);
    if (!found || (expected && found !== expected)) fail(route + ' did not render its structured FAQ pairs.');
  }
  console.log('RULE-03 rendered checks passed: ' + observed.size + ' FAQ articles / ' + pairCount + ' pairs.');
}
