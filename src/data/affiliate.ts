// Only official, unmodified affiliate links verified in the partner dashboard.
// Global publication switch: keep links registered, but publish only after approval.
export const affiliatePublicationEnabled = false;
export interface AffiliateLink {
  platform: "naver" | "coupang";
  title: string;
  note: string;
  url: string;
  checkedAt: string;
  status: "active" | "paused";
}
export const affiliateLinks: Record<string, AffiliateLink[]> = {
  "towel-150g-vs-200g": [
    { platform: "naver", title: "150g · 소프트터치 베이직 5장", note: "타월박물관 · 순면 100% · 5장 구성", url: "https://naver.me/FmGyJPOy", checkedAt: "2026-12-18", status: "active" },
    { platform: "naver", title: "200g · 소프트터치 멜로우 10장", note: "타월박물관 · 40수 코마사 · 멜로우 옵션 확인", url: "https://naver.me/xfb2K0Ny", checkedAt: "2026-12-18", status: "active" },
  ],
};
export const affiliateDisclosure = {
  naver: "이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
  coupang: "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.",
};
