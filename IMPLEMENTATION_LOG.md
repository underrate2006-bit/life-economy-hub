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

### SEO 요구사항 반영 (2026-12-18)
- PROJECT_BRIEF.md에 SEO 및 유입 성장 전략 섹션 추가 (검색/SNS/재방문 분리, 검색 의도 5종, 주간 운영안, 측정 지표)
- Layout 구조화 데이터 구분: 홈 WebSite, 글 Article(날짜·이미지 포함), 그 외 WebPage, 카테고리 BreadcrumbList. og:type·og:locale·og:image·twitter 이미지 추가, canonical을 site 기준 절대 URL로 고정
- public/og.svg (1200x630) 자체 제작 — 바이너리 PNG는 현재 푸시 경로(UTF-8 전용)로 올릴 수 없어 SVG 사용, PNG 전환은 추후 과제, RSS 피드 `/rss.xml` 추가 (네이버 서치어드바이저 제출용), 404 noindex
- 내부 링크: 글 하단 관련 글 자동 노출, 푸터에 Trend TOP·소비 비교·생활·세금 추가, 트렌드 카테고리 → 소비 비교 허브 링크
- `/compare/`를 구매·비교·트렌드·정보·랭킹 검색 의도별 허브로 확장 (구매 가이드·비교표 자리는 준비 중 표시, 제휴 링크 0 유지)
- 기존 URL·title·메타 보존, 이미지 태그 0개라 alt 대상 없음 (도입 시 alt 필수 규칙 브리프 명시)

### PICKLOG 2차 비주얼 재작업 (2026-12-18)
- 홈 히어로·TOP 10·Hot Picks·카테고리를 자체 제작 에디토리얼 일러스트(public/images/*.svg 10종, 외부 이미지·무단 URL 없음) 중심 재구성, 이모지·다색 그라데이션 제거
- TOP 10 비대칭: 1위 대형, 2위 중형, 6~10위 가로형; 모바일 1위 세로 대형 + 나머지 가로 썸네일
- 아이보리/블랙/라임 통일, 히트맵 단색 바, Hot Picks Worth It 판정 칩
- 내비 중복 제거·한 줄 가로 스크롤·전체 영문(Trend TOP/Beauty/.../Life & Tax/Compare/About)
- 다크 강제 변환 방지: color-scheme light only, theme-color, html/body 아이보리 배경 강제
- 기존 URL·SEO·예시 고지 유지, 제휴 링크 0, 빌드 32페이지, 홈 img 21개 alt 전부 존재

### Dot 운영 인수: 홈 미리보기와 첫 조사 초안
- PR #3의 에디토리얼 홈을 바탕으로, 첫 화면 순위 카드와 랭킹 앞에 예시 데이터 고지를 표시했습니다.
- Cloudflare용 Wrangler 설정에 Astro 정적 결과물 경로, 기존 슬래시 URL 형식, 404 응답을 명시했습니다. 운영 Worker나 Cloudflare 대시보드 설정은 바꾸지 않았습니다.
- AI 협업 프로토콜(PR #2) 기준의 첫 조사 초안을 `editorial/candidates/`에 추가하고, 출처·날짜·상태를 검사하는 `node scripts/check-editorial.mjs`를 추가했습니다. 검증은 형식 검사이며 소스 내용과 발행 승인을 대신하지 않습니다. 초안은 사이트 빌드에서 노출되지 않습니다.
- Astro 정적 빌드 32페이지 및 Wrangler 4.135.0 무배포 검사 통과. 원격 Cloudflare 미리보기는 별도 확인합니다.
