// PICKLOG 분야 메타데이터
// 실제로 글이 발행되는 분야만 둔다. 기사가 하나도 없는 분야(예: 뷰티)는 목록과 내비에 넣지 않는다.
// 분야별 기사 목록은 src/data/discovery.ts의 stories(field)에서 나오며, 이 파일은 분야 이름과 설명만 담는다.
export const categories = [
  { slug: "living", en: "Living", ko: "생활", desc: "생활비·제도·생활용품처럼 매일 쓰는 돈과 물건" },
  { slug: "food", en: "Food", ko: "먹거리", desc: "새로 나온 식품과 카페 메뉴, 먹거리 비교" },
  { slug: "tech", en: "Tech", ko: "테크", desc: "전자기기와 함께 쓰는 제품" },
  { slug: "fashion", en: "Fashion", ko: "패션", desc: "옷과 신발, 계절에 맞는 소품" },
  { slug: "culture", en: "Culture", ko: "문화", desc: "화제의 영화·드라마와 공연 비하인드" },
  { slug: "experience", en: "Experience", ko: "가볼 곳", desc: "전시, 행사, 여행지와 체험" },
];
