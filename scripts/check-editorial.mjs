import fs from 'node:fs';
import path from 'node:path';
const failures=[];
const ledger=JSON.parse(fs.readFileSync('docs/editorial-cycle.json','utf8'));
const files=['src/data/discover','src/pages/posts'].flatMap(dir=>fs.readdirSync(dir).filter(x=>/\.(json|astro)$/.test(x)).map(x=>path.join(dir,x)));
const keys=['concept','trendAndSources','draft','factTonePolicyReview','seo','mobileVisualReview','publishPlan'];
for(const file of files){
 if(!ledger.baselineExistingArticles.includes(file)){
  const review=ledger.reviews[file];
  for(const key of keys)if(typeof review?.[key]!=='string'||review[key].trim().length<20)failures.push(file+': 작업 단계 기록 누락/부족 '+key);
 }
 if(!file.endsWith('.json'))continue;
 const d=JSON.parse(fs.readFileSync(file,'utf8'));
 const parts=[['도입',[d.summary]],['숫자 카드',(d.facts||[]).map(f=>f.label+' '+f.value)],...d.sections.map((s,i)=>['본문 '+(i+1),[...s.paragraphs,...(s.checklist||[]),...(s.faq||[]).map(x=>x.a??x.answer??''),...(s.table?.rows||[]).flat()]]),['결론',[d.close]]];
 const ban=/(?:제품마다 다르(?:다|고|죠|거든요|게|네요|어요)|제품마다 달라요|기기에 따라 달라요|비싼 게 항상 좋은 건 아니|(?:계산|가격)\s*예시(?:예요|입니다)|직접\s*(?:사용|시험|실측|시식|착용).*?(?:후기가 아니|결과가 아니|않았어요)|실제\s*(?:판매가|구매가)가?\s*아니)/;
 const toneParts=[d.summary,d.evidence,d.close,...d.sections.flatMap(s=>[...s.paragraphs,...(s.faq||[]).map(x=>x.a??x.answer??'')])].filter(x=>typeof x==='string');
 const obviousTone=/(?:습니다|입니다|합니다|됩니다)(?=[.!?。]|$)|(?:중요해요|필요해요|필요가 있어요|할 수 있어요|할 수 있습니다)(?=[.!?。]|$)/;
 for (const item of toneParts) if(obviousTone.test(item)) failures.push(file+': RULE-07 문체 재교정 '+item);
 const sentences=new Map(),prices=new Map();
 for(const [label,items] of parts){
  for(const item of items.filter(x=>typeof x==='string'&&x.length)){
   if(ban.test(item))failures.push(file+': '+label+' 금지 표현 '+item);
   for(const sentence of item.split(/(?<=[.!?。])\s+/)){
    const clean=sentence.replace(/[\s.!?。“”"'·]/g,'');
    if(clean.length<25)continue;
    if(sentences.has(clean))failures.push(file+': 문장 반복 '+sentences.get(clean)+' / '+label+' '+sentence);
    else sentences.set(clean,label);
   }
   const numbers=new Set([...item.matchAll(/(?<!\d)(?:\d{1,3}(?:,\d{3})+|\d{2,})(?:\s*만\s*원|\s*원)/g)].map(x=>x[0].replace(/[\s,]/g,'')));
   for(const number of numbers){
    if(prices.has(number)&&prices.get(number)!==label)failures.push(file+': 금액 반복 '+number+' '+prices.get(number)+' / '+label);
    else prices.set(number,label);
   }
  }
 }
}
if(failures.length){console.error(failures.join('\n'));process.exit(1)}
console.log('본문 자동 검사 통과: '+files.filter(f=>f.endsWith('.json')).length+'편 / 신규 글 사이클 기록 검사. 자연스러운 한국어와 시각 검수는 별도 필수.');
