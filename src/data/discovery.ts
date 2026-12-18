import skirt from './discover/skirt.json';
import lantern from './discover/lantern.json';
import kancho from './discover/kancho.json';
import cake from './discover/cake.json';
import city from './discover/city.json';
import extra from './discover/extra.json';
import fashion from './discover/fashion.json';

import culinary from './discover/culinary.json';
import inpeace from './discover/inpeace.json';
import ube from './discover/ube.json';
import meringue from './discover/meringue.json';

type Link = { label:string; href:string };
type Section = { image?:{src:string;alt:string;caption:string;credits?:Link[]}; heading:string; paragraphs:string[]; links?:Link[]; table?: { headers:string[]; rows:string[][] } };
export type Story = {
 slug:string; href:string; field:string; category:string; kicker:string; title:string;
 short:string; summary:string; date:string; read:string; image:string; alt:string;
 caption:string; noindex?:boolean; credits?:Link[]; video?:string; videoUrl?:string;
 evidence:string; facts:{label:string;value:string}[]; sections:Section[]; sources:Link[];
 close:string; prices?:{seller:string; product:string; price:string; unit:string; status:string; href:string}[];
};
export const stories:Story[] = [fashion,lantern,skirt,cake,extra,kancho,city];
export const allStories:Story[] = [...stories,culinary,inpeace,ube,meringue];
export const getStory = (slug:string) => allStories.find(s=>s.slug===slug)!;
export const fields = [...new Map(stories.map(s=>[s.field,s.category])).entries()].map(([id,label])=>({id,label}));
export const trendReport = {
 date:'2026-12-15',
 source:'https://partnerlounge.kakaostyle.com/top-searched/weeklytrend-2026-december3',
 rows:[
  {label:'기모 치마바지',value:315},
  {label:'연말룩',value:311},
  {label:'레드 상의',value:140},
  {label:'크리스마스 반팔',value:98},
 ],
};
