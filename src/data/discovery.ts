import oneulSugeoPriceArea from './discover/oneul-sugeo-price-area-2026.json';
import bosingakNewYearBell from './discover/bosingak-new-year-bell-2026.json';
import lottoOnlinePayout from './discover/lotto-online-payout-2027.json';
import emart33rdSale from './discover/emart-33rd-sale-2026.json';
import daisoSheepSeries from './discover/daiso-2027-sheep-series.json';
import tradersChristmasCake from './discover/traders-christmas-cake-2026.json';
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
 notice?:string; decisionTool?:'usb-c'|'laundry-cost'; evergreen?:boolean; slug:string; href:string; field:string; category:string; kicker:string; title:string;
 short:string; summary:string; metaDescription:string; date:string; read:string; image:string; alt:string;
 caption:string; accent?:string; highlights?:string[]; nextPick?:{slug:string;reason:string}; keywords?:string[]; topics?:string[]; faqPlacement?:'top'; faqOpenCount?:number; noindex?:boolean; credits?:Link[]; video?:string; videoUrl?:string; videoFeature?:boolean; introVideoLink?:boolean; videoLabel?:string;
 evidence:string; facts:{label:string;value:string}[]; sections:Section[]; sources:Link[];
 close:string; prices?:{seller:string; product:string; price:string; unit:string; status:string; href:string}[];
};
export const stories:Story[] = [oneulSugeoPriceArea,bosingakNewYearBell,lottoOnlinePayout,emart33rdSale,daisoSheepSeries,tradersChristmasCake,jesusBirthdayCafe,emart24RoseMara,sungsimdangWaiting,seodoHo,wowShopPan,telemedicine,cpiRevision,amiHannam,undirtyDrytic,lightDownInner,toast,campus,kancho,cake,extra,lantern,usbCable,laundryPod,powerbank,hojicha,humidifier,selfGift,vacuum,towel,tiramisu,legwarmer,daiso,fashion,city,gwamegi,skirt,modu];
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
  "checkedAt": "2026.12.24 07:55 KST",
  "lastSuccess": "2026.12.24 07:55 KST",
  "status": "갱신 완료"
};
export const editorialSignals = [
  {
    "label": "딸기",
    "source": "네이버 쇼핑인사이트 · 식품 · 11.23~12.23 · 12.24 확인",
    "metric": "검색어 13위",
    "href": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceHref": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceLabel": "네이버 데이터랩 공식 · 식품 11.23~12.23 인기검색어",
    "signalHref": "https://www.shinsegaefood.com/company/pr/news_detail.sf?newsId=1516",
    "signalLabel": "신세계푸드 12.21 발표 · 트레이더스 크리스마스 케이크 전체 3주 판매 6만 개 돌파, 딸기 케이크 관련 소비 신호(12.24 확인)"
  },
  {
    "label": "어그부츠",
    "source": "네이버 쇼핑인사이트 · 패션잡화 · 11.23~12.23 · 12.24 확인",
    "metric": "검색어 5위",
    "href": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceHref": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceLabel": "네이버 데이터랩 공식 · 패션잡화 11.23~12.23 인기검색어",
    "signalHref": "https://partnerlounge.kakaostyle.com/advertisement/creative-guide/ad-keyword-26dec3",
    "signalLabel": "카카오스타일 12.17 · 지그재그 12월 셋째 주 방한 슈즈 검색 상위권 및 어그부츠 신규 진입(12.24 확인)"
  },
  {
    "label": "장갑",
    "source": "무신사 · 패션잡화 · 12.18~20 vs 12.14~17 일평균 · 12.23 확인",
    "metric": "판매량 +27%",
    "href": "https://corp.musinsa.com/newsroom/press/detail/1803",
    "sourceHref": "https://corp.musinsa.com/newsroom/press/detail/1803",
    "sourceLabel": "무신사 공식 12.21 · 12.18~20 일평균 판매량/12.14~17 일평균 대비 27% 증가",
    "signalHref": "https://partnerlounge.kakaostyle.com/advertisement/creative-guide/ad-keyword-26dec3",
    "signalLabel": "카카오스타일 12.17 · 지그재그 12월 셋째 주 방한 소품 검색 상위권(12.23 확인)"
  },
  {
    "label": "머플러",
    "source": "무신사 · 패션잡화 · 12.18~20 vs 12.14~17 일평균 · 12.23 확인",
    "metric": "판매량 +16%",
    "href": "https://corp.musinsa.com/newsroom/press/detail/1803",
    "sourceHref": "https://corp.musinsa.com/newsroom/press/detail/1803",
    "sourceLabel": "무신사 공식 12.21 · 목도리 포함 12.18~20 일평균 판매량/12.14~17 일평균 대비 16% 증가",
    "signalHref": "https://partnerlounge.kakaostyle.com/advertisement/creative-guide/ad-keyword-26dec3",
    "signalLabel": "카카오스타일 12.17 · 지그재그 12월 셋째 주 목도리 검색 상위권(12.23 확인)"
  }
];
export const googleTrendMeta = {
  "checkedAt": "2026.12.24 07:53 KST",
  "lastSuccess": "2026.12.24 07:53 KST",
  "status": "갱신 완료",
  "period": "대한민국 · 최근 24시간",
  "order": "관련성 순서",
  "sourceHref": "https://trends.google.com/trending?geo=KR&hl=ko"
};
export const googleSnapshot = [
  {
    "label": "거창군",
    "metric": "2만+회"
  },
  {
    "label": "히 샬리 송",
    "metric": "2만+회"
  },
  {
    "label": "이부진",
    "metric": "1만+회"
  },
  {
    "label": "통장",
    "metric": "1만+회"
  },
  {
    "label": "김주원",
    "metric": "1만+회"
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

