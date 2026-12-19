# MoneyWise — Technical architecture v1.0
13 December 2026 | Engineering design, not implemented. Scope: 50 approved Phase 1 IDs; P4 and HP deferred.

## Decisions and source hierarchy
Organizer rules > PROJECT_BRIEF.md > participant-approved product/UX decisions in PRODUCT_SPEC.md v1.2 and DESIGN_HANDOFF.md > DATA_MODEL.md and FINANCIAL_ENGINE.md implementation defaults > prototype and historical design research. MOTION_AND_ENGAGEMENT.md controls event choreography. Report contradictions, do not silently invent policy. No real account, financial API, backend, cloud sync or authentication. Educational fictional records only.

## Stack
| Tool | Purpose / policy |
|---|---|
| Node 24 LTS, npm | Single runtime and lockfile; verify local arm64 installation and supported versions. |
| React 19 stable + TypeScript strict + Vite stable | Static SPA. No server runtime needed for release. |
| Tailwind CSS v4 + @tailwindcss/vite | Responsive layout and utility classes; import reference tokens into src/styles; semantic token mapping. |
| shadcn/ui selected primitives + lucide-react | Dialog, sheet, tabs, buttons as needed; retain generated source and license notices. No full template. |
| Zustand | In-memory application state and selectors; explicit validated storage adapter, NOT a second competing persist middleware. |
| Zod 4 | Validate commands, storage/import boundaries and schemas. |
| Recharts + SVG | Responsive accessible charts with numeric text alternatives; match react-is to React if required by installed version. |
| Motion for React (motion/react) | Primary UI motion, reduced motion and layout transitions. |
| GSAP | Optional lazy-loaded signature SVG timeline only, after measuring. No overlapping Motion transforms. Lottie deferred unless justified. |
| Vitest, React Testing Library, Playwright, ESLint | Domain, component, end-to-end and quality gates. |
| Git/GitHub, static hosting | Vercel candidate only if account/terms allow; GitHub Pages fallback subject to eligibility. No paid upgrades. |

Use stable versions compatible with installed Node and each other. At M0 record `node -v`, `npm -v`, npm registry metadata (engines, peers, license), exact direct versions, package-lock.json and install output. Do not force peer dependencies, bypass security or use unreviewed scripts. Run npm ci and build; record actual license notices and vulnerabilities, evaluate findings. No claim of complete license or dependency compatibility until installed/tested. No remote fonts; system stack initially, optional local Inter with verified license. Verify host terms, guardian consent, competition rules before account or deployment; Vercel Hobby only personal/noncommercial, do not assume prize-related use qualifies. No real accounts created here.

References checked for planning: https://vite.dev/guide/ ; https://vitest.dev/guide/ ; https://tailwindcss.com/docs/installation/using-vite ; https://ui.shadcn.com/docs/installation/vite ; https://motion.dev/docs/react-installation ; https://playwright.dev/docs/browsers ; https://zod.dev/ ; https://github.com/pmndrs/zustand ; https://github.com/recharts/recharts ; https://gsap.com/standard-license ; https://vercel.com/legal/terms . Verify actual installed packages and hosting terms at M0/M8; source checks are not integration tests.

## Architecture and boundaries
UI event -> application command -> domain validation and pure reducer -> snapshot validation -> storage commit -> publish Zustand snapshot -> selectors recompute -> UI render -> transient motion event. Simulators run pure domain functions on immutable snapshots with explicit assumptions and no storage commands. No UI-owned financial formulas. All values derived from ledger and plans, never persisted aggregates. Zod at boundary; domain functions also guard unsafe arithmetic. Time/ID providers injected for tests. UI drafts local until explicit save.

```
src/
  app/                 AppShell, routes, error boundary, boot
  domain/              money, dates, ledger, goal, plan, budget, insights, growth, achievements
  application/         commands, previews, selectors, event contracts
  storage/             schemas, repository, migration, import/export
  store/               Zustand workspace and UI preferences
  features/            home, activity, quick-add, plan, purchase, what-if, insights, grow, settings
  components/          UI primitives, chart wrappers, layout, feedback
  motion/              event animations, reduced motion, original SVG
  styles/              tokens, theme, typography
  content/             financial education, attributed sources
  fixtures/            fictional demo only
  tests/               domain/component tests
 e2e/                  Playwright scenarios (root)
 docs/                 source of truth, QA evidence
 reference/            approved prototype, screenshots and tokens (not runtime assets)
```
Domain imports no React, Zustand, browser API or UI. Application calls repository interface. Storage depends on schemas/domain validation; no dependency on UI. Components import selectors/commands and chart projections; no direct localStorage calls outside repository/theme boot. Avoid parallel financial engines.

## Navigation and performance
Use hash-based browser history routes (proposed) for reliable static hosting and Pages subpaths without rewrite rules. `#/home`, `#/activity`, `#/plan`, `#/insights`; nested `#/plan/purchase`, `#/plan/what-if`, `#/plan/grow`, `#/settings`. Unknown route redirects safely; active Plan for nested routes. Quick Add is a modal action, not fifth route; focus restore and keyboard escape. Use native History/hash listener or small router, not both. Lazy load Grow/optional GSAP, keep critical UI small, use local assets; build for chosen base path. No service worker in Phase 1. Measure bundle and interaction latency; propose main JS compressed budget 250 KB as investigation target, not blocking arbitrary cap. Never fake loading. Mobile 320px minimum, desktop shell follows tokens, keyboard/screen-reader and 200% zoom.

## Storage / reliability
Separate normal/demo snapshots, one write per successful mutation; see DATA_MODEL.md. Persist before publishing success; rejected/failed writes do not alter state. Reload, visibility and storage event detect revision changes, stale edits must be reopened; synchronous localStorage cannot guarantee multi-tab transactional isolation. Single active editing tab is supported; warn and stop stale writes when detected, document residual simultaneous-tab race. No cross-device guarantee. Browser storage cleared/private browsing risk disclosed. Theme preference device-level and independent of workspace; validate boot before paint, fallback to system. Backup/export excludes transient UI and theme can be kept independent. No analytics, tracking, external requests of financial data or public user snapshots. Use safe text rendering, no eval or untrusted HTML, strict import and CSV safety. No secrets in client.

## Motion
Animation consumes post-commit event ID, never a state-changing side effect; event dedup across StrictMode, no queue of slider animations. Reduced motion and no blocking. See motion doc for sequence durations. Prefer CSS/SVG + Motion; selectively load GSAP only if signature sequence benefits and license is verified.

## Release
Vite dist static; production preview smoke checks before approved deployment. M0–M8 in IMPLEMENTATION_PLAN.md; all tests tracked by feature IDs. Actual browser/device tests and user understanding required. No irreversible submission without student approval.

## M7.2 goal and interaction boundaries

Completion writes an optional v2 snapshot through the same confirmed, revision-bound command path. Completed goals can protect money and retain their original completion values. All actual money derives from the same accounts computation. The scenario engine stays read-only and uses the resulting reservations. Themed currency input produces strings for existing paise parsing. Choice uses the native select value with a shared dialog, and nested cancellation stays in that dialog. The editor and the celebration timeline load on demand. Contextual suggestions are deterministic and can only open a separate action.
