import minimumWage2027NetPay from './discover/minimum-wage-2027-net-pay.json';
import employmentInsuranceIncomeBase2027 from './discover/employment-insurance-income-base-2027.json';
import seollal2027KtxBooking from './discover/seollal-2027-ktx-booking.json';
import dunePartThreeBehind2026 from './discover/dune-part-three-behind-2026.json';
import avengersDoomsdayBehind2026 from './discover/avengers-doomsday-behind-2026.json';
import harryPotterSeriesBehind2027 from './discover/harry-potter-series-behind-2027.json';
import naverDunamuMergerBlocked2026 from './discover/naver-dunamu-merger-blocked-2026.json';
import paperCartonRecycling2027 from './discover/paper-carton-recycling-2027.json';
import esDevlinComeHomeAgain from './discover/es-devlin-come-home-again-2027.json';
import samiJaHealthInsurance from './discover/sami-ja-health-insurance-120.json';
import customsBrokerExamRefund2027 from './discover/customs-broker-exam-refund-2027.json';
import ktxMissedRefund10min from './discover/ktx-missed-refund-10min.json';
import mobileDriverLicensePhoneChange from './discover/mobile-driver-license-phone-change-2026.json';
import climateCardIncheonAirport from './discover/climate-card-incheon-airport-2026.json';
import oneulSugeoPriceArea from './discover/oneul-sugeo-price-area-2026.json';
import bosingakNewYearBell from './discover/bosingak-new-year-bell-2026.json';
import lottoOnlinePayout from './discover/lotto-online-payout-2027.json';
import sungsimdangWaiting from './discover/sungsimdang-strawberry-siru-waiting.json';
import seodoHo from './discover/seodo-ho-seoul-box.json';
import telemedicine from './discover/telemedicine-2026-rules.json';
import cpiRevision from './discover/cpi-2025-revision.json';
import undirtyDrytic from './discover/undirty-drytic-dada-pink.json';
import lightDownInner from './discover/light-down-inner.json';
import usbCable from './discover/usb-c-cable.json';
import laundryPod from './discover/laundry-pod-cost.json';
import powerbank from './discover/powerbank.json';
import hojicha from './discover/hojicha.json';
import humidifier from './discover/humidifier.json';
import campus from './discover/campus.json';
import vacuum from './discover/vacuum.json';
import towel from './discover/towel.json';
import legwarmer from './discover/legwarmer.json';
import modu from './discover/modu.json';
import gwamegi from './discover/gwamegi.json';
import skirt from './discover/skirt.json';
import lantern from './discover/lantern.json';
import cake from './discover/cake.json';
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
export const stories:Story[] = [dunePartThreeBehind2026,avengersDoomsdayBehind2026,harryPotterSeriesBehind2027,minimumWage2027NetPay,employmentInsuranceIncomeBase2027,seollal2027KtxBooking,naverDunamuMergerBlocked2026,paperCartonRecycling2027,esDevlinComeHomeAgain,samiJaHealthInsurance,customsBrokerExamRefund2027,ktxMissedRefund10min,mobileDriverLicensePhoneChange,climateCardIncheonAirport,oneulSugeoPriceArea,bosingakNewYearBell,lottoOnlinePayout,sungsimdangWaiting,seodoHo,telemedicine,cpiRevision,undirtyDrytic,lightDownInner,campus,cake,extra,lantern,usbCable,laundryPod,powerbank,hojicha,humidifier,vacuum,towel,legwarmer,fashion,gwamegi,skirt,modu];
export const allStories:Story[] = [...stories,culinary,inpeace,ube,meringue];
export const getStory = (slug:string) => allStories.find(s=>s.slug===slug)!;
export const fields = [...new Map(stories.filter(s=>!s.noindex).map(s=>[s.field,s.category])).entries()].map(([id,label])=>({id,label}));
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
type EditorialSignal = {
  label:string; source:string; metric:string; leadMetric?:string; href:string;
  sourceHref:string; sourceLabel:string; signalHref?:string; signalLabel?:string;
};
export const consumerTrendMeta = {
  "checkedAt": "2026.12.31 07:52 KST",
  "lastSuccess": "2026.12.31 07:52 KST",
  "status": "갱신 완료"
};
// 네이버 데이터랩 쇼핑인사이트 공식 화면(분야 통계)에서 서로 다른 5개 분야의 인기검색어 1위.
// 집계 기간은 2026.11.30~2026.12.30(일간·전체·PC+모바일), 확인 시각은 consumerTrendMeta.checkedAt 기준(2026.12.31 07:52 KST).
export const editorialSignals:EditorialSignal[] = [
  {
    "label": "과메기",
    "source": "네이버 쇼핑인사이트 · 식품 · 11.30~12.30 · 12.31 확인",
    "metric": "인기검색어 1위",
    "leadMetric": "네이버 식품 인기검색어 1위",
    "href": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceHref": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceLabel": "네이버 데이터랩 공식 · 식품 11.30~12.30 인기검색어 1위",
    "signalHref": "https://ranktube.co.kr/video/LX5FHAAHnms",
    "signalLabel": "삼대장 12.19 과메기 먹방 · 유튜브 공개 조회수 214,746회 (12.30 기준 · RankTube)"
  },
  {
    "label": "텀블러",
    "source": "네이버 쇼핑인사이트 · 생활/건강 · 11.30~12.30 · 12.31 확인",
    "metric": "인기검색어 1위",
    "leadMetric": "네이버 생활/건강 인기검색어 1위",
    "href": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceHref": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceLabel": "네이버 데이터랩 공식 · 생활/건강 11.30~12.30 인기검색어 1위"
  },
  {
    "label": "ahc아이크림",
    "source": "네이버 쇼핑인사이트 · 화장품/미용 · 11.30~12.30 · 12.31 확인",
    "metric": "인기검색어 1위",
    "leadMetric": "네이버 화장품/미용 인기검색어 1위",
    "href": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceHref": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceLabel": "네이버 데이터랩 공식 · 화장품/미용 11.30~12.30 인기검색어 1위"
  },
  {
    "label": "나이키운동화",
    "source": "네이버 쇼핑인사이트 · 패션잡화 · 11.30~12.30 · 12.31 확인",
    "metric": "인기검색어 1위",
    "leadMetric": "네이버 패션잡화 인기검색어 1위",
    "href": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceHref": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceLabel": "네이버 데이터랩 공식 · 패션잡화 11.30~12.30 인기검색어 1위"
  },
  {
    "label": "노스페이스패딩",
    "source": "네이버 쇼핑인사이트 · 스포츠/레저 · 11.30~12.30 · 12.31 확인",
    "metric": "인기검색어 1위",
    "leadMetric": "네이버 스포츠/레저 인기검색어 1위",
    "href": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceHref": "https://datalab.naver.com/shoppingInsight/sCategory.naver",
    "sourceLabel": "네이버 데이터랩 공식 · 스포츠/레저 11.30~12.30 인기검색어 1위"
  }
];
export const googleTrendMeta = {
  "checkedAt": "2026.12.31 07:51 KST",
  "lastSuccess": "2026.12.31 07:51 KST",
  "status": "갱신 완료",
  "period": "대한민국 · 최근 24시간",
  "order": "관련성 순서",
  "sourceHref": "https://trends.google.com/trending?geo=KR&hl=ko"
};
export const googleSnapshot = [
  {
    "label": "새해 전야",
    "metric": "2만+회"
  },
  {
    "label": "테슬라",
    "metric": "2만+회"
  },
  {
    "label": "김태희",
    "metric": "1만+회"
  },
  {
    "label": "뉴스",
    "metric": "5만+회"
  },
  {
    "label": "서인영",
    "metric": "5만+회"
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

// 홈 첫 화면 리드 1번: 연말·행사 짧은 글이 아니라 최신 제도 핵심 글(2027 최저임금 실수령액)을 고정으로 노출한다. 과메기 검색 신호가 리드를 덮어쓰지 않게 index.astro에서 leadStory를 맨 앞에 둔다.
export const leadStory:Story = minimumWage2027NetPay;
// 리드 바로 아래 4칸: 생활·돈·제도·소비 판단표(C그룹) 핵심 4편만 노출한다.
export const videoDiscoveries:Story[] = [lottoOnlinePayout,cpiRevision,humidifier,laundryPod];
// '살까 말까, 구매 전에' 그리드: 상시 구매 가이드(C그룹) 6편.
export const evergreenDiscoveries:Story[] = [vacuum,usbCable,powerbank,towel,lightDownInner,hojicha];
// '지금 궁금한 트렌드' 그리드: 남은 C그룹 3편을 앞에, B그룹(문화·패션·먹거리)은 뒤에 둔다. 위 목록에 없는 새 글은 뒤에 자동으로 붙는다.
const recentHomeOrder:Story[] = [modu,bosingakNewYearBell,seodoHo,undirtyDrytic,campus,cake,extra,lantern,legwarmer,fashion,skirt,gwamegi,oneulSugeoPriceArea,sungsimdangWaiting];
const homeListed=new Set<Story>([leadStory,...videoDiscoveries,...evergreenDiscoveries,...recentHomeOrder]);
export const recentDiscoveries:Story[] = [...recentHomeOrder,...stories.filter(s=>!homeListed.has(s))];
export const searchDiscoveries:Story[] = [...evergreenDiscoveries,...recentDiscoveries];
