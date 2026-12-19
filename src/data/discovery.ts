import usbCable from './discover/usb-c-cable.json';
import laundryPod from './discover/laundry-pod-cost.json';
import powerbank from './discover/powerbank.json';
import hojicha from './discover/hojicha.json';
import humidifier from './discover/humidifier.json';
import selfGift from './discover/self-gift.json';
import campus from './discover/campus.json';
import toast from './discover/toast.json';
import vacuum from './discover/vacuum.json';
import towel from './discover/towel.json';
import tiramisu from './discover/tiramisu.json';
import legwarmer from './discover/legwarmer.json';
import daiso from './discover/daiso.json';
import modu from './discover/modu.json';
import gwamegi from './discover/gwamegi.json';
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
type Section = { faq?:{question:string;answer:string}[]; checklist?:string[]; image?:{src:string;alt:string;caption:string;credits?:Link[]}; heading:string; paragraphs:string[]; links?:Link[]; table?: { headers:string[]; rows:string[][] } };
export type Story = {
 decisionTool?:'usb-c'|'laundry-cost'; evergreen?:boolean; slug:string; href:string; field:string; category:string; kicker:string; title:string;
 short:string; summary:string; metaDescription:string; date:string; read:string; image:string; alt:string;
 caption:string; accent?:string; highlights?:string[]; nextPick?:{slug:string;reason:string}; keywords?:string[]; topics?:string[]; noindex?:boolean; credits?:Link[]; video?:string; videoUrl?:string; videoFeature?:boolean; introVideoLink?:boolean; videoLabel?:string;
 evidence:string; facts:{label:string;value:string}[]; sections:Section[]; sources:Link[];
 close:string; prices?:{seller:string; product:string; price:string; unit:string; status:string; href:string}[];
};
export const stories:Story[] = [toast,campus,kancho,cake,extra,lantern,usbCable,laundryPod,powerbank,hojicha,humidifier,selfGift,vacuum,towel,tiramisu,legwarmer,daiso,fashion,city,gwamegi,skirt,modu];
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

export const editorialSignals = [
 {label:'과메기',source:'네이버 쇼핑 · 식품',metric:'1위',href:gwamegi.href},
 {label:'AI 안경',source:'네이버 쇼핑 · 디지털/가전',metric:'3위',href:extra.href},
 {label:'모두의 AI',source:'Google Trends · 최근 7일',metric:'5만+ 검색',href:modu.href},
 {label:'파우치',source:'다이소몰 · 2026 결산 검색',metric:'1위',href:daiso.href},
 {label:'바다포도 스킨팩',source:'다이소몰 · 2026 결산 뷰티 판매',metric:'1위',href:daiso.href},
];
export const googleSnapshot = [
 {label:'분리 수거',metric:'1만+'},
 {label:'이준호',metric:'1만+'},
 {label:'이준영',metric:'1만+'},
 {label:'청남대',metric:'5천+'},
 {label:'노소영',metric:'1만+'},
];

export const topics = [
 {id:'viral-video',label:'화제의 영상'},
 {id:'smart-shopping',label:'구매 전 확인'},
 {id:'charging',label:'충전 기기와 케이블'},
 {id:'laundry',label:'세탁과 건조'},
 {id:'winter-food',label:'겨울 먹거리'},
 {id:'year-end',label:'연말 트렌드'},
 {id:'seoul-winter',label:'서울 겨울 나들이'},
 {id:'daily-ai',label:'AI 일상 활용'},
 {id:'winter-style',label:'겨울 패션'},
];

// Only articles with specific, documented short/video references occupy the primary discovery feed.
export const videoDiscoveries:Story[] = [toast,campus,kancho,cake,extra,lantern];
export const searchDiscoveries:Story[] = stories.filter(s=>!videoDiscoveries.includes(s));

