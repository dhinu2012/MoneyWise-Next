# MoneyWise — M8.2 Pattern Implementation Register

**Date:** 19 December 2026  
**Source handbook:** `DESIGN_HANDBOOK.md (external reference)` (v1.0, 89 entries).  
**Final disposition of every pattern evaluated in [M82_PATTERN_OPPORTUNITY_MATRIX.md](M82_PATTERN_OPPORTUNITY_MATRIX.md).**

---

## 1. Implemented Patterns

| Pattern ID | Name | Where implemented | Verified by |
|---|---|---|---|
| `D01` | Semantic design tokens | `src/styles/tokens.css`, 0 hardcoded hexes outside tokens (`Feedback.tsx`, `*.css`) | Hex grep audit + contrast math |
| `V02` / `V03` / `V04` / `V11` | Visual hierarchy, AA contrast, Dark mode surface separation, restrained depth | Lime Budget Rule, lifted Dark hero `#1E2720` + rim `#3B4B3F`, neutral `Demo` pill, paired text/fill semantic tokens | Visual review + `m0-shell`, `m5`, `m6` |
| `V06` / `V09` | Concentric radii & bounded fluid typography | `20/12/999px` scale, `clamp()` on hero balance & page titles, solid Grow curve (`clearProps`) | `320–1440px` captures + 2× zoom |
| `P03` / `E04` | Intent-based IA & progressive disclosure | Student-intent `Plan` groups (`Grow`/`Things I want` tiles, quiet `Money records`), Quick Add optional meta tucked below keypad | `m82.spec.ts`, `m31`, `m7b` |
| `P05` / `P10` | Plain actionable copy & locale-safe formatting | `Intl.DateTimeFormat` replacing `slice(0,-5)`, `"saved"` replacing `"reserved"`, omitted `"Expense · No wallet"` defaults on History, dropped period on `Before you buy` | `m82.spec.ts`, `m6.spec.ts` |
| `Q01` / `V10` | Accessible names & descriptions | `aria-label` + `aria-describedby` on `Paths.tsx` and `Grow.tsx` `TopicTile`; `htmlFor`/`id` on Quick Add amount; `role="progressbar"` on Home `GoalEmblem`, Budgets, Goals | Full Chromium & WebKit E2E |
| `Q02` / `V08` | Adaptive grid & content-driven layout | Fixed `768px` tablet blank column; 0 horizontal overflows across `320–1440px` | `m82.spec.ts` + final shot sweep |
| `Q03` | Generous touch targets (`≥44px`) | `Skip`, `← Back to Plan`, `All-time spending →`, keypad `Done`, category chips, preset chips, segmented pills | `m82.spec.ts` + DOM metrics |
| `Q04` | Mobile keyboard-aware editing | Collapsible keypad in `BeforeYouBuy`, pinned Quick Add Save above keypad/IME | `m71`, `m72`, `m81`, `m82` |
| `Q06` | Unobscured keyboard focus | Replaced full-viewport blue `<main>` outline with `3px` top inset accent bar; kept `<main>` focus target | `m0-shell`, `m82.spec.ts` |
| `E01` / `E02` | Unified state-specific empty Home | Merged duplicate `Welcome` box into single `₹0` hero card | `empty-home-320-dark` + `m5` |
| `E05` / `X06` | Decision-oriented hierarchy & truthful state | Inline `incl. +/−₹X loans` indicator, `Available ₹350 → ₹100` pill, `"Example only. You could lose money."` risk badge, `Suggested next step` card | `m82.spec.ts`, `m32`, `m71` |
| `E06` | Accessible responsive charts | Single proportional stacked split bar (`Spending plan`), stacked `Needs/Wants/Not labelled` bar (`Review`), shaded gain/loss polygon + axis ticks + cursor dot (`Grow`), area fill + baseline (`Forecast`) | `m82.spec.ts`, `m72`, `m7c` |
| `I02` / `M03` | Safe choice semantics & directional sliding pill | `src/app/Segmented.tsx` (pure CSS GPU `translateX` — 0 `domMax` bloat) on `Spent/Received`, `System/Light/Dark` native radios, `Monthly/Once`, `7/30/90 days`, `Include/Without expected money` | `m0-shell`, `m7c`, `m82` |
| `I09` / `I10` | Layout-stable lazy placeholders | `RoutePlaceholder` skeletons replacing `Suspense fallback={null}` | Visual capture check |
| `M01` / `M10` | Motion tokens & tactile press feedback | `--mw-motion-press/fast/select/panel/chart/celebrate`, keypad `scale(.95)`, buttons `scale(.975)`, full `prefers-reduced-motion` parity | `m7f` frame sample (`maxGap: 26ms`) |
| `M09` | Restrained semantic value transition | Subtle committed-value fade/slide on hero balance & verdict (never fake rolling ₹ counters) | `m7f`, `m82` |
| `M11` | State-preserving icon morph | Header Sun ↔ Moon crossfade/rotate morph | `m0-shell` + visual check |
| `X01` | Removed decorative border inflation | Quick Add boxes `24 → 5` (−79%), Before You Buy `18 → 7` (−61%), Goals raw `<progress>` removed, Progress dashed wireframe boxes removed | Before/after metrics & PNGs |

---

## 2. Deferred / Not Implemented in M8.2

| Pattern ID | Name | Reason |
|---|---|---|
| `M04` | Origin-aware anchored popover on desktop `Choice` | Current accessible `Sheet` works reliably on both desktop and mobile; anchored collision logic deferred as low priority (`6/10`). |
| `M07` | Cross-route View Transitions shared-element card expansion | Risk of WebKit/back-history edge cases exceeds task value (`5/10`). |
| `M08` | Animated FLIP layout reflow on History filter chips | Low impact for short lists; avoided unnecessary layout projection complexity. |

---

## 3. Explicitly Rejected Patterns

| Pattern ID | Reason rejected |
|---|---|
| `M02` | Elastic two-edge toggle — MoneyWise has no suitable standalone binary switches. |
| `M12` | Magnetic/spotlight hover — mobile-first app; distracting on financial controls. |
| `M13` | Dynamic Island status capsule — synchronous `localStorage` has no background sync job. |
| `I06` | Command palette (`Cmd+K`) — overkill for 4 primary routes and student audience. |
| `I12` | Optimistic UI hiding write errors — **rejected by gate** (truthful financial persistence). |
| `I18` | Swipe-only delete / drag-only reorder — **rejected by gate** (WCAG & accidental loss risk). |
| `C01`–`C05` | Scrollytelling, kinetic typography, 3D card tilt, WebGL scenes, shader transitions — high cost, motion/bundle bloat, zero student-finance benefit. |
| External UI/chart libs | `Recharts`, `shadcn/ui`, `Magic UI` — existing React + Motion + GSAP + Lucide + pure SVG cover 100% of needs cleanly. |
