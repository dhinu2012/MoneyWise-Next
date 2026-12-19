# MoneyWise — M8.2 Implementation Plan (Awaiting Approval)

**Date:** 19 December 2026  
**Status:** **STOPPED AT APPROVAL GATE.** No application code (`src/`, `index.html`, `public/`, `e2e/`, `package.json`, `reference/`) has been modified.  
**Prerequisites:** Participant approval of this plan, color palette, and screen direction before beginning implementation.

---

## 1. Non-Negotiable Engineering Protections

Before touching any component, lock these invariants:
- Preserve all **58 active capabilities** (`FEATURE_STATUS.csv`) and mandatory workflows **F1–F6**.
- **Zero changes** to `src/domain/` financial formulas, integer-paise arithmetic, reservation protection, confirmation rules, Zod schemas, storage format, or demo isolation.
- **Preserve `reference/` read-only** — implement refined tokens in `src/styles/tokens.css`.
- **Zero new runtime dependencies** — use semantic HTML, CSS, native APIs, and existing `motion` 15.0.2 / `gsap` 3.15.1 / `lucide-react` 1.91.0.
- **Do not** push, deploy, publish, reset, or switch branches without explicit participant authorization.
- Preserve existing **299 automated checks** (137 Vitest + 162 Playwright Chromium/WebKit) + M8.1 HTTP save fallback.

---

## 2. Prioritised Implementation Order

Grouped by **P0 (critical usability & defects)** → **P1 (high-value visual & interaction craft)** → **P2 (optional polish)**, sequenced screen-by-screen per M8.2 §11:

### Phase 1 — Foundations, Palette & P0 Defect Repairs
- **P0-A · Token layer & theme repair:** Create `src/styles/tokens.css` (imported by `src/styles/app.css`, keeping `reference/` untouched). Apply neutral Midnight & Lime Light/Dark colors, fix dark `--mw-hero` vs `--mw-surface` contrast separation, replace all 17 hardcoded hex literals in `Feedback.tsx`, `student.css`, `tracker.css`, add motion tokens. Update `index.html` `theme-color` if needed.
- **P0-B · Global focus, touch targets & a11y repairs:**
  - Fix full-screen blue outline on `<main>` (`AppShell.tsx`, `app.css`) while preserving crisp keyboard focus on headings/skip-link.
  - Fix `Paths.tsx` `aria-label` overriding `{hint}` text so screen readers announce hints.
  - Bump `← Back to Plan`, `All-time spending →`, and keypad `Done` to `≥44×44px`.
  - Fix `Dashboard.tsx:24` `slice(0,-5)` with `Intl.DateTimeFormat`.
  - Align `"reserved"` wording in `overview.ts:34` to `"saved"`.
  - Add lightweight layout-stable `Suspense` placeholders in `AppShell.tsx` to eliminate Settings/route pop-in.
- **P0-C · Responsive 768px tablet fix:** Align `.home-layout` and `.goal` grid breakpoints so `768px` has zero blank column.

### Phase 2 — Home & Empty First-Money Experience (Priority 1)
- **P0:** Merge `Welcome` banner and empty Balance card into one welcoming first-money hero with 1 primary CTA (`Add pocket money`) and quiet `Try fictional demo` link (eliminates 4× `₹0` and 4 lime slabs at 320px).
- **P1:** Refine populated Balance hero (one giant Lime figure `Available to spend`, quiet inline `Total / +Received / −Spent` row, inline `incl. loans` cue when `debtIn/debtOut > 0`).
- **P1:** Apply Lime Budget Rule (convert `Demo` bar to calm neutral pill; keep Lime on hero number + `Before you buy` signature pill + restrained active tab cue).
- **P1:** Remove duplicate progress bar from Home `Goal` card (keep crisp `GoalEmblem` ring + gap + date + `Add savings` visible above the fold on 390px).
- **P1:** Add clean `clamp()` fluid sizing (`V09`) to hero balance & page title (`P2`).

### Phase 3 — Quick Add (Priority 2)
- **P0:** Remove duplicate `₹0` readout above keypad; convert 24 bordered boxes into calm borderless tonal chips & keypad keys (`X01`); keep Save pinned & always reachable above keypad/IME; ensure `Done` ≥44px.
- **P0:** Reorder vertical flow: `Spent/Received` → huge amount → frequent category chips → compact optional pill row (`Today`, `Wallet`, `+ Note & label`, `Repeat`) → keypad → `Save ₹X`. (100% of fields preserved & discoverable.)
- **P1:** Add shared `Segmented` component using `motion` `layoutId` pill (`M03`) + refined tactile press feedback (`M01`) + brief post-commit checkmark flash on Save (`M05`, zero save delay).
- **P1:** Refine rounded input focus ring so no sharp blue double-border appears.

### Phase 4 — Before You Buy (Priority 3)
- **P0:** Auto-collapse keypad on Enter / `Done` / tap outside (with crisp price chip to reopen) so the verdict, goal progress bar, daily pace, `Save it instead` alternative, and `Record purchase` button fit cleanly in one 390px viewport.
- **P1:** Add quick preset delta chips (`+₹50`, `+₹100`, `+₹500`) for one-tap exploration; remove trailing period on heading; context-aware `← Back` (tracks entry from Home vs Plan); subtle crossfade/width transitions (`M09`) on verdict & goal bar.
- **P1:** Keep all financial warnings, debt/essential shortfall alerts, explicit reserve-release confirmations, and zero-mutation guarantee intact.

### Phase 5 — Plan & Intent Architecture (Priority 4)
- **P1:** Reorganize `Hub.tsx` (`#/plan`) into student-intent groups: **Active Goal**, **Before you buy**, **Your spending** (3 rows), **Explore & learn** (2 side-by-side cards: Grow & Wishlist), **Money records** (quiet secondary list). Suppress noisy `₹0 / ₹0` hints when empty.
- **P1:** Keep every secondary route (`#/goals`, `#/spending`, `#/feasibility`, `#/what-if`, `#/limits`, `#/forecast`, `#/wallets`, `#/debts`, `#/regular`, `#/wishlist`, `#/grow`) 100% intact and reachable.
- **P1:** Upgrade `Spending plan` (`#/spending`) from 3 stacked bars to 1 proportional stacked split bar + crisp legend + single `Edit plan` CTA.

### Phase 6 — Review & Personal Spending Story (Priority 5)
- **P1:** Reframe `Weekly` (`Review.tsx`) around 1 dynamic story headline + compact week comparison bars (avoid repeating same figure 3×) + single stacked `Needs / Wants / Unlabelled` bar + 1 contextual next-step CTA.
- **P2:** Subtle `layout` reflow (`M08`) on filter chips & active goals list.

### Phase 7 — Grow Interactive Learning Playground (Priority 6)
- **P1:** Upgrade `Grow.tsx` SVG chart with faint rupee/time axis labels, **shaded translucent gap fill** (gain vs loss zone between contribution and possible value), and interactive endpoint/cursor dot; replace bare `Monthly | Once` toggle with `Segmented` (`M03`); tint `Loss / Flat / Gain` selection semantically.
- **P1:** Upgrade `Forecast.tsx` SVG chart with faint zero baseline + axis ticks + `Segmented` horizon switch (`7 / 30 / 90 days`).
- **P1:** Restyle the 7 `Try an idea` educational topics into clean 2-col tonal cards. Keep `"Example only. You could lose money."` clearly beside results.

### Phase 8 — Remaining Experiences (Priority 7)
- **P1:** **History (`Activity.tsx`):** Omit redundant `Expense` word & `No wallet` default label; unify debt/transfer rows with icons & chevrons; add `M08` smooth chip dismissal.
- **P1:** **Settings (`AppShell.tsx`):** Replace `<fieldset>` legend + radio circles with crisp heading + `Segmented` (`System | Light | Dark`) control; add Sun ↔ Moon icon morph (`M11`) in header toggle; left-align section headers.
- **P1:** **My goals (`FinanceTools.tsx`):** Replace raw neon-green `<progress>` bar with styled `.track` bar; reduce nested gray-in-white boxes.
- **P1:** **My progress (`Habits.tsx`):** Replace dashed wireframe achievement boxes with smooth tonal tiles (earned accent ring + check vs soft locked silhouette); clarify HP source text; left-align `← Review`.
- **P2:** Concentric corner radius audit (`V06`) across all sheets & inner wells.

---

## 3. Potential Regressions & Mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| Existing Playwright selectors break after label/DOM updates (e.g., `Back to Plan`, `Expense ·`, `Appearance` radio names) | **High** | Keep semantic roles & accessible names stable where possible; update only intentionally changed copy assertions in E2E specs and log each change transparently. |
| Quick Add keypad/keyboard toggle breaks on mobile Safari or HTTP | **Med** | Leave `useMoneyKeys` inputMode/blur/focus logic untouched; test M8.1 HTTP save fallback + Escape isolation. |
| Dark hero/lime changes regress contrast on focus outlines | **Med** | Always apply `outline-offset: 2px` so Dark focus ring (`#D4F478`) stands outside Dark primary buttons over `#111512`. Run automated contrast check across all rendered pairs. |
| `layoutId` pill jumps on first render or resize | **Low** | Wrap in `MotionConfig reducedMotion="user"`; scope unique `layoutId` per control instance; recompute cleanly on viewport resize. |
| Initial JS bundle grows | **Low** | Zero new packages; reuse `motion/react` `m` (`LazyMotion` + `domAnimation`) already loaded. Compare `dist/` gzip before/after. |
| `Before you buy` keypad auto-collapse disrupts continuous typing | **Med** | Collapse **only** on explicit `Done`, `Enter`, or tapping outside / tapping outcome summary — never mid-keystroke while entering digits like `1000`. |

---

## 4. Verification Strategy (Post-Authorisation)

1. **Automated checks:** `npm run typecheck`, `npm run lint`, `npm test` (Vitest unit/integration), `npm run build`, `npm run test:e2e` (Playwright Chromium + WebKit — note WebKit binary must be installed or run where available; offline SW regression included).
2. **Fresh before/after visual suite:** Re-run baseline capture script on `320px`, `390px`, `768px`, `1440px` (Light & Dark, empty & demo) and compare side-by-side against `scratch/baseline/`.
3. **Measured metrics:** Word count, `₹` count, bordered boxes, touch targets `<44px`, fonts `<13px`, horizontal overflow, JS/CSS gzip delta, route focus outline, and WCAG contrast of actual rendered pairs.
4. **Honest 100-point Handbook Audit (§11.3):** Score only assessed domains using measured evidence; mark physical phone, native iOS Safari, live screen-reader session, and unassisted student usability tests as **`NOT RUN`** until performed by the participant.
5. **Post-implementation deliverables:**
   - `docs/M82_BEFORE_AFTER_REPORT.md`
   - `docs/M82_REGRESSION_REPORT.md`

---

## 5. Approval Gate — Please Confirm Before Code Changes

Please review the four M8.2 documents and confirm:
1. **Color direction:** Approve the proposed neutral Midnight & Lime palette (with darkened Light semantic text tokens and lifted Dark hero `#1D251F` + subtle rim)?
2. **Lime Budget Rule:** Approve switching the `Demo` banner from bright lime to a calm neutral pill so Lime stays reserved for the hero figure, `Before you buy`, and subtle active cues?
3. **Quick Add & Before You Buy flow:** Approve the borderless tonal keypad, collapsed optional pill row, and collapsible keypad in Before You Buy?
4. **Plan IA:** Approve grouping `Plan` by student intent (suppressing `₹0 / ₹0` hints while keeping all 58 capabilities and routes intact)?
5. **Scope & sequence:** Approve implementing Phases 1–8 in order (or request a smaller subset first, e.g., Phases 1–4 only)?

**Waiting for your approval before modifying any application code.**
