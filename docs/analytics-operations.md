# PICKLOG 방문 통계 운영
## 설치 및 활성화
현재 사이트는 Astro 정적 빌드 + Cloudflare Workers 정적 자산 방식입니다. Cloudflare 대시보드에서 life-economy-hub 워커의 **빌드 환경 변수**(런타임 변수가 아님)를 설정한 뒤 다시 빌드/배포합니다.
- `PUBLIC_CF_WEB_ANALYTICS_TOKEN`: Cloudflare Web Analytics → Add a site, hostname `life-economy-hub.underrate.workers.dev` 선택 → Manage site의 **수동 설치용** 공개 beacon token. 자동 삽입을 동시에 켜지 않음.
- `PUBLIC_GA_MEASUREMENT_ID`: Google Analytics 4 → 관리 → 데이터 스트림 → 웹 스트림에 표시된 공개 G- ID. 보고 시간대는 대한민국.
- 값이 없거나 형식이 맞지 않으면 해당 도구를 로드하지 않습니다. 개발 및 다른 호스트에서도 측정하지 않습니다. API 키, 비밀번호, 계정 토큰(관리 API 인증용)은 넣지 마세요.
- Cloudflare Web Analytics는 방문 수(Visits)와 페이지 조회수 등 익명 지표를 제공합니다. 방문 횟수와 실제 고유 인원은 다릅니다.
- GA4는 사이트 하단의 방문 통계 선택에 동의한 방문만 측정합니다. Google 광고 개인화 관련 저장 및 신호는 비활성화합니다. 방문 통계 설정에서 동의 철회 가능. GA4와 Cloudflare 수치가 다를 수 있습니다.

## GA4 제휴 링크
공개 승인 후 렌더링하는 공식 제휴 링크에만 `affiliate_click` 이벤트를 기록합니다. 플랫폼(affiliate_platform: coupang/naver)과 기사 경로(article_path)를 전송합니다. 제휴 URL 원본은 바꾸지 않습니다. GA4에서 이 두 매개변수를 이벤트 범위 맞춤 측정기준으로 등록하면 보고서에 활용 가능합니다. 향상된 측정의 외부 링크 클릭은 별도 이벤트이므로 affiliate_click과 더하지 않습니다. 제휴 링크 공개 토글 및 애드센스 승인 전 비공개 정책은 그대로입니다. 클릭은 구매나 수익이 아니며 실제 구매/수익은 각 제휴 서비스 보고서에서 확인합니다.

## 검수
- 환경 변수 없이 빌드: 분석 스크립트/설정 UI가 나타나지 않는지 확인.
- 환경 변수 설정 후 배포: 홈·기사·생활도구에서 단일 beacon 확인, Cloudflare Web Analytics에서 데이터 확인.
- GA4는 동의 전 Google tag가 호출되지 않는지, 동의 후 실시간 보고서에 세션/페이지뷰가 들어오는지 확인. 공식 제휴 링크 자체 클릭 테스트는 금지; 개발용 모의 링크로 이벤트 단위 테스트.
- 일일 보고: 전일 방문(Cloudflare), 페이지뷰, GA4 활성 사용자/유입 채널/인기 기사(동의 사용자), 궁극적으로 제휴 클릭과 공식 제휴 매출. 한국시간 00:00~23:59 기준; 대시보드 시간대가 다르면 보정.
- 분석 데이터는 검색 색인이나 검색 순위를 높이는 기능이 아닙니다.

공식 안내:
- https://developers.cloudflare.com/web-analytics/get-started/
- https://support.google.com/analytics/answer/9539598
