# MoneyWise M8.3 — Regression & Verification Report

**Date:** 2026-12-19  
**Branch:** `experimental` (baseline preserved at `83cb262`)  
**Total automated checks:** **311** (137 Vitest + 174 Playwright across Chromium & WebKit)

## 1. Automated Command Results

| Check | Command | Result | Notes |
|---|---|---|---|
| TypeScript | `npm run typecheck` | **PASS** | 0 errors (`exactOptionalPropertyTypes: true`) |
| ESLint | `npm run lint` (`--max-warnings 0`) | **PASS** | 0 errors, 0 warnings |
| Unit & integration | `npm test` (Vitest) | **PASS** | 22 files, **137 / 137** passed (~546ms) |
| Production build | `npm run build` (Vite 8.4.2) | **PASS** | 26 chunks, 202ms; initial JS `497.10 kB` / `160.00 kB` gz; CSS `75.52 kB` / `16.12 kB` gz; lazy GSAP `70.79 kB` / `27.81 kB` gz |
| E2E full suite (initial) | `NO_PROXY=127.0.0.1,localhost npx playwright test --reporter=list` | **168 / 174** | Caught 3 exact regressions (×2 engines): `m4.spec.ts:83` duplicate `₹613.91` inside `PowerBars`; `m71.spec.ts:103` gradient shorthand resetting computed `backgroundColor`; `m83.spec.ts:18` donut hover+click race |
| E2E targeted re-run (post-fix) | `NO_PROXY=127.0.0.1,localhost npx playwright test e2e/m4.spec.ts e2e/m71.spec.ts e2e/m83.spec.ts --reporter=list` | **24 / 24 PASS** | Both Chromium and WebKit green (22.8s); prior 150 untouched tests had already passed in the full run |
| E2E full suite (final publication check) | `NO_PROXY=127.0.0.1,localhost npx playwright test --reporter=list` | **174 / 174 PASS** | Clean full run on Chromium & WebKit (2.8m), **311 / 311 total automated checks PASS** |
| Hex token audit | `grep -rnE '#[0-9a-fA-F]{3,8}\b' src/ --exclude='tokens.css'` | **PASS** | **0** hardcoded hex colors outside `src/styles/tokens.css` |
| Responsive overflow | `e2e/m83.spec.ts` | **PASS** | **0** horizontal overflows across `320px`, `390px`, `768px`, `1440px` on 8 routes (both engines) |

*Note: All 3 fixes after the initial 168/174 run were scoped strictly to `m83-craft.css` (`background-color` + `background-image`), `VisualArt.tsx` (`₹613.91 power` label, zero duplicate exact text), and `Dashboard.tsx` (`hoverId` vs `selectedId` separation). No domain/financial math, schemas, storage, or existing tests were modified.*

## 2. Preserved Integrity Boundaries

- All **58 active capabilities** & mandatory competition requirements **F1–F6** preserved (`m2-tracker`, `m31`, `m32`, `m4`, `m5`, `m6`, `m7b`, `m71`, `m72`, `m7f`, `m81`, `m82` all green).
- **Offline PWA & HTTP save** preserved (`m81.spec.ts` & SW offline tests passed inside the full 174-test run).
- **Zero changes** inside `src/domain/`, `src/storage/`, or `reference/`.
- **Zero pushes, merges, or deployments.** Original repo, `main`/`v1.0.0`, `origin/main`, and Vercel preview untouched.

## 3. Manual & Device Checks — Status

| Check | Status |
|---|---|
| Physical phone (iOS Safari / Android Chrome) | **NOT RUN** (no physical handset in environment) |
| Live VoiceOver / TalkBack screen-reader pass | **NOT RUN** |
| Unassisted student usability testing | **NOT RUN** |

## 4. Visual & Motion Evidence

- Gallery: [docs/qa/m83/index.html](docs/qa/m83/index.html)
- 14 before PNGs (`83cb262`), 14 after PNGs (M8.3), 3 Grow playground PNGs (`after-lesson-inflation.png`, `after-lesson-scale.png`, `after-lesson-scam.png`), 3 `.webm` motion clips (`motion-theme-and-donut.webm`, `motion-buy-impact.webm`, `motion-grow-playground.webm`).
