# Approved interface handoff

## M7.1 · Current presentation

Use [the student screen map](M71_UX_REFINEMENT_PLAN.md) and [production comparisons](M71_BEFORE_AFTER_REPORT.md) for the current UI. Earlier terminology below is historical. Keep the prototype’s single price and dated goal. The consequence leads, including simultaneous shortfalls, with priority allocations and reconciliation in Money details. The investment comparison lives in Grow. A funded check can open an unsaved expense draft. A shortage cannot start that action. Home keeps totals and its category chart. My progress uses the theme’s foreground token on the badge. No visual changes to reference/.


Reference: `../reference/MoneyWise-Prototype-v1.3.html` (open in a browser; prototype only). Two supplied screenshots capture the approved purchase experience. Preserve Midnight & Lime, Quiet Intelligence, four destinations, global Quick Add, optional Grow and Light/Dark/System. Reuse layout ideas and tokens, not the prototype's state implementation. Build accessible React components; do not ship prototype data or placeholders as live production functionality.

## Before You Buy — binding presentation decisions
- Home/Plan shortcut opens a dedicated scene. One primary editable price field; optional label/category in a small expandable section. No Purchase/What-if tabs, side-by-side comparison dashboard, repeated preset rows or mandatory formula panels.
- Immediately show whether funds and commitments are covered, flexible money remaining or shortage. Below, show goal name, a single progress bar for hypothetical remaining reservation, amount released if any, date and days left (unchanged), daily required savings and change versus baseline. For no goal, offer setup; for achieved/today/overdue, show honest state.
- Show alternative: keeping the money could let the student reserve at most min(price, flexible funds, remaining goal gap); this is optional, not an automatic transfer. Show goal progress and pace if meaningful. For Grow, use at most min(price, flexible funds, Grow input limit) and clearly show any cap, independent negative/zero/positive scenarios with assumptions; do not imply unaffordable money can be invested.
- Category budget impact, if selected, is one short contextual line, with details on demand. Budget cap is not another reservation. Show existing shortfall separately from extra shortfall; do not say plans intact if already uncovered. For price above balance flag not funded; any other impact is conditional if recorded. Positive price required to record; zero may be a neutral preview; invalid input suppresses result.
- Expand See the numbers for actual/preview amounts, gap and assumptions; default is collapsed. Offer Log purchase via normal prefilled Quick Add with explicit save and release confirmation; Save for later stores only a wishlist entry. Dismiss preserves state.
- What-if Savings is a separate route/card in Plan with optional link from purchase scene; it supports daily/total and horizon as specified, not just the prototype's simple extra amount.

## Motion and design
Follow DESIGN_SYSTEM.md and MOTION_AND_ENGAGEMENT.md. In production, visual outcome first and underlying calculation details optional across all finance tools. Income coin/wallet motion, milestone and achievement animations run only on a successful committed event; no duplicate replay or penalty for spending. Header toggle persists global theme; system preference tracks changes. Use original SVG and accessible text; no Apple assets or branding.

## Prototype gaps to implement
Full production persistence, storage errors, category budget integration, goal/date edge cases, import/export, all Grow lessons, daily/total what-if, achievements, accessibility and full acceptance register. Prototype is not production test evidence. Screens outside the purchase redesign retain approved visual direction; adapt layout for real content and screen-reader/keyboard use.
