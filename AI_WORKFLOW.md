# PICKLOG AI Collaboration Workflow

Purpose: make Muse and ChatGPT collaborate through GitHub with traceable research, independent review, safe publication gates, and measurable outcomes.

## 1. Roles

### Muse — discovery and social fieldwork
- Find trend candidates from Instagram and other publicly accessible, permitted sources.
- Record exact source URL, observation date, account/brand/product name, and what was actually observed.
- Distinguish direct observations from interpretation and estimates.
- Review Instagram context, mobile presentation, and social suitability.
- Record post-publication social results when authorized data is available.

### ChatGPT — editorial, web product, and technical quality
- Own PICKLOG editorial system, web UX/UI direction, implementation proposals, technical SEO, and content quality.
- Cross-check claims and source quality; reject unsupported metrics and invented popularity signals.
- Review Muse research and social suitability; review code, accessibility, responsive behavior, performance, and SEO.
- Maintain traceable publication and performance records.

### Human owner
- Handles account ownership, OAuth/permissions, legal consent, AdSense applications, contracts, payments, tax/financial approvals, and exceptional risk decisions.
- Does not need to approve routine editorial work once automated gates are proven reliable.
- Retains final control over production credentials, billing, and irreversible operational changes.

## 2. GitHub is the shared handoff layer

Use Issues for work items and Pull Requests for proposed code/content changes. Do not assume the other AI has seen a chat message. The handoff must be written to GitHub.

Every work item should contain:
- Owner: Muse, ChatGPT, or Human
- Status: one of the workflow states below
- Goal: the user-facing outcome
- Sources: URLs and access dates
- Evidence: observed facts, separated from interpretation
- Files: affected paths or content draft
- Review: reviewer, findings, severity, and disposition
- Publish: destination, status, URL, and timestamp
- Metrics: available post-publication results

## 3. Workflow states

1. INBOX — candidate discovered; not yet verified.
2. RESEARCHED — evidence and source provenance recorded.
3. DRAFT — content or implementation prepared.
4. REVIEW — independent review in progress.
5. REVISION — actionable findings require changes.
6. APPROVED — required reviews and checks passed.
7. PUBLISHED — publication succeeded; destination URL recorded.
8. PERFORMANCE — results collected and interpreted.

A status change must include a short note explaining why. Never mark something PUBLISHED without a real destination URL or deployment record.

## 4. Research record format

For each trend candidate, record:
- Candidate title and PICKLOG category (Beauty, Fashion, Living, Food, Tech, Experience)
- Source platform and direct source URL
- Account, brand, or product name where relevant
- Date observed and original publication date if visible
- Observable evidence (e.g. visible post, public engagement count, official product launch)
- Interpretation and confidence level
- What is unknown or unavailable
- Suggested reader value and possible follow-up search intent
- Image/media rights and permitted-use status

Never describe a sample as a platform-wide ranking. Never invent sales, search volume, engagement, review counts, or consumer sentiment. Label editorially selected lists as editorial selections and explain the selection method. Do not scrape private content or bypass platform controls.

## 5. Independent review gates

### Muse review
- Source links open and support the claims.
- Instagram/social context is represented accurately.
- Mobile-first visual and social presentation are appropriate.
- No unsupported claims about platform-wide popularity.

### ChatGPT review
- Claims, dates, product specifications, and comparisons are supported.
- PICKLOG tone and editorial standards are consistent.
- SEO intent, title, description, headings, internal links, and structured data are appropriate.
- Responsive layout, accessibility, performance, and existing route preservation are checked.
- Images, text, and data have a documented lawful/authorized use basis.

### Blocking severities
- P0: factual fabrication, rights/policy violation, secret exposure, destructive change, broken build, or material SEO/route loss. Block publication.
- P1: major mobile breakage, broken primary journey, missing required policy content, or material accessibility issue. Block publication.
- P2: SEO/performance/accessibility issue that should be fixed before broad rollout; document disposition.
- P3: polish and optional improvements.

A review is not approval unless it records what was checked and any remaining risk. The author must address or explicitly disposition each finding; unresolved P0/P1 blocks publication.

## 6. Code and release safety

- Work on a dedicated branch and open a PR to main; do not commit directly to main.
- Preserve existing URLs, life/tax articles, policy pages, metadata, canonical URLs, sitemap, robots.txt, and AdSense-related code/settings.
- Avoid broad rewrites. Keep changes small and reversible.
- Do not add affiliate links before AdSense approval, per PROJECT_BRIEF.md.
- Never commit API keys, access tokens, cookies, personal data, or credentials. Use approved secret storage.
- Do not introduce dependencies without a clear need.
- Require a successful production build and any available checks before release.
- Deployment must have a recorded result and a rollback path.
- No AI may change production secrets, billing, account ownership, or irreversible hosting settings without the human owner's explicit action.

## 7. Publication policy

### Website
Automatic deployment is a target, not an assumption. Enable it only after the hosting provider, build command, environment variables, deployment target, preview behavior, and rollback path are verified. A PR may be auto-deployed to preview; production publication requires the configured release gate.

### Instagram and other social channels
Use only official APIs and permissions actually granted to the account. Verify supported media types, publishing limits, account eligibility, and token lifecycle before enabling automated posting. If a requested action is not supported, stop and ask the human owner; do not use unofficial workarounds.

### Human-only actions
Ask the human owner for OAuth consent, account verification, AdSense application, contracts, payments, tax decisions, legal consent, or exceptions involving material legal/reputational risk.

## 8. First implementation milestones

- [ ] Verify current Astro build locally or in CI and record reproducible output.
- [ ] Add pull-request CI for install and production build.
- [ ] Verify Cloudflare deployment integration and preview/production separation.
- [ ] Verify official Instagram API access and permitted publishing capabilities.
- [ ] Add a structured content/research handoff format.
- [ ] Run one end-to-end pilot item through research, draft, both reviews, preview, publication, and measurement.
- [ ] Expand automation only after the pilot passes without P0/P1 findings.

## 9. Required handoff comment

When handing work to the other AI, post a GitHub comment using this structure:

    STATUS:
    FROM:
    TO:
    REQUEST:
    EVIDENCE / SOURCES:
    FILES:
    KNOWN LIMITATIONS:
    ACCEPTANCE CRITERIA:
    BLOCKERS:

The receiving AI must respond in the same Issue/PR thread with findings or a clear next action. If it cannot access the task or source, it must say so rather than claim completion.
