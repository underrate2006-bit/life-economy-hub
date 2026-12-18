// picklog 트렌드 큐레이션 데이터
// 주의: 아래 순위·지수·변동은 실제 집계가 아닌 디자인/구조 예시 데이터입니다.
// 실데이터 연동 시 검색 관심도·공개 SNS 반응·쇼핑 공개 지표 등 확보 가능한 신호만 사용하고,
// 확보할 수 없는 판매량·전체 게시물 데이터를 확보한 것처럼 표기하지 않습니다.
export const EXAMPLE_NOTICE =
  "아래 순위·트렌드 지수·순위 변동은 실제 집계가 아닌 예시 데이터입니다. 실데이터 연동 전까지 화면 구조 확인용으로만 봐주세요.";

export type TrendItem = {
  name: string;
  cat: string; // category slug
  score: number; // 트렌드 지수 (예시)
  prev: number | null; // 지난주 순위, null = NEW
  note: string; // 왜 뜨는지 / 살 가치가 있는지 한 줄
};

export const categories = [
  { slug: "beauty", en: "Beauty", ko: "뷰티", desc: "피부 관리, 화장품, 미용 기기", emoji: "💄" },
  { slug: "fashion", en: "Fashion", ko: "패션", desc: "옷과 신발, 계절에 맞는 소품", emoji: "👟" },
  { slug: "living", en: "Living", ko: "생활", desc: "집 꾸미기와 생활용품", emoji: "🛋️" },
  { slug: "food", en: "Food", ko: "먹거리", desc: "간식, 새로 나온 식품, 가볼 만한 식당", emoji: "🍰" },
  { slug: "tech", en: "Tech", ko: "테크", desc: "전자기기와 함께 쓰는 제품", emoji: "🎧" },
  { slug: "experience", en: "Experience", ko: "가볼 곳", desc: "여행지, 전시, 마켓과 체험", emoji: "✈️" },
];

// 주간 TOP 10 (예시)
export const weeklyTop: TrendItem[] = [
  { name: "저속노화 식단", cat: "food", score: 94, prev: 5, note: "건강 루틴 콘텐츠와 함께 확산 중. 식재료 구매로 바로 연결되는 축" },
  { name: "홈케어 디바이스", cat: "beauty", score: 91, prev: 9, note: "피부과 시술 대체재로 관심 급증. 가격대별 성능 차이 검증이 관건" },
  { name: "홈카페 세팅", cat: "living", score: 88, prev: 8, note: "집에서 즐기는 경험 소비. 머신보다 소품·원두에서 전환이 빠름" },
  { name: "무선 청소기", cat: "living", score: 85, prev: 1, note: "여전히 큰 시장이지만 화제성은 둔화. 흡입력·무게 비교가 핵심" },
  { name: "저당 간식", cat: "food", score: 82, prev: null, note: "다이어트 시즌과 맞물린 신규 진입. 맛 검증 없이는 재구매가 약함" },
  { name: "미니 빔프로젝터", cat: "tech", score: 78, prev: 4, note: "자취·캠핑 수요는 꾸준하나 밝기 과장 스펙 주의" },
  { name: "휴대용 마사지기", cat: "tech", score: 74, prev: 10, note: "사무·운동 후 회복 루틴으로 재상승. 내구성 후기가 갈림" },
  { name: "미니멀 인테리어", cat: "living", score: 70, prev: 2, note: "한때 1위였으나 피로감으로 하락. 수납 아이템만 선별 가치" },
  { name: "러닝 크루 룩", cat: "fashion", score: 66, prev: null, note: "러닝 인구 증가와 함께 의류·신발 동시 상승" },
  { name: "국내 소도시 여행", cat: "experience", score: 62, prev: 7, note: "해외여행 비용 부담에 대안으로 부상. 숙소 가격 변동 체크 필요" },
];

// 급상승 TOP 5 (예시) — 순위 상승폭 기준
export const risingTop: TrendItem[] = [...weeklyTop]
  .filter((t) => t.prev !== null)
  .map((t, i) => ({ t, rise: (t.prev as number) - (weeklyTop.indexOf(t) + 1) }))
  .filter((x) => x.rise > 0)
  .sort((a, b) => b.rise - a.rise)
  .slice(0, 5)
  .map((x) => x.t);

// 카테고리별 TOP 5 (예시)
export const categoryTops: Record<string, TrendItem[]> = {
  beauty: [
    { name: "홈케어 디바이스", cat: "beauty", score: 91, prev: 3, note: "시술 대체재 관심 급증" },
    { name: "수분 선크림", cat: "beauty", score: 84, prev: 1, note: "계절 수요 + 메이크업 베이스 겸용" },
    { name: "두피 케어", cat: "beauty", score: 79, prev: null, note: "탈모 고민 연령대 확장" },
    { name: "립 오일", cat: "beauty", score: 72, prev: 5, note: "글로시 립 유행 지속" },
    { name: "바디 괄사", cat: "beauty", score: 65, prev: 4, note: "홈트·회복 루틴과 결합" },
  ],
  fashion: [
    { name: "러닝 크루 룩", cat: "fashion", score: 86, prev: 4, note: "러닝 인구 증가와 동행" },
    { name: "와이드 팬츠", cat: "fashion", score: 80, prev: 2, note: "시즌 기본템으로 정착" },
    { name: "메리제인 슈즈", cat: "fashion", score: 75, prev: null, note: "레트로 무드 재유행" },
    { name: "미니 백", cat: "fashion", score: 68, prev: 1, note: "실용성 논란에도 화제성 유지" },
    { name: "캡 모자", cat: "fashion", score: 61, prev: 3, note: "데일리 아이템으로 안정적" },
  ],
  living: [
    { name: "홈카페 세팅", cat: "living", score: 88, prev: 4, note: "경험 소비의 대표 주자" },
    { name: "무선 청소기", cat: "living", score: 85, prev: 1, note: "큰 시장, 비교 수요 꾸준" },
    { name: "미니멀 인테리어", cat: "living", score: 70, prev: 2, note: "피로감으로 하락 중" },
    { name: "모듈 수납", cat: "living", score: 67, prev: null, note: "좁은 집 솔루션으로 주목" },
    { name: "무드등·조명", cat: "living", score: 63, prev: 5, note: "사진 감성 수요와 결합" },
  ],
  food: [
    { name: "저속노화 식단", cat: "food", score: 94, prev: 3, note: "건강 루틴의 중심축" },
    { name: "저당 간식", cat: "food", score: 82, prev: null, note: "신규 진입, 맛 검증 관건" },
    { name: "그릭요거트", cat: "food", score: 77, prev: 2, note: "단백질 간식으로 정착" },
    { name: "냉동 밀키트", cat: "food", score: 71, prev: 1, note: "1인 가구 수요 안정적" },
    { name: "디카페인 커피", cat: "food", score: 64, prev: 4, note: "수면 관리 트렌드와 연결" },
  ],
  tech: [
    { name: "미니 빔프로젝터", cat: "tech", score: 78, prev: 2, note: "자취·캠핑 수요, 스펙 과장 주의" },
    { name: "휴대용 마사지기", cat: "tech", score: 74, prev: 5, note: "회복 루틴으로 재상승" },
    { name: "노이즈캔슬링 이어폰", cat: "tech", score: 73, prev: 1, note: "가격 경쟁 심화 구간" },
    { name: "스마트워치 스트랩", cat: "tech", score: 66, prev: null, note: "패션 아이템화 진행 중" },
    { name: "데스크테리어", cat: "tech", score: 62, prev: 3, note: "재택·공부 공간 꾸미기 지속" },
  ],
  experience: [
    { name: "국내 소도시 여행", cat: "experience", score: 83, prev: 4, note: "해외여행 대안으로 부상" },
    { name: "팝업스토어 투어", cat: "experience", score: 79, prev: 1, note: "성수·한남 중심 확산" },
    { name: "러닝 대회 참가", cat: "experience", score: 74, prev: null, note: "참가 자체가 콘텐츠" },
    { name: "전시·미디어아트", cat: "experience", score: 68, prev: 2, note: "사진 스팟 수요 꾸준" },
    { name: "캠핑·글램핑", cat: "experience", score: 65, prev: 3, note: "시즌 변동 큰 카테고리" },
  ],
};

export function rankChange(item: TrendItem, rank: number): { label: string; cls: string } {
  if (item.prev === null) return { label: "NEW", cls: "new" };
  const diff = item.prev - rank;
  if (diff > 0) return { label: `▲ ${diff}`, cls: "up" };
  if (diff < 0) return { label: `▼ ${Math.abs(diff)}`, cls: "down" };
  return { label: "—", cls: "same" };
}

export function catName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.en ?? slug;
}

// 자체 제작 에디토리얼 일러스트 (public/images/*.svg) — 외부 이미지·무단 URL 사용 없음
export const categoryImage: Record<string,string> = {
  beauty:"/images/beauty-device.svg", fashion:"/images/running.svg", living:"/images/homecafe.svg",
  food:"/images/food-bowl.svg", tech:"/images/projector.svg", experience:"/images/travel.svg",
};
const trendImages: Record<string,string> = {
  "저속노화 식단":"/images/food-bowl.svg","홈케어 디바이스":"/images/beauty-device.svg","홈카페 세팅":"/images/homecafe.svg",
  "무선 청소기":"/images/vacuum.svg","저당 간식":"/images/snack.svg","미니 빔프로젝터":"/images/projector.svg",
  "휴대용 마사지기":"/images/massager.svg","미니멀 인테리어":"/images/interior.svg","러닝 크루 룩":"/images/running.svg",
  "국내 소도시 여행":"/images/travel.svg",
};
export function trendImage(t: TrendItem): string { return trendImages[t.name] ?? categoryImage[t.cat]; }
