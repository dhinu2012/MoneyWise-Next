# MoneyWise — M8.2 Handbook Pattern Opportunity Matrix

**Date:** 19 December 2026  
**Source handbook:** `DESIGN_HANDBOOK.md (external reference)` (v1.0, 89 entries: `P01–P10`, `V01–V12`, `D01–D04`, `I01–I18`, `E01–E10`, `M01–M13`, `C01–C05`, `Q01–Q11`, `X01–X06`).  
**Selection rule (§1.2):** Rejection gates override scores. Optional/showcase patterns are scored 0–2 on five factors (max **10**): **Benefit**, **Fit** (task frequency), **A11y** (accessibility/input fit), **Perf** (2 = low cost), **Maint** (2 = low maintenance). Prefer **≥7/10** with an observable task benefit. We do **not** treat pattern count as a success metric.

---

## 1. Applicable Baseline Patterns (Must Preserve / Repair)

| Handbook ID | Status in M8.2 baseline | Action in M8.2 |
|---|---|---|
| `P01–P05` | Partially met (`P05` jargon like `No wallet`, `reserved` vs `saved`; `P03` 12-link Plan menu) | Tighten copy, task-first Home, intent-grouped Plan |
| `P06–P09` | Mostly met (`P09` filter drafts work via `useDraft`; scroll restore exists) | Keep URL/draft sync and fix `← Back` source context on Buy |
| `P10` | Risk (`slice(0,-5)` date truncation in `Dashboard.tsx:24`) | Replace with `Intl.DateTimeFormat` options |
| `V01–V05` | Needs repair (lime overuse, `#202822` dark hero collision, 17 hardcoded hexes) | Refined semantic palette + surface hierarchy |
| `V07–V08`, `V10` | Needs repair (`768px` empty column, 24-box Quick Add, `Paths.tsx` `aria-label` hides hints) | Fix tablet grid, reduce borders, fix `Paths` accessible name |
| `D01–D04` | Needs repair (raw `<progress>`, inconsistent back links, hardcoded hexes) | Consolidate tokens & component variants |
| `I01–I04`, `I07–I08`, `I13–I17` | Strong foundation (post-commit persistence, undo, draft retention, offline) | Preserve; improve inline validation spacing & avoid layout jump |
| `E01`, `E05–E07` | Needs repair (duplicate empty Home, balance debt gap, Grow chart lacks axes/area) | Single empty state, debt note, upgraded Grow & Review visuals |
| `M01`, `M06` | Partially met (active scale exists; Motion handles interruption well) | Standardize press/spring tokens across controls |
| `Q01–Q08`, `Q10` | Strong foundation, 3 gaps (`<main>` blue outline, `18px` back links, `fallback={null}` pop-in) | Fix focus ring, hit targets ≥44px, layout-stable lazy fallbacks |
| `X01`, `X04`, `X06` | Triggered (`X01` Quick Add boxes & lime inflation; `X06` unexplained ₹60 balance gap) | Remove decorative borders, calm lime, explain borrowing gap |

---

## 2. Opportunity Matrix (Optional & Targeted Refinement Patterns)

| Existing problem | Screen / component | Handbook pattern | Proposed refinement | User benefit | Effort | Perf impact | A11y impact | Score (B/F/A/P/M) | Priority | Decision |
|---|---|---|---|---|---|---|---|---:|---|---|
| **Full-viewport blue focus outline on `<main>` after keyboard nav** | `AppShell.tsx`, `app.css` | `Q06` (baseline repair) | Remove distracting full-page border on `<main>` when focus lands programmatically after route change; focus the route `<h1>` cleanly or use subtle unobtrusive skip-link target cue. | Eliminates broken-looking blue box around whole app for keyboard users | S | None | Positive (clearer heading announcement) | Baseline | **P0** | **Implement** |
| **Wasted right half of screen at 768px tablet portrait** | `Home` (`student.css`, `tracker.css`) | `Q02` (baseline repair) | Align `.home-layout` 2-column grid breakpoint with `.goal` placement (`768px` or `860px` consistently) so Balance and Goal sit cleanly side-by-side or full-width. | Balanced tablet layout with zero dead void | S | None | Positive (logical reading order) | Baseline | **P0** | **Implement** |
| **Keypad covers verdict & goal impact in Before You Buy on 390px** | `BeforeYouBuy.tsx`, `MoneyKeys.tsx` | `Q04` / `E04` | Add compact/collapsible keypad behavior (collapse on Enter/`Check impact`/outside tap; show crisp inline price chip to reopen) plus quick preset delta chips (`+₹50`, `+₹100`, `+₹500`) when needed. | Live verdict, goal bar, daily pace & alternative visible immediately | M | Low (CSS only) | Positive (focus returns to price/summary) | **2/2/2/2/1 = 9/10** | **P0** | **Implement** |
| **Quick Add has 24 bordered boxes & duplicate `₹0` readout** | `EditorDialog.tsx`, `MoneyKeys.tsx` | `X01` / `E03` / `E04` | Amount-first borderless hero display (drop duplicate keypad readout), tonal borderless keypad keys, move `Wallet`/`Date`/`Name` to compact pill row under categories, preserve all fields & instant Save access. | Calmer, faster thumb entry with zero lost functionality | M | Low (fewer paint borders) | Positive (clearer focus, `Done` ≥44px) | **2/2/2/2/1 = 9/10** | **P0** | **Implement** |
| **Duplicate empty states on fresh Home (4 `₹0`s, 4 lime CTAs)** | `Welcome.tsx`, `Dashboard.tsx` | `E01` / `E02` | Merge `Welcome` banner and empty Balance card into one welcoming first-money card with a single primary CTA (`Add pocket money`), quiet secondary (`Try demo`), and compact goal preview. | Instant clarity for brand-new students | S | None | Positive (cleaner heading/CTA order) | **2/1/2/2/2 = 9/10** | **P0** | **Implement** |
| **Active tab & segmented control snap abruptly** | `AppShell.tsx` nav, `EditorDialog` Spent/Received, `Settings` Appearance, `Forecast` horizon | `M03` — Directional liquid tab indicator | Shared `layoutId` pill highlight (using existing `motion/react`) on segmented controls (`Spent/Received`, `System/Light/Dark`, `7/30/90 days`, `Monthly/Once`). Simple instant fill under reduced motion. | Clear spatial continuity & tactile craft without delaying clicks | S | Low (transform only) | Neutral/Positive (independent of ARIA state) | **1/2/2/2/2 = 9/10** | **P1** | **Implement** |
| **Radio boxes in Appearance settings look dated** | `AppShell.tsx` `AppearanceSettings` | `I02` / `M03` / `D02` | Replace `<fieldset>` legend + radio circles with clean heading + 3-way segmented control (`System`, `Light`, `Dark`) preserving native radio semantics underneath. | Modern, unified theme selector | S | None | Positive (native radio + clear focus) | **1/1/2/2/2 = 8/10** | **P1** | **Implement** |
| **Theme switch flips harshly with no polish** | `AppShell.tsx` header toggle | `M11` — State-preserving icon morph | Crossfade/rotate Sun ↔ Moon icon (`180ms`, CSS transform/opacity) while keeping smooth background/color transition (`150ms`), zero page flash, instant under reduced motion. | Polished, calming feedback when switching Light/Dark | S | Very low (opacity/transform) | Neutral (label updates immediately) | **1/1/2/2/2 = 8/10** | **P1** | **Implement** |
| **Buttons give uniform scale(.98) without depth hierarchy** | `tracker.css`, `MoneyKeys.tsx` | `M01` — Immediate press feedback | Keep hit boxes stationary; tune tactile press states (color shift + subtle `scale(.97)` on keypad keys, `scale(.985)` on CTAs, instant color shift on reduced motion). | Responsive, calculator-like feel in Quick Add | S | None | Positive (stationary hit box) | **1/2/2/2/2 = 9/10** | **P1** | **Implement** |
| **Price & goal changes jump instantaneously in Before You Buy** | `BeforeYouBuy.tsx` | `M09` — Semantic number transition (restrained) | Crossfade/subtle slide (`140ms`) on verdict outcome and smoothly animate goal progress bar width & remaining-money split bar. **Never** roll through fake intermediate ₹ ledger totals. | Cause-and-effect clarity as price changes | S | Low (width/opacity) | Positive (SR reads final true value once) | **2/2/2/2/2 = 10/10** | **P1** | **Implement** |
| **Save confirmation feels abrupt on keypad/button** | `EditorDialog.tsx` | `M05` — Button-to-success transition (lightweight) | Brief post-persistence checkmark flash (`≤180ms`) on Save or immediate toast transition; **only after `localStorage` commit succeeds**. Zero artificial delay blocking modal close. | Clear tactile confidence that money was saved | S | None | Positive (status message announced politely) | **1/2/2/2/1 = 8/10** | **P1** | **Implement** |
| **Filters/category list jump on History & Spending Plan** | `Activity.tsx`, `Hub.tsx` | `M08` — Anchored layout reflow (FLIP) | Only for small filtered chip row & active goal priority list via `motion` `layout` (`<20` items). Skip on full long transaction histories. | Smooth spatial tracking when chips clear or goal priority swaps | S | Low (bounded list) | Neutral (DOM order authoritative) | **1/1/2/2/1 = 7/10** | **P1** | **Implement** |
| **Settings & lazy routes flash empty (`fallback={null}`)** | `AppShell.tsx` | `I09` / `I10` — Layout-stable skeleton | Lightweight static/soft-pulse shape placeholder matching height for lazy routes (`Settings`, `Grow`, `Forecast`, `Activity`, `Plan`), avoiding abrupt pop-in. | Perceived stability & no sudden layout shift | S | Very low (CSS only) | Positive (`aria-busy` / polite status) | **1/1/2/2/2 = 8/10** | **P1** | **Implement** |
| **Grow & Forecast charts feel stark / technical** | `Grow.tsx`, `Forecast.tsx` | `E06` — Accessible responsive charts | Add faint Y/X labels, translucent area fill showing compounding *gain/loss gap* between contribution & value, active scrubber dot, and zero-baseline emphasis on Forecast. | Visual storytelling instead of bare two-line plot | M | Low (pure SVG) | Positive (full keyboard scrubbing + text readout) | **2/1/2/2/2 = 9/10** | **P1** | **Implement** |
| **Plan feels like a 12-item settings menu** | `Hub.tsx` | `P03` / `E04` | Reorganize Plan into intent-driven visual groups (`Your goal`, `Plan your week`, `Money & records`, `Learn & explore`), suppress `₹0 / ₹0` empty hints, combine redundant goal entry points visually without removing routes. | Calm student workspace, fewer simultaneous choices | M | None | Positive (clear headings & fixed `Paths` `aria-label`) | **2/2/2/2/1 = 9/10** | **P1** | **Implement** |
| **Review repeats the same numbers across bars, lines & copy** | `Review.tsx`, `Hub.tsx` | `E05` / `E06` | Single personal-story headline (`₹675 spent · ₹345 on Food & snacks`), compact visual week-vs-prior comparison, horizontal stacked `Needs / Wants / Unlabelled` bar, one next step. | Reads like a friendly weekly recap, not a spreadsheet | M | None | Positive (clear text summary + bars) | **2/1/2/2/2 = 9/10** | **P1** | **Implement** |
| **Consistent motion timing across components** | `design-tokens.css`, `app.css`, `motion` | `M10` — Coherent motion tokens | Standardize `--mw-motion-press` (`110ms`), `--mw-motion-select` (`160ms`), `--mw-motion-panel` (`200ms`), `--mw-motion-chart` (`240ms`), `--mw-motion-celebrate` (`550ms`), `--mw-spring` config. | Unified calm physical feel everywhere | S | None | Positive (one reduced-motion override) | **1/2/2/2/2 = 9/10** | **P1** | **Implement** |
| **Unified icon & subtle radius nesting** | `tracker.css`, `student.css`, `decision.css` | `V06` — Optical alignment & concentric radii | Standardize inner radius = `max(0, outer - padding)` across nested surfaces (e.g., card `16px` / inner `10px–12px` / pill `999px`) and align icons optically in Goal/History rows. | Cohesive handcrafted geometry | S | None | Neutral | **1/1/2/2/2 = 8/10** | **P2** | **Implement** |
| **Fluid display typography without jumpy breakpoints** | `design-tokens.css` | `V09` — Bounded fluid typography | Apply `clamp()` with `rem` bounds only to hero balance and page title (`clamp(2.25rem, 5vw, 3.1rem)`). Keep body/labels fixed `rem` for zoom predictability. | Smoother scale from 320px to 1440px | S | None | Neutral/Positive (preserves zoom) | **1/1/2/2/2 = 8/10** | **P2** | **Implement** |
| **Origin-aware reveal on Choice/filter popovers (desktop)** | `Choice.tsx` | `M04` — Origin-aware anchored menu | On desktop (`≥768px`), consider anchored popover feel near trigger instead of centered bottom sheet (keep accessible sheet on mobile). | Feels lighter and connected to control on desktop | M | Low | Requires careful APG/focus testing | **1/1/1/2/1 = 6/10** | **P2** | **Defer** |
| **Card-to-detail shared-element expansion** | `Activity.tsx` → edit dialog, `Plan` → `Goals` | `M07` — Shared-element continuity | Cross-route View Transitions API for History row / Goal card expansion. | Nice continuity, not essential | M | Low-Med | Risk of duplicate/focus glitch on older WebKit | **1/1/1/1/1 = 5/10** | **P2** | **Defer** |
| **Elastic two-edge toggle stretch** | Settings / toggles | `M02` — Elastic two-edge toggle | Squash/stretch switch knob for boolean toggles. | Minimal fit: MoneyWise has almost no on/off switches | S | Low | Neutral | **0/0/2/2/1 = 5/10** | — | **Reject** |
| **Bounded pointer-responsive / magnetic hover** | Home cards / buttons | `M12` — Magnetic / spotlight hover | Pointer-following highlights or magnetic nudge on buttons. | Mobile-first student app; distracting on financial controls | S | Med | Coarse-pointer irrelevant | **0/0/1/1/1 = 3/10** | — | **Reject** |
| **Persistent Dynamic Island-style status capsule** | Global shell | `M13` — Contextual status capsule | Floating capsule pill tracking ongoing background tasks. | No long-running background sync exists (localStorage is synchronous) | M | Low | Risk of obscuring sticky nav/focus | **0/0/1/2/1 = 4/10** | — | **Reject** |
| **Command palette (`Cmd+K`)** | Global shell | `I06` — Command palette | Searchable command overlay for all routes. | Only 4 primary tabs; students don't use developer shortcuts | M | Low | Extra modal complexity | **0/0/1/2/1 = 4/10** | — | **Reject** |
| **Scrollytelling chapters for Grow lessons** | `Grow.tsx` | `C01` — Native-scroll narrative | Scroll-driven sticky chapter animations. | Slows direct interactive calculator exploration | L | Med | Higher reduced-motion burden | **1/0/1/1/0 = 3/10** | — | **Reject** |
| **Kinetic letter-by-letter typography** | Headings / hero | `C02` — Kinetic typography | Masked word/character reveals on balances/titles. | Delays reading urgent financial numbers (`X04`) | S | Low | Hurts screen readers & scan speed | **0/0/0/2/1 = 3/10** | — | **Reject** |
| **Parallax / 3D card tilt on Balance card** | `Home` Balance hero | `C03` — Perspective tilt | Bank-card tilt effect reacting to mouse/scroll. | Feels gimmicky; mimics fake bank card (explicitly rejected by `DESIGN_SYSTEM.md`) | S | Med | Motion sickness / distracting | **0/0/0/1/1 = 2/10** | — | **Reject** |
| **3D scenes / WebGL / exploded views** | Anywhere | `C04` — Interactive 3D | Three.js/R3F coins or piggy bank. | Massive bundle cost, zero student-finance need (`X05`) | XL | Very high | Poor mobile/battery/AT | **0/0/0/0/0 = 0/10** | — | **Reject** |
| **Shader distortion / cinematic transitions** | Route changes | `C05` — Shader handoff | GPU transitions between tabs. | Blocks core navigation, adds GPU loop (`X04`, `X05`) | L | Very high | Motion safety risk | **0/0/0/0/0 = 0/10** | — | **Reject** |
| **Optimistic UI hiding storage failures** | `useTracker.ts` | `I12` — Optimistic UI | Showing saved immediately before `localStorage` confirms. | **Violates rejection gate** (truthful financial persistence) | — | — | Unsafe | **Rejected (gate)** | — | **Reject** |
| **Swipe-only row delete / drag-only priority reorder** | `Activity`, `Goals` | `I18` — Direct manipulation without alt | Swipe to delete transaction without visible action. | **Violates rejection gate** (`X03`, accidental deletion risk) | — | — | Fails WCAG 2.2 | **Rejected (gate)** | — | **Reject** |

---

## 3. Detailed 7-Point Rationale for Core Selected Patterns

1. **Before You Buy Collapsible Keypad & Preset Delta (`Q04`, `E04`, `M09`)**
   - *User problem:* Open keypad covers the impact verdict on 390px screens (`buy-price-250-390-light-view.png`).
   - *Pattern IDs:* `Q04`, `E04`, `M09`.
   - *Why appropriate:* Lets students type a price and immediately see the cause-and-effect outcome without scrolling past a giant keypad.
   - *Where:* `src/app/BeforeYouBuy.tsx` & `src/app/MoneyKeys.tsx`.
   - *Expected user benefit:* Faster, clearer purchase checks in one mobile viewport.
   - *A11y / perf implications:* Stationary live region announces settled outcome once; zero invented intermediate numbers; CSS-only collapse.
   - *Verification:* Playwright `320px` and `390px` assertions that outcome + goal bar are visible in first viewport after closing/applying keypad, plus reduced-motion check.

2. **Quick Add Borderless Amount-First Hierarchy (`X01`, `E03`, `M01`, `M05`)**
   - *User problem:* 24 bordered boxes and duplicate `₹0` readout create visual noise (`quick-add-default-390-light-view.png`).
   - *Pattern IDs:* `X01`, `E03`, `M01`, `M05`.
   - *Why appropriate:* Calculator-inspired open keypad makes daily pocket-money logging effortless in <5s.
   - *Where:* `src/app/EditorDialog.tsx`, `src/app/MoneyKeys.tsx`, `src/styles/student.css`.
   - *Expected user benefit:* Calm entry sheet, fewer competing borders, clear primary Save action above keypad/IME.
   - *A11y / perf implications:* `Done` expanded to `≥44×44px`; focus ring respects rounded container; fewer CSS borders reduce visual clutter; Save never delayed for animation.
   - *Verification:* Playwright Chromium + WebKit save/edit/cancel/keyboard-fallback/Escape tests + M8.1 HTTP fallback test.

3. **Directional Segmented Pill (`M03`, `I02`)**
   - *User problem:* Mode switches (`Spent / Received`, `System / Light / Dark`, `7 / 30 / 90 days`, `Monthly / Once`) jump abruptly.
   - *Pattern IDs:* `M03`, `I02`.
   - *Why appropriate:* Uses already-installed `motion/react` `layoutId` for subtle physical continuity across peer options.
   - *Where:* Shared small `Segmented` primitive used in `AppShell.tsx` (Settings Appearance), `EditorDialog.tsx`, `Grow.tsx`, `Forecast.tsx`.
   - *Expected user benefit:* Tactile, modern responsiveness that signals immediate vs draft state cleanly.
   - *A11y / perf implications:* Transform-only (`<180ms`), zero impact on underlying radio/button ARIA semantics; instant swap under `prefers-reduced-motion`.
   - *Verification:* Rapid repeat clicks stop on final option; reduced-motion test confirms instant placement.

4. **Upgraded SVG Data Storytelling (`E05`, `E06`)**
   - *User problem:* Grow curve lacks axis labels and shaded gap area; Review repeats metrics across bars/prose; Spending Plan shows 3 separate bars instead of 1 proportional split.
   - *Pattern IDs:* `E05`, `E06`.
   - *Why appropriate:* Visual comparisons answer student questions faster than paragraphs, using zero extra charting dependencies (pure SVG).
   - *Where:* `src/app/Grow.tsx`, `src/app/Review.tsx`, `src/app/Hub.tsx`, `src/app/Dashboard.tsx`.
   - *Expected user benefit:* Students instantly see compounding *difference* (gain or loss), spending split, and weekly story at a glance.
   - *A11y / perf implications:* Pure SVG with `role="img"`, keyboard arrow exploration, exact numeric text readouts, non-color dashed/solid strokes.
   - *Verification:* Keyboard ArrowLeft/ArrowRight readout test, negative-rate loss test, zero-data empty state check.

5. **Intent-Based Plan IA & `Paths` Accessible Name Fix (`P03`, `E04`, `Q01`)**
   - *User problem:* `Plan` exposes 12 flat links with confusing overlaps and `aria-label` strips hint values from screen readers.
   - *Pattern IDs:* `P03`, `E04`, `Q01`.
   - *Why appropriate:* Groups MoneyWise's 58 capabilities into human intentions without removing any feature or route.
   - *Where:* `src/app/Hub.tsx`, `src/app/Paths.tsx`.
   - *Expected user benefit:* Faster discovery of Goals, Before You Buy, Spending Plan, and Grow; screen readers hear hints (`₹50/day`, `₹900`).
   - *A11y / perf implications:* Zero runtime cost; removes broken `aria-label` override.
   - *Verification:* Route accessibility test verifying link names include label + hint; all 58 `FEATURE_STATUS.csv` entry paths remain reachable.

6. **Layout-Stable Lazy Fallbacks (`I09`, `I10`)**
   - *User problem:* `Suspense fallback={null}` left Settings missing `Custom categories` and `My records` at 250ms in baseline capture.
   - *Pattern IDs:* `I09`, `I10`.
   - *Why appropriate:* Reserves predictable height during dynamic import resolution without blocking navigation.
   - *Where:* `src/app/AppShell.tsx`.
   - *Expected user benefit:* No sudden layout pop-in or missing controls on first visit.
   - *A11y / perf implications:* Static subtle surface block under reduced motion; polite `aria-busy` region.
   - *Verification:* Throttled Playwright load test verifying no CLS jump on Settings/Plan/Grow.

7. **Coherent Palette & Focus Repair (`V02`, `V03`, `V04`, `D01`, `Q06`)**
   - *User problem:* Olive-tinted surfaces, dark hero matching surface (`1.00:1`), 4 competing lime blocks, 17 hardcoded hexes, and full-screen blue `<main>` outline.
   - *Pattern IDs:* `V02`, `V03`, `V04`, `D01`, `Q06`.
   - *Why appropriate:* Restores calm Midnight & Lime craft while passing WCAG AA on every real semantic foreground/background pair.
   - *Where:* `reference/design-tokens.css` (or M8.2 token layer in `src/styles/tokens.css` preserving `reference/` read-only!), `src/styles/*.css`, `src/app/Feedback.tsx`, `src/app/AppShell.tsx`.
   - *Expected user benefit:* Crisp hierarchy, unmistakable hero contrast in Dark mode, calm accent discipline.
   - *A11y / perf implications:* Verified AA ≥4.5:1 normal text and ≥3:1 UI boundaries in both modes; removes hardcoded drift.
   - *Verification:* Automated contrast audit + keyboard navigation focus screenshot check.

---

## 4. Summary of Deliberately Rejected Patterns

- `M02` Elastic two-edge toggle (too few binary switches to justify physics)
- `M12` Magnetic/spotlight hover effects (mobile-first app; distracting on financial controls)
- `M13` Dynamic Island-style status capsule (synchronous localStorage has no background sync job)
- `I06` Command palette (`Cmd+K` overkill for 4 primary routes and student audience)
- `I12` Optimistic UI masking storage failure (violates financial persistence integrity)
- `I18` Swipe-only / drag-only essential actions (fails WCAG 2.2 & accidental-delete safety)
- `C01` Scrollytelling chapters (slows interactive Grow tools)
- `C02` Kinetic letter-by-letter typography (delays scanning financial figures)
- `C03` 3D card perspective tilt / parallax (gimmicky, mimics fake bank cards)
- `C04` WebGL / Three.js 3D scenes (heavy bundle, zero finance benefit)
- `C05` Shader distortion transitions (GPU bloat, blocks core flows)
- New libraries (`Recharts`, `shadcn/ui`, `Magic UI`, extra icon packs) — existing React + Motion + GSAP + Lucide + pure SVG cover 100% of needs.
