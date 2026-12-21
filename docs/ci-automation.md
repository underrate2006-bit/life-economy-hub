# GitHub Actions 자동화 3종

무료 GitHub-hosted runner(`ubuntu-latest`)만 사용한다. 외부 유료 서비스·시크릿 토큰은 필요 없다.
(IndexNow 키는 `public/<32자 hex>.txt`로 저장소에 공개 호스팅되는 검증용 값이라 별도 Secret이 아니다.)

## ① IndexNow 자동 제출 — `.github/workflows/indexnow.yml` + `scripts/indexnow.mjs`

- **트리거**: `main` push(기본 `changed` 모드), 수동 `workflow_dispatch`(`changed` 또는 `all`).
- **대상 URL**
  - `changed`: 직전 커밋(`github.event.before`..`github.sha`)에서 바뀐 `src/data/discover/*.json`의 `href`, `src/pages/posts/*.astro`, `src/pages/trend/...astro` 중 `/trend/`·`/posts/`에 해당하고 noindex가 아닌 경로.
  - `all`: 라이브 `https://picklognote.com/sitemap-0.xml`의 `/trend/`·`/posts/` URL 전체(최초 등록·전체 동기화용).
- **제출 순서**
  1. `public/<key>.txt`를 찾아 내용이 키와 일치하는지 확인.
  2. `https://picklognote.com/<key>.txt`가 HTTP 200 + 키 일치로 응답할 때까지 최대 120초 대기(배포 직후 지연 대비).
  3. `{host, key, keyLocation, urlList}` JSON을 아래 두 곳에 POST. **200 또는 202 = 성공**.
     - `https://api.indexnow.org/indexnow` (Bing 등 공용)
     - `https://searchadvisor.naver.com/indexnow` (네이버 서치어드바이저)
- **키 교체**: `public/<key>.txt`를 지우고 새 32자 hex 키 파일로 바꾸면 끝(코드 수정 없음). 새 키가 배포된 뒤 `all` 모드로 한 번 수동 실행.
- **제출할 URL이 없으면** "콘텐츠 변경 없음"으로 정상 종료한다.
- 참고: IndexNow는 색인을 보장하지 않고, Google은 참여하지 않는다. 네이버는 서치어드바이저에 사이트 소유 확인(레이아웃의 `naver-site-verification` 메타)이 되어 있어야 키 검증이 통과한다.

## ② PR SEO·링크 체크 — `.github/workflows/pr-seo-check.yml` + `scripts/check-seo.mjs`

- **트리거**: `main` 대상 `pull_request` (opened/synchronize/reopened/ready_for_review).
- `npm ci` → `npm run build` → `git diff origin/<base>...HEAD`의 변경 파일 목록을 `changed-files.txt`로 저장 → `node scripts/check-seo.mjs --changed-files changed-files.txt`.
- **검사 5종**
  1. **제목 길이**: 기사 `<title>` 34자 초과 금지(RULE-01 v2), 25자 미만·32자 초과는 경고.
  2. **meta description 누락**: 기사 페이지 누락은 오류 후보, 그 외 페이지 누락은 경고.
  3. **noindex 페이지가 sitemap 포함**: 항상 오류(사이트맵 제외는 `astro.config.mjs`의 `excludedFromIndex`에서 관리).
  4. **애드센스 승인 전 제휴 링크·표식 혼입**: `affiliatePublicationEnabled=false`일 때 `naver.me`, `coupang.com`, `rel="sponsored"`가 HTML에 나오면 항상 오류. 승인 후 스위치를 켜면 `rel="sponsored"` 누락만 검사한다.
  5. **내부 깨진 링크**: 항상 오류.
- **PR을 과도하게 막지 않는 범위 규칙**: ①·②(기사별 품질 항목)는 PR에서 **변경된 기사**에만 오류로 적용하고 기존 글은 경고로만 표시한다. 공용 레이아웃·컴포넌트·라우트 템플릿을 바꾼 PR이면 전체 기사를 범위로 본다. ③·④·⑤는 명확한 오류이므로 파일 변경 여부와 무관하게 항상 실패 사유다.
- 결과는 Actions job 요약(Step Summary), PR diff 주석(`::error`/`::warning`), 아티팩트 `seo-check-report`(`seo-report.json`)로 남는다.
- 로컬: `npm run build && npm run check:seo` (전체 기사 엄격 검사). `node scripts/check-seo.mjs --changed-files <파일>`로 변경 기사 범위만 시험할 수 있다.

## ③ Lighthouse CI — `.github/workflows/lighthouse.yml` + `lighthouserc.json` + `scripts/lighthouse-summary.mjs`

- **트리거**: `main` 대상 `pull_request`.
- `npm ci` → `npm run build` → `npm install --no-save @lhci/cli@0.18.0` → `npx lhci autorun --config=./lighthouserc.json`(저장소에 커밋하지 않는 일회성 설치).
- `dist/`를 LHCI 내장 정적 서버로 띄워 모바일 시뮬레이션으로 4개 페이지(`/`, `/trend/`, 최신 기사 1편, `/posts/year-end-tax-checklist/`)를 측정한다. (기본 `pull_request` 이벤트: opened·synchronize·reopened에서 실행)
- **기준**: SEO·Best Practices ≥ 0.9, Accessibility ≥ 0.85는 오류, Performance ≥ 0.8은 경고(`lighthouserc.json`). Accessibility 0.85는 기존 홈(/) 89점 감점을 기준선으로 잡은 값으로, 개선되면 0.9로 올린다.
- 결과 표(4개 카테고리 점수 + FCP/LCP/TBT/CLS/Speed Index)를 job 요약에 출력하고, HTML/JSON 리포트는 아티팩트 `lighthouse-report`로 올린다.
- 로컬: `npm run build && npx @lhci/cli@0.18.0 autorun --config=./lighthouserc.json`.

## 변경 이력

- 2026-12-21: 3종 워크플로·스크립트·IndexNow 키 파일 최초 추가 (`feat/github-actions-seo-ci`).
