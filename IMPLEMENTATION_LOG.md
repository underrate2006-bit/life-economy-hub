# 구현·변경·테스트 기록 (IMPLEMENTATION_LOG)

원칙: 모든 변경과 테스트 결과를 날짜순으로 기록한다. 기존 URL·SEO·애드센스 설정은 임의로 삭제하지 않으며, 실제 데이터와 목업·예시 데이터는 구분해 표기한다.

## 2026-12-18

### 사이트 구축
- Astro 정적 사이트 구축, GitHub 저장소 `underrate2006-bit/life-economy-hub` 생성·연결
- Cloudflare Workers 배포: https://life-economy-hub.underrate.workers.dev
- 카테고리 3축(생활·세금 툴 / 공시·지표 / 소비 비교), 정책 페이지(소개·문의·개인정보처리방침·투자 면책), 404
- 글 16개: 생활·세금 8개, 공시·지표 7개, 소비 비교 1개
- 계산기 2종: 월 고정비 계산기, 비상금 계산기(브라우저 내 처리)
- SEO: 페이지별 title·description·OG·canonical, sitemap, robots.txt
- 제휴 링크 0개 유지(애드센스 승인 전)

### /market 개편
- 프리미엄 금융 터미널+에디토리얼 스타일, 지수 카드·히트맵·게이지
- 모든 수치에 "실제 시세가 아닌 디자인 예시" 명시, 실시간 시세 재배포 없음

### PICKLOG 리브랜딩
- 브랜드를 **PICKLOG**로 전환
- 홈(`/`)을 소비 트렌드 큐레이션 랜딩으로 재구성: 마스트헤드, WHAT'S HOT RIGHT NOW 히어로, 주간 TOP 10 랭킹(순위 변동 ▲▼NEW), 분야별 히트맵, 급상승 TOP 5, Hot Picks, Worth It?, New Discovery, 발견 타임라인, 카테고리 6종(Beauty/Fashion/Living/Food/Tech/Experience), 선정 기준, 생활·세금 툴 섹션
- 랭킹 데이터는 `src/data/trends.ts`로 분리, 화면마다 예시 데이터 고지
- 기존 URL 전부 유지: `/life/`, `/market/`, `/compare/`, `/posts/*`, `/about/`, `/contact/`, `/privacy/`, `/disclaimer/`, `/trend/`+카테고리 6종

### 첫 화면 명확화
- 문제: `/market/` 화면을 첫 페이지로 오인, 옛 브랜드 문구에 대한 지적
- 조치: 홈 마스트헤드에 `WHAT'S HOT RIGHT NOW?` 헤드라인과 리드 문구 추가, 예시 데이터 고지를 랭킹 섹션 위로 이동, `color-scheme: light` 지정으로 다크 강제 변환 방지
- 홈 소스에서 옛 브랜드 문구·`/market`·"마켓 펄스"·"MARKET PULSE"·"공시·지표" 노출 없음 확인. `/market/` 자체는 유지

### 협업 문서 추가
- `PROJECT_BRIEF.md`: 브랜드 방향, 핵심 기능, 디자인 원칙, 수익화, 기존 사이트 보존
- `AI_REVIEW.md`: 코드·UX·모바일·SEO·성능·데이터 신뢰성 검수 기준과 수정 우선순위
- `IMPLEMENTATION_LOG.md`: 본 기록

### 테스트
- `npm run build` 성공, 32페이지 생성, sitemap 생성 확인
- 빌드 산출물 `dist/index.html`에서 홈 헤드라인 존재, 금지 문구 0건, `dist/market/index.html` 존재 확인
- 라이브 홈 fetch로 PICKLOG 랜딩 문구 확인

### 옛 브랜드 문구 전수 제거
- 전체 소스 grep으로 옛 브랜드 문구 잔여 0건 확인
- 홈 title·meta description·OG·twitter 문구를 PICKLOG 문구로 통일
