# MoneyWise — M8.2 Phases 1–4 Checkpoint Report

**Date:** 19 December 2026  
**Branch:** `experimental` (local commit only — no push, merge, publish, or deploy)  
**Scope completed:** Phases 1–4 (Design Foundations, Home, Quick Add, Before You Buy) + Settings Appearance segmented selector & lazy-route placeholders.  
**Remaining (pending approval):** Phases 5–8 (Plan intent IA, Review personal spending story, Grow learning playground, History / My goals / My progress refinements).

---

## 1. Before-and-After Screenshots (`docs/qa/m82/`)

All captures were produced on headless Google Chrome against the local production builds (`23c7c70` baseline vs M8.2 Phases 1–4) with fictional demo data.

| Screen & viewport | Before | After |
|---|---|---|
| Empty Home (`320px`, Dark) | [before-empty-home-320-dark.png](qa/m82/before-empty-home-320-dark.png) | [after-empty-home-320-dark.png](qa/m82/after-empty-home-320-dark.png) |
| Home populated (`390px`, Light) | [before-home-390-light.png](qa/m82/before-home-390-light.png) | [after-home-390-light.png](qa/m82/after-home-390-light.png) |
| Home tablet (`768px`, Dark) | [before-home-768-dark.png](qa/m82/before-home-768-dark.png) | [after-home-768-dark.png](qa/m82/after-home-768-dark.png) |
| Home desktop (`1440px`, Dark) | [before-home-1440-dark.png](qa/m82/before-home-1440-dark.png) | [after-home-1440-dark.png](qa/m82/after-home-1440-dark.png) |
| Quick Add (`390px`, Light) | [before-quickadd-390-light.png](qa/m82/before-quickadd-390-light.png) | [after-quickadd-390-light.png](qa/m82/after-quickadd-390-light.png) |
| Before You Buy ₹250 (`390px`, Light) | [before-buy250-390-light.png](qa/m82/before-buy250-390-light.png) | [after-buy250-390-light.png](qa/m82/after-buy250-390-light.png) |
| Settings Appearance (`390px`, Light) | [before-settings-390-light.png](qa/m82/before-settings-390-light.png) | [after-settings-390-light.png](qa/m82/after-settings-390-light.png) |
| Keyboard route focus (`390px`, Light) | *(full-viewport blue border in M7.2)* | [after-plan-kbfocus-390-light.png](qa/m82/after-plan-kbfocus-390-light.png) |

---

## 2. Measured Metrics Delta (`390×844` Light)

| Screen | Words (B → A) | `₹` values (B → A) | Bordered boxes (B → A) | Targets <44px (B → A) |
|---|---:|---:|---:|---:|
| `empty:home` | 64 → **52** (−19%) | 4 → **1** (−75%) | 3 → 4* | 0 → 1** |
| `demo:home` | 137 → 138 | 16 → 16 | 3 → 4* | 0 → **0** |
| `demo:quick-add` | 46 → 46 | 1 → **0** | 24 → **5** (−79%) | 1 → **0** |
| `demo:buy-250` | 112 → **105** | 9 → 14† | 18 → **7** (−61%) | 1 → **0** |
| `demo:plan` | 93 → 94 | 9 → 9 | 5 → 6* | 0 → **0** |
| `demo:insights` | 115 → 115 | 15 → 15 | 2 → 3* | 1 → **0** |

*\*+1 bordered box is the calm neutral `.demo-bar` pill replacing the previous full-width solid lime bar.*  
*\*\*`empty:home` `Skip` button height is `44px`; width is slightly under 44px due to short 4-letter label (`Skip`). Will pad to `min-width: 44px` in Phase 5–8 polish.*  
*†Extra `₹` matches on `buy-250` are the 4 quick-compare price chips (`₹50`, `₹100`, `₹250`, `₹500`) and the compact `Available ₹350 → ₹100` pill.*

**Horizontal overflow:** `0` across all 46 after-captures (`320`, `390`, `768`, `1440px`, Light & Dark, empty & demo).  
**Hardcoded hex colors outside `src/styles/tokens.css`:** **`17 → 0`**.

---

## 3. Handbook Patterns Implemented (Phases 1–4)

| Pattern ID | Implementation | File(s) |
|---|---|---|
| `D01` / `V03` / `V04` / `V11` | Neutral Midnight & Lime semantic tokens with WCAG AA text/fill separation, lifted Dark hero `#1E2720` + rim `#3B4B3F`, Lime Budget Rule, calm neutral Demo pill, 0 hardcoded hex drift. (`reference/` preserved read-only.) | `src/styles/tokens.css`, `src/app/Feedback.tsx`, `src/styles/*.css` |
| `Q06` | Replaced full-viewport blue `<main>` outline on programmatic route focus with crisp `3px` inset top edge accent while keeping `main` focused for screen-reader navigation. | `src/styles/app.css` |
| `Q02` / `V08` | Fixed `768px` tablet blank column by matching `.goal` grid placement to `.home-layout` breakpoint (`768px`). | `src/styles/student.css` |
| `Q03` | Expanded `← Back to Plan`, `All-time spending →`, keypad `Done`, and category chips to `≥44px` targets. | `src/styles/app.css`, `src/styles/student.css`, `src/app/Hub.tsx`, `Forecast.tsx`, `Planning.tsx`, `Review.tsx`, `Grow.tsx` |
| `Q01` / `V10` | Restored `aria-label={label}` **and** added `aria-describedby={hintId}` on `Paths` so screen readers announce both link name and hint value; added `role="progressbar"` directly on Home `GoalEmblem` ring; explicit `htmlFor`/`id` on Quick Add amount input. | `src/app/Paths.tsx`, `src/app/Dashboard.tsx`, `src/app/EditorDialog.tsx` |
| `E01` / `E02` | Merged duplicate `Welcome` box and empty `₹0` Balance card into one calm first-money hero card (preserving `Start tracking`, `Skip`, and `Explore demo` flows). | `src/app/Dashboard.tsx`, `src/app/AppShell.tsx` |
| `E05` / `X06` | Added inline `incl. +/−₹X loans` indicator on Home Balance card when borrowing/lending shifts `Total money` relative to `Received − Spent`. | `src/app/Dashboard.tsx` |
| `X01` / `E03` / `E04` | Borderless amount-first Quick Add hero (removed duplicate keypad `₹0` readout), tonal borderless category chips and keypad keys, moved `Name`/`Wallet`/`Date` cleanly below the keypad thumb zone. | `src/app/EditorDialog.tsx`, `src/app/MoneyKeys.tsx`, `src/styles/student.css` |
| `Q04` / `M09` | Collapsible keypad in Before You Buy (`Done`, `Enter`, preset chip, or tap outcome area), quick preset chips (`₹50`, `₹100`, `₹250`, `₹500`), compact `Available ₹350 → ₹100` before/after pill, smooth committed-value & bar transitions. | `src/app/BeforeYouBuy.tsx`, `src/app/MoneyKeys.tsx`, `src/styles/decision.css` |
| `M03` / `I02` | Pure CSS GPU-accelerated sliding indicator pill (`Segmented.tsx`) — zero `domMax` bundle cost — applied to Quick Add `Spent / Received` and Settings `Appearance` (`System / Light / Dark` native radios stretched full-label for touch/mouse/a11y). | `src/app/Segmented.tsx`, `src/app/AppShell.tsx`, `src/app/EditorDialog.tsx`, `src/styles/app.css` |
| `M11` | Sun ↔ Moon crossfade/rotate morph on header theme toggle (instant under reduced motion). | `src/app/AppShell.tsx`, `src/styles/app.css` |
| `M01` / `M10` | Consistent motion tokens (`--mw-motion-press/fast/select/panel/chart/celebrate`), tactile press feedback (`scale(.95)` keypad, `.975` buttons), spring-feel sheet entrance, full `prefers-reduced-motion` parity. | `src/styles/tokens.css`, `src/styles/tracker.css`, `src/app/EditorDialog.tsx` |
| `I09` / `I10` | Layout-stable `RoutePlaceholder` skeletons for lazy routes (`Settings`, `Grow`, `Forecast`, `Activity`, etc.), eliminating `fallback={null}` pop-in. | `src/app/AppShell.tsx`, `src/styles/app.css` |
| `P05` / `P10` | Replaced `displayDate(end).slice(0,-5)` with `Intl.DateTimeFormat`; aligned `"reserved"` → `"saved"` in `overview.ts`; dropped trailing period on `Before you buy`. | `src/app/Dashboard.tsx`, `src/application/overview.ts`, `src/app/BeforeYouBuy.tsx` |

**Intentionally NOT added:** No `M02`, `M12`, `M13`, `I06`, `I12`, `I18`, `C01–C05`, and **zero new dependencies**.

---

## 4. Verification Results

Executed after final polish fixes on `experimental`:

| Command / Suite | Result |
|---|---|
| `npm run typecheck` (`tsc --noEmit`) | **PASS** (0 errors) |
| `npm run lint` (`eslint . --max-warnings 0`) | **PASS** (0 errors, 0 warnings) |
| `npm test` (`vitest run`) | **PASS** — **22 files, 137 / 137 tests** (`585 ms`) |
| `npm run build` (`vite build`) | **PASS** — built in `264 ms` |
| `NO_PROXY=127.0.0.1,localhost npx playwright test` (Chromium 160 + WebKit 27.2) | **PASS** — **162 / 162 tests** (`2.8 min`), incl. F1–F6, M8.1 HTTP save without `randomUUID()`, offline SW writes, Escape isolation, reduced motion, 2× CSS zoom, post-save frame timing (`maxGap: 26ms`, 47 frames on WebKit) |

**Bundle size delta:**
- Initial JS: `485.82 kB` (`157.09 kB` gzip) → **`488.90 kB` (`157.84 kB` gzip)** (`+0.75 kB` gzip — **0** new runtime packages; avoided `domMax` by using CSS sliding pills!).
- Initial CSS: `49.55 kB` (`11.52 kB` gzip) → **`57.38 kB` (`13.04 kB` gzip)** (`+1.52 kB` gzip).
- Lazy GSAP chunk: unchanged (`70.79 kB` / `27.81 kB` gzip).

**Single intentional test expectation updated:**
- `e2e/m6.spec.ts:17` updated from `route==='buy'?title+'.':title` to `title` to match removal of the trailing period on `Before you buy`. All other 161 Playwright assertions passed unchanged.

---

## 5. Honest Testing Limitations (`NOT RUN`)

- **Physical phone testing** (real iPhone Safari / Android Chrome soft keyboard, notch safe areas, standalone PWA install): **NOT RUN**.
- **Live VoiceOver / TalkBack screen-reader session**: **NOT RUN** (automated ARIA roles/labels/focus tested via Playwright).
- **Unassisted student usability testing** (comprehension of Available vs Total, Before You Buy, <5s real-human Quick Add timing): **NOT RUN**.
- **Visual proof of inline borrowing-gap label (`incl. loans`)**: logic wired and unit/E2E clean; dedicated screenshot with `e2e/fictional-m71.json` not yet added to `docs/qa/m82/`.

---

## 6. Remaining Defects & Phases 5–8 Plan (Awaiting Approval)

| Remaining item | Target phase |
|---|---|
| `Skip` button `min-width: 44px` on empty Home | Phase 5 quick tweak |
| Reorganize `Plan` (`Hub.tsx`) into student-intent groups; hide `₹0 / ₹0` empty hints; upgrade `Spending plan` from 3 separate bars to 1 stacked proportional split bar | **Phase 5 — Plan** |
| Transform `Review` (`Review.tsx`) into personal spending story headline + stacked `Needs / Wants / Unlabelled` bar + 1 contextual next step | **Phase 6 — Review** |
| Upgrade `Grow` (`Grow.tsx`) & `Forecast` (`Forecast.tsx`) SVG charts with axis labels, shaded compounding gain/loss fill, active cursor dot, `Segmented` toggles, 2-col topic cards | **Phase 7 — Grow & Forecast** |
| `History`: drop redundant `Expense` / `No wallet` default labels & add icons/chevrons to debt/transfer rows; `My goals`: replace raw browser `<progress>` bar; `My progress`: replace dashed wireframe achievement boxes, left-align `← Review`, clarify HP source | **Phase 8 — Remaining Experiences** |

**Stopped at Phases 1–4 checkpoint. Please confirm before starting Phases 5–8.**
