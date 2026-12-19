import fs from 'node:fs';
import path from 'node:path';

const read = file => fs.readFileSync(file, 'utf8');
const walk = dir => fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]);
const fail = message => { throw Error('RULE-01 v2: ' + message); };
const count = title => [...title.normalize('NFC')].length;
const articles = new Map(), titles = new Map();
const check = (title, location) => {
  if (typeof title !== 'string' || !title || title.trim() !== title || /[\r\n\t]/.test(title)) fail(location + ': title must be one line.');
  const length = count(title);
  if (length < 25 || length > 34) fail(location + ': ' + length + ' characters, expected 25–34: ' + title);
  if (length > 32) console.warn('RULE-01 v2: ' + location + ': ' + length + ' characters; aim for 25–32.');
  if (/[?？]\s*$|(?:고르는\s*법|알아보기|이유|총정리|정리)[.!。]?\s*$/.test(title)) fail(location + ': question or filler ending: ' + title);
};
const register = (href,title,noindex=false) => {
  check(title,href);
  if (articles.has(href)) fail('duplicate article route ' + href);
  if (titles.has(title)) fail('duplicate headline: ' + title);
  titles.set(title,href); articles.set(href,{title,noindex});
};
for (const file of walk('src/data/discover').filter(f=>f.endsWith('.json'))) {
  const story = JSON.parse(read(file));
  register(story.href,story.title,Boolean(story.noindex));
  if (story.short !== story.title) fail(file + ': short must equal title');
}
const lists = new Map();
for (const m of read('src/data/posts.ts').matchAll(/href\s*:\s*"([^"]+)"\s*,\s*cat\s*:\s*"[^"]+"\s*,\s*title\s*:\s*"([^"]+)"/g)) lists.set(m[1],m[2]);
for (const file of walk('src/pages/posts').filter(f=>f.endsWith('.astro'))) {
  const content = read(file);
  const title = content.match(/<(?:Discover)?Layout\b[^>]*\btitle="([^"]+)"/)?.[1];
  const href = '/posts/' + path.relative('src/pages/posts',file).replace(/\.astro$/,'/');
  register(href,title);
  if (lists.get(href) !== title) fail(href + ': article and posts.ts title differ');
  lists.delete(href);
}
if (lists.size) fail('unmatched posts.ts entries: ' + [...lists.keys()].join(', '));
const lengths = [...titles.keys()].map(count);
console.log('RULE-01 v2 source checks passed:',articles.size,'article titles; range',Math.min(...lengths)+'–'+Math.max(...lengths));
if (process.argv.includes('--rendered')) {
  const decode = value => value.replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi, token => {
    const k=token.slice(1,-1);
    return k[0]==='#' ? String.fromCodePoint(k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1))) : {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[k.toLowerCase()];
  });
  const strip = html => decode(html.replace(/<[^>]*>/g,'')).trim();
  const equal = (actual,expected,location) => { if (actual!==expected) fail(location + ': ' + JSON.stringify(actual) + ' != ' + JSON.stringify(expected)); };
  const rendered = new Set();
  for (const file of walk('dist').filter(f=>f.endsWith('.html'))) {
    const html = read(file);
    const route = '/' + path.relative('dist',file).replace(/index\.html$/,'');
    const article = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).flatMap(x=>Array.isArray(x)?x:[x]).find(x=>x['@type']==='Article');
    const expected = articles.get(route);
    if (!article && !expected) continue;
    if (!article || !expected) fail('unexpected or missing article metadata: '+route);
    const title=expected.title;
    equal(strip(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]??''),title,route+' HTML title');
    const h1s=[...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    if(h1s.length!==1) fail(route+' must have one article H1');
    equal(strip(h1s[0][1]),title,route+' H1');
    equal(decode(html.match(/<meta\b[^>]*property="og:title"[^>]*content="([^"]*)"/)?.[1]??''),title,route+' OG title');
    equal(article.headline,title,route+' Article headline');
    if (expected.noindex !== /<meta\b[^>]*name="robots"[^>]*content="[^"]*\bnoindex\b/.test(html)) fail(route+' noindex differs from article data');
    rendered.add(route);
  }
  for(const href of articles.keys()) if(!rendered.has(href)) fail('article missing from build: '+href);
  const rss=read('dist/rss.xml'), items=[...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  const seen = new Set();
  for(const item of items){
    const route=new URL(decode(item[1].match(/<link>([^<]+)<\/link>/)[1])).pathname;
    const expected=articles.get(route);
    if(!expected || expected.noindex || seen.has(route)) fail('unexpected RSS entry '+route);
    equal(strip(item[1].match(/<title>([\s\S]*?)<\/title>/)[1]),expected.title,route+' RSS title');seen.add(route);
  }
  for(const [href,a] of articles) if(!a.noindex && !seen.has(href)) fail('public article missing from RSS: '+href);
  console.log('RULE-01 v2 rendered checks passed:',rendered.size,'article pages;',seen.size,'public RSS articles.');
}
