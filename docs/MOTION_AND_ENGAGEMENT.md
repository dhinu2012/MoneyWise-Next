# MoneyWise — Motion and engagement specification

Version 1.0 | 13 December 2026 | Phase 1 motion expansion; Phase 2 Habit Points proposal

## 1. Scope and precedence
User requested richer animations and motion graphics after approving prototype v1.3. Preserve Midnight & Lime, Quiet Intelligence, four primary destinations, minimal entry, explicit savings reservation, and goal-centred Before You Buy. This document elaborates P2-32, P3-38, P3-40, not additional Phase 1 feature IDs. Existing 50 Phase 1 capabilities remain unchanged. Numeric Habit Points (HP) are not present in PRODUCT_SPEC.md v1.1; they are a Phase 2 proposal, not an implementation requirement for Phase 1. The approved product specification governs financial behaviour. This addendum supersedes only conflicting motion duration guidance in DESIGN_SYSTEM.md for the optional event illustrations below; routine motion retains its original timing.

## 2. Libraries and ownership
- CSS/SVG: press feedback, focus, simple progress and icon transitions; original SVG artwork.
- Motion for React (`motion`, `motion/react`): primary React interaction engine; use MotionConfig reducedMotion="user", useReducedMotion for custom sequences; LazyMotion where useful. Do not install a second legacy framer-motion package. https://motion.dev/docs/react ; https://motion.dev/docs/react-accessibility ; https://motion.dev/docs/react-lazy-motion
- GSAP (`gsap`, `@gsap/react` if needed): optional dynamically loaded timeline for signature illustrations only, with scoped cleanup. No page-wide animation ownership, scroll hijack, or overlapping property ownership with Motion. https://github.com/greensock/GSAP ; https://gsap.com/standard-license
- Lottie (`lottie-web`): optional, only if original or appropriately licensed artwork warrants it; local assets, play once, dispose instances; no dependency required if SVG suffices. https://github.com/airbnb/lottie-web
- Recharts: charts, respecting reduced motion and immediate underlying values. Verify package versions, compatibility and licenses during architecture and initialization; disclose all actually used libraries and artwork in README. No paid API required.

## 3. Motion hierarchy
Routine: 120–240 ms, crisp and nonblocking. Meaningful event: approximately 350–650 ms. Rare milestone: up to 900 ms, only after committed successful event, skippable, never covers core actions. No mandatory sound, vibration, strobing, large parallax, infinite decorative loops or fake loading. Honor device reduced motion and optional in-app motion preference; reduced version uses immediate states and static icons/text (no confetti, particles, movement, scale or draw-on sequences). No animation changes actual money or causes duplicate writes.

| Event | Visual choreography | Timing / acceptance |
|---|---|---|
| Pocket money received | Small coin/rupee glyph arrives in wallet, short lime pulse, +₹ amount and saved confirmation; balance updates at commit | 450–650 ms; one sequence per explicit successful entry, no replay on reload, no blocking Quick Add; use original SVG |
| Expense saved | Checkmark draw and transaction row appears; unobtrusive neutral confirmation | 140–220 ms; no red punishment, no celebratory spending incentive |
| Savings reservation | Small token travels from flexible money toward goal, progress fills, milestone if newly earned | 350–600 ms; total unchanged; respect actual allocation; if milestone show one combined feedback event |
| Milestone 25/50/75/100% | Goal illustration blooms or receives a restrained burst and badge | 500–900 ms; historical award once per goal threshold, no replay from edit/reload, no layout shift |
| Before You Buy | Single goal-centred layout; goal bar, remaining spending and daily requirement respond together, impact label transitions when category changes | 160–220 ms; show values immediately; no additional comparison panels or forced investment step; slider drag never queues a timeline |
| What-if savings | Progress fill responds to changed hypothetical amount | 160–220 ms; never modifies ledger |
| Grow | Compound growth chart and separate contribution/return portions animate gently; negative scenarios equally visible | 180–240 ms; no misleading visual extrapolation, no trading reward |
| Weekly review | Comparison bars reveal once when relevant data is shown | 200–400 ms; readable immediately with text alternative; no fake data |
| Habit achievement | Small badge unlock with clear constructive action label | 450–650 ms; no repeat award, no leaderboard or guilt |
| Navigation, theme, sheet | Brief crossfade or transform; no full-screen cinematics | 120–220 ms; no layout shift, keyboard/focus preserved; theme readable from first paint |

## 4. Phase 2 — Habit Points (proposal)
HP means Habit Points, not cash, investment value or a health/life meter. Reward learning and reflection, not wealth, deposits, number of transactions, trading, foregoing essentials, or repeated clicks. Illustrative rewards: first completed transaction +10; first completed savings reservation +15; first purchase simulation with reflection +10; completed financial learning lesson +10 once per lesson; weekly review +20 once per defined review window. Values are proposed, not approved. Use stable event IDs, deduplication and capped eligibility, separate demo workspace, persistent local records, no spendable value, no penalties for missed days, no competitive ranking. Reconsider fairness of any event that requires money; offer equivalent no-money learning actions. Include optional badge progression in Insights, not a new primary destination. P4 only after Phase 1 release gates; no real-money gamification.

## 5. Engineering and QA gates
- Commit valid transaction / reservation and confirm persistence before success animation; if persistence fails, show accurate error rather than false celebration. Animate derived values, never store them as independent ledger totals.
- Rapid repeat input, undo, edit, deletion, navigation mid-animation, demo reset/import, theme changes, reload and React development double effects must not duplicate ledger actions or milestone awards. Clean up timers, SVG/GSAP timelines and optional player instances.
- Test all motion states at 320, 390, 768 and desktop widths, light/dark/system, keyboard and reduced motion. Record actual Safari/mobile results and browser performance. Aim for smooth 60 fps on capable devices; simplify on slower hardware, test interaction latency and compare bundle before/after optional libraries. No required frame-rate guarantee.
- Ensure icons, labels and screen-reader status messages convey outcome without animation or color. Actual amount and controls remain available immediately. No unnecessary animation downloads on initial load; no CDN asset dependency.
- No feature, animation or performance metric marked complete without evidence. Preserve prototype v1.3 as visual reference; these richer sequences are production additions and are not yet implemented.

## M7.2 event choreography

A successfully saved 100% goal milestone, confirmed completion or Habit Points level change can open the centre celebration. An original goal emblem rises from below and settles with a ring and brief radial strokes. Continue or Escape dismisses it. The message and action are immediate when reduced motion is requested. Refresh and restore do not trigger a celebration. A separate concise toast confirms ordinary income, expense and transfer operations after persistence. See the [production recordings](qa/m72/index.html).
