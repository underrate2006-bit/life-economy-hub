import jesusBirthdayCafe from './discover/jesus-birthday-cafe-2026.json';
import emart24RoseMara from './discover/emart24-rose-marashangguo.json';
import sungsimdangWaiting from './discover/sungsimdang-strawberry-siru-waiting.json';
import seodoHo from './discover/seodo-ho-seoul-box.json';
import wowShopPan from './discover/wow-shop-happycall-pan.json';
import telemedicine from './discover/telemedicine-2026-rules.json';
import cpiRevision from './discover/cpi-2025-revision.json';
import amiHannam from './discover/ami-hannam-hot-chocolate.json';
import undirtyDrytic from './discover/undirty-drytic-dada-pink.json';
import lightDownInner from './discover/light-down-inner.json';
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
 caption:string; accent?:string; highlights?:string[]; nextPick?:{slug:string;reason:string}; keywords?:string[]; topics?:string[]; faqPlacement?:'top'; faqOpenCount?:number; noindex?:boolean; credits?:Link[]; video?:string; videoUrl?:string; videoFeature?:boolean; introVideoLink?:boolean; videoLabel?:string;
 evidence:string; facts:{label:string;value:string}[]; sections:Section[]; sources:Link[];
 close:string; prices?:{seller:string; product:string; price:string; unit:string; status:string; href:string}[];
};
export const stories:Story[] = [jesusBirthdayCafe,emart24RoseMara,sungsimdangWaiting,seodoHo,wowShopPan,telemedicine,cpiRevision,amiHannam,undirtyDrytic,lightDownInner,toast,campus,kancho,cake,extra,lantern,usbCable,laundryPod,powerbank,hojicha,humidifier,selfGift,vacuum,towel,tiramisu,legwarmer,daiso,fashion,city,gwamegi,skirt,modu];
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

// 홈 검색 트렌드: 출처별 원래 측정값만 사용. 탭별 확인/성공 시각은 독립적으로 관리.
export const consumerTrendMeta = {
 checkedAt:'2026.12.22 07:53 KST',
 lastSuccess:'2026.12.22 07:53 KST',
 status:'갱신 완료',
};
export const editorialSignals = [
 {label:"경량패딩",source:"네이버 쇼핑인사이트 · 패션의류 · 11.21~12.21 · 12.22 확인",metric:"검색어 1위",href:"https://datalab.naver.com/",sourceHref:"https://datalab.naver.com/shoppingInsight/sCategory.naver",sourceLabel:"네이버 데이터랩 공식 · 패션의류 11.21~12.21 인기검색어",signalHref:"https://ranktube.co.kr/video/MPIXkb0m1ds",signalLabel:"랭크튜브 · 12.21 누적 숏폼 조회 34,525회(12.22 확인)"},
 {label:"퍼자켓",source:"네이버 쇼핑인사이트 · 패션의류 · 11.21~12.21 · 12.22 확인",metric:"검색어 3위",href:"https://datalab.naver.com/shoppingInsight/sCategory.naver",sourceHref:"https://datalab.naver.com/shoppingInsight/sCategory.naver",sourceLabel:"네이버 데이터랩 공식 · 패션의류 11.21~12.21 인기검색어",signalHref:"https://partnerlounge.kakaostyle.com/advertisement/creative-guide/ad-keyword-26dec3",signalLabel:"카카오스타일 · 12.17 지그재그 밍크퍼자켓 검색 증가(12.22 확인)"},
 {label:"핸드크림",source:"네이버 쇼핑인사이트 · 화장품/미용 · 11.21~12.21 · 12.22 확인",metric:"검색어 2위",href:"https://datalab.naver.com/shoppingInsight/sCategory.naver",sourceHref:"https://datalab.naver.com/shoppingInsight/sCategory.naver",sourceLabel:"네이버 데이터랩 공식 · 화장품/미용 11.21~12.21 인기검색어",signalHref:"https://allsnsrank.com/youtube/video/hL8rH60V5Lo",signalLabel:"올SNS랭크 · 12.18 게시 협업 숏폼 1,097회(12.22 확인)"},
 {label:"과메기",source:"네이버 쇼핑인사이트 · 식품 · 11.21~12.21 · 12.22 확인",metric:"검색어 1위",href:gwamegi.href,sourceHref:"https://datalab.naver.com/shoppingInsight/sCategory.naver",sourceLabel:"네이버 데이터랩 공식 · 식품 11.21~12.21 인기검색어",signalHref:"https://allsnsrank.com/youtube/video/2mmQgK4UFwI",signalLabel:"올SNS랭크 · 12.20 협찬 숏폼 누적 13,084회(12.22 확인)"},
];
export const googleTrendMeta = {
 checkedAt:'2026.12.22 07:50 KST',
 lastSuccess:'2026.12.22 07:50 KST',
 status:'갱신 완료',
 period:'대한민국 · 최근 24시간',
 order:'관련성 순서',
 sourceHref:'https://trends.google.com/trending?geo=KR&hl=ko',
};
export const googleSnapshot = [
  {
    "label": "민생지원금",
    "metric": "10만+회"
  },
  {
    "label": "장동주",
    "metric": "2만+회"
  },
  {
    "label": "허경환",
    "metric": "2만+회"
  },
  {
    "label": "손주",
    "metric": "2만+회"
  },
  {
    "label": "김소유",
    "metric": "2만+회"
  }
];

export const topics = [
 {id:'viral-video',label:'화제의 영상'},
 {id:'smart-shopping',label:'구매 전 확인'},
 {id:'living-system',label:'생활 제도'},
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

