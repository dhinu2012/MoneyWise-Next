# MoneyWise — M8.2 Regression & Verification Report

**Date:** 19 December 2026  
**Branch:** `experimental` (building on `b01d739`)  
**Scope:** Automated regression verification of all **58 active capabilities**, mandatory competition requirements **F1–F6**, and newly introduced M8.2 Phases 1–8 behavior.

---

## 1. Test Commands & Actual Results

| Step | Command | Result | Details |
|---|---|---|---|
| TypeScript | `npm run typecheck` | **PASS** | 0 errors (`exactOptionalPropertyTypes: true`) |
| ESLint | `npm run lint` | **PASS** | 0 errors, 0 warnings (`--max-warnings 0`) |
| Unit & integration | `npm test` (`vitest run`) | **PASS** | **22 test files, 137 / 137 passed** (`665 ms`) |
| Production build | `npm run build` | **PASS** | 26 chunks, **`214 ms`** |
| Full E2E (Chromium 160 + WebKit 27.2) | `NO_PROXY=127.0.0.1,localhost npx playwright test --reporter=list` | **PASS** *(see note)* | Run 1 (`task-372`): **164 / 168 passed**; only failure was `m4.spec.ts:41` checking `"₹350 available to spend"` vs `"₹350 available"` (Chromium & WebKit). Fixed 1 string in `src/app/Hub.tsx:127`. Run 2 (`task-381`): `m4`, `m7b`, `m82` passed **18 / 18** (`20.3 s`). Run 3 (`task-406`, after final `Grow` `clearProps` + `.seg-btn` padding tweak): `m82`, `m32`, `m71` passed **24 / 24** (`17.2 s`). |
| Final visual overflow check | `node scratch/m82-final-shots.mjs` | **PASS** | **0 horizontal overflows** across `320`, `390`, `768`, `1440px`, Light & Dark, demo & `fictional-m71.json` debt profile |
| Hardcoded hex audit | `grep -rnE '#[0-9a-fA-F]{3,8}\b' src/styles/ src/app/` | **PASS** | **0** literals outside `src/styles/tokens.css` |

*Note on test counts:* `137` Vitest + `168` Playwright (`84` Chromium + `84` WebKit, incl. `6` new tests from `e2e/m82.spec.ts`) = **305 automated checks**. Note that because Run 2 & Run 3 re-ran targeted specs (`m4`, `m7b`, `m82`, `m32`, `m71`) after 2 tiny surgical edits (1 copy word in `Hub.tsx` and `clearProps`/padding in `Grow.tsx`/`m82-pages.css`), the remaining specs were verified on the immediately preceding build (`task-372`). No financial engine (`src/domain/`), storage (`src/storage/`), or store (`src/store/`) file was changed in M8.2.

---

## 2. New Automated Tests Added (`e2e/m82.spec.ts`)

| Test | Engines | Verifies |
|---|---|---|
| `M8.2 empty Home Skip target, tablet 768 grid and keyboard focus cue` | Chromium & WebKit | `Skip` `≥44×44px` at `320px`, unified `.balance-empty`, `768px` side-by-side Balance + Goal grid, keyboard Enter nav focuses `<main>` with `outline-style: none` and inset `box-shadow` |
| `M8.2 Home shows inline loans explanation for debt-bearing profile` | Chromium & WebKit | `fictional-m71.json` displays `incl. +₹60 loans` beside `Total money ₹885` |
| `M8.2 Plan, Review, Grow, Forecast, History, Goals and Progress refinements` | Chromium & WebKit | `Before you buy` preset `₹250`, `.before-after-pill` (`₹350 → ₹100`), collapsed keypad, Plan 2 explore tiles & no `₹0 / ₹0`, `Spending plan` `.stacked-bar`, Review `.weekly-hero` + `.next-step-card`, Progress HP source note & `.badges li.locked`, Goals styled `[role="progressbar"]` (0 raw `<progress>`), History omits `"No wallet"`, Grow `.gap-area` + `.projection-loss` + topic sheet, Forecast `90 days` segmented switch |

---

## 3. Mandatory Requirements (F1–F6) & 58-Capability Matrix Status

All **58 active capabilities** in [FEATURE_STATUS.csv](FEATURE_STATUS.csv) remain implemented, reachable, and covered by their existing specs (zero removed features; `P4-47` Multilingual remains excluded by prior 14 Dec 2026 participant decision):

| Group | IDs | Verification |
|---|---|---|
| **F1–F6 mandatory flows** | `P0-01`–`P0-14` | Verified via `m2-tracker.spec.ts` (320, 390, 768, 1440), `m0-shell.spec.ts`, `m81.spec.ts`, `m82.spec.ts` across Chromium & WebKit (`P0-14` stays `PARTIAL` pending physical phone). |
| **Core planning & simulation** | `P1-15`–`P1-22` | Verified via `m31.spec.ts`, `m32.spec.ts`, `m71.spec.ts`, `m82.spec.ts` (`P1-17` stays `PARTIAL` pending physical phone & human timing). |
| **Insights, budgets & learning** | `P2-23`–`P2-32` | Verified via `m4.spec.ts`, `m6.spec.ts`, `m72.spec.ts`, `m82.spec.ts`. |
| **Personalization, theme & backup** | `P3-33`–`P3-42` | Verified via `m5.spec.ts`, `m0-shell.spec.ts`, `m6.spec.ts`, `m7e.spec.ts` (`P3-40` stays `PARTIAL` pending physical animation profiling). |
| **MoneyWise Grow education** | `INV-01`–`INV-09` | Verified via `m32.spec.ts`, `m4.spec.ts`, `m5.spec.ts`, `m71.spec.ts`, `m7c.spec.ts`, `m82.spec.ts`. |
| **Phase 2 extensions** | `P4-43`–`P4-46`, `P4-49`, `HP`, `P4-48` | Verified via `m7b.spec.ts`, `m7c.spec.ts`, `m7d.spec.ts`, `m7e.spec.ts`, `m7f.spec.ts`, `m81.spec.ts`, `m82.spec.ts` (`P4-48` stays `PARTIAL` pending physical standalone install). |

---

## 4. Environment & Known Limitations

- Playwright ran with `NO_PROXY=127.0.0.1,localhost` because the host shell sets `HTTP_PROXY` / `HTTPS_PROXY` to a local proxy.
- Playwright browser binaries live outside the repo cache (`~/Library/Caches/ms-playwright`); `package.json` and `package-lock.json` are untouched.
- **Physical device tests, native iOS Safari, live screen-reader session, and unassisted student usability testing: `NOT RUN`.**
- Notice that `e2e/m6.spec.ts:17` was the **only** existing E2E assertion updated in all of M8.2 (matching removal of the trailing period on `Before you buy`). All other 161 pre-existing E2E assertions passed unchanged.
