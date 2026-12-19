# MoneyWise — UI/UX Design Research
Version 1.0 · 13 December 2026 · Secondary research and proposed creative direction

## 1. Objective and method
Design a student-first tracker with 50 approved Phase 1 capabilities (PRODUCT_SPEC.md v1.1), four primary destinations and one global Quick Add. Preserve explicit savings reservation, minimal entry, contextual intelligence and hybrid personality. Research official public product descriptions, design articles, calculator interfaces and accessibility guidance; derive patterns, do not copy screens, assets or branding. This is a qualitative desk review, not a hands-on comparative usability test, an award ranking or evidence of student preferences. Public examples may represent different product versions and markets. No user interviews or formal accessibility audit yet.

## 2. Source register and transferable findings
All sources consulted 13 Dec 2026. Findings in the middle column summarize documented patterns; the final column is our proposed adaptation.

| Reference and source | Observed/documented pattern | MoneyWise adaptation and boundary |
|---|---|---|
| Monzo Pots — https://monzo.com/features/pots | Separate spaces for budgeting | Display reserved savings, essential estimate and flexible money as distinct values; these are bookkeeping allocations, not bank accounts. |
| Monzo Trends — https://monzo.com/help/budgeting-overdrafts-savings/trends-spending-and-balance-web | Spending overviews by period and category | Compact category chart on Home, deeper review in Insights; no account aggregation. |
| Monzo home redesign research — https://monzo.com/blog/how-we-measured-change-aversion-with-our-new-home-screen | Redesign assessed through user feedback | Test first entry, finding goal and simulator before freezing design; no assumptions that a new layout is automatically better. |
| Revolut Money Management — https://www.revolut.com/en-IN/moneymanagement/ | Quick overview and deeper analytics, Pockets | Reveal details on demand; avoid product cross-selling and banking features. |
| Revolut analytics — https://help.revolut.com/en-IN/help/accounts/budgeting-and-analytics/how-can-i-see-my-spending-and-income-analytics/ | Own-pocket transfers excluded from spending | Reservations and hypothetical growth are not ledger expenses. |
| GoHenry learning — https://www.gohenry.com/uk/learn/ | Interactive learning, goals and spending insights for children | Contextual micro-lessons and optional Grow exploration; no card/account/parent surveillance. |
| Duolingo visual language — https://blog.duolingo.com/shape-language-duolingos-art-style/ | Consistent simplified art, playful shapes and animation | One recognizable original visual motif; small milestone feedback, not a clone or streak pressure. |
| Duolingo core tabs — https://blog.duolingo.com/core-tabs-redesign/ | Refinement of primary navigation and learning experience | Stable labeled destinations, avoid redundant screens and forced tutorials. |
| Linear design refresh (Mar 2026) — https://linear.app/now/behind-the-latest-design-refresh | Quiet supporting UI, consistent hierarchy, theme tokens | Restrained navigation, stable action positions, semantic tokens, keyboard-friendly desktop. |
| Groww SIP calculator — https://groww.in/calculators/sip-calculator?nocache=1 | Amount, duration and assumed return as calculator inputs | Editable numeric inputs plus sliders, contributions vs hypothetical gain/loss; no brokerage CTA. Use our stated month-end formula, not necessarily Groww's convention. |
| Apple HIG tab bars — https://developer.apple.com/design/human-interface-guidelines/tab-bars | Stable tab destinations with icons and labels | Four destinations on mobile and desktop; Add is an action, not a fifth page. |
| Apple HIG charts — https://developer.apple.com/design/human-interface-guidelines/charts | Plain-language takeaway and accessible chart details | Every chart has values/period/summary; no color-only communication. |
| NN/g usability heuristics — https://www.nngroup.com/articles/ten-usability-heuristics/ | Recognition, error recovery, control, consistency, minimalist design | Recent categories, labeled actions, editable defaults, undo, clear error states. |
| Material Design 3 bottom sheet guidance mirror — https://md3.io/components/bottom-sheet/accessibility/ | Accessible sheet interaction | Quick Add sheet with accessible dialog semantics, explicit close and focus restoration. |
| W3C WCAG 2.2 — https://www.w3.org/TR/WCAG22/ | Contrast, reflow, focus, keyboard and target-size criteria | Aim AA, 4.5:1 normal text, 3:1 large text and required UI boundaries, 320px reflow, project touch target 44px where possible. Test rather than claim compliance. |
| SEBI investment fundamentals — https://investor.sebi.gov.in/investment-thingsbeforeinv.html | Returns uncertain, risk and diversification matter | Show losses, assumptions and fictional outcomes, not recommendations. |
| SEBI scam awareness — https://investor.sebi.gov.in/spot-any-scam.html | Assured returns, pressure and opaque strategies are warning signs | Short scenario-based educational explanations and official resource link. |
| SEBI compounding — https://investor.sebi.gov.in/moneymatters-powerofcom.html | Compounding education | Show contribution versus change in value, with clear assumptions. |

## 3. Design synthesis: patterns to implement
- Stable four-section navigation; visible labeled Add action on all main screens. A mobile bottom bar and desktop rail/sidebar share labels, routes and selected state. No hover-only actions.
- Home answers current situation: all-time balance + received/spent, visible compact category chart, goal progress or setup, at most two primary insight cards; configured allowance and purchase shortcut, recent transactions. Avoid banking language and identical grids of competing cards. Show details on tap or explicit link. One primary CTA per context.
- Quick Add prioritizes amount, transaction type and category; default date today; optional details below. Recent category shortcuts prefill, never auto-save. Preserve draft during validation. Show success only after storage write. No animation delaying entry.
- Plan separates balance/allocations and provides primary goal and spending plan; shared simulator offers Purchase Impact and What-if. Grow appears as a secondary education link, not a navigation destination. No compulsory investment setup.
- Purchase Impact uses clear before/after comparison with signed amounts and warnings; if cost fits flexible spending, reserved progress remains unchanged. Show essential shortfall and reserve release independently. Record opens prefilled entry; explicit save required. Optional Spend/Save/Grow link does not pressure students.
- Insights ranks meaningful findings, includes time windows and explains arithmetic. Category breakdown and weekly review lead; patterns, education and achievements are secondary. No fabricated data or judgments based on sparse history.
- Grow: one initial screen, "Explore how money can grow", with three inputs (contribution, duration, hypothetical return), contribution and outcome summary, negative/zero/positive outcomes, concise chart and assumptions. Below, compact learning links for Start Early, Risk, Investment Types, Inflation, Diversification and Scam Awareness. Keep simulations isolated from real ledger. No financial-product sales CTA.
- Empty states teach the next action, not fake chart data. Show neutral zero balance, "Add pocket money", "Set a goal"; no mandatory user name. Demo clearly labeled and separate.
- Errors explain issue and next action, preserve drafts. Confirm destructive edits, reserve release, reset and restore; undo only per spec. No excessive modal layers.

## 4. Proposed creative direction — “Every Rupee Has a Future”
Hybrid identity: editorial financial clarity plus restrained playful learning. Calm, warm paper-like background, dark evergreen primary, soft mint tint, warm amber for educational cues; separate red for shortfall/error, not decorative. Dark mode uses dedicated semantic tokens. Use generous but efficient spacing; avoid neon, glassmorphism, gradients on every surface, generic SaaS landing hero, decorative 3D and competing cards. A single original seed-to-sprout motif for learning and goal milestones; never obscure information or infantilize the audience. All proposed, not yet approved or implemented.

Candidate light tokens (not final): canvas #F5F7F3, surface #FFFFFF, ink #172B23, secondary #50645A, evergreen #185C44, tint #DCEFE5, amber ink #80510E, amber background #FFF2D6, error #B42318, border #D8E1DB. Dark palette to be designed and checked separately. Decorative borders are not the only way to identify required controls; meaningful borders need 3:1 contrast with surroundings. Verify all actual foreground/background pairs. Use one open-license sans family supporting ₹ and tabular figures, e.g. Inter or system sans; confirm license and glyph support before choosing. Suggested amount 32–40px, page heading 24–28px, body 15–16px, secondary labels 13–14px; avoid tiny labels. 4/8px spacing system; restrained 12–16px radii; minimal shadows.

Motion proposal: 120–180ms press/hover feedback, 180–240ms panel transitions and subtle progress updates, 300–500ms optional milestone animation. Honor reduced-motion preference (instant or minimal); never animate ledger amounts in a way that obscures the result, never wait for motion before save. CSS first, optional library only if justified. No motion score claims or heavy WebGL.

## 5. Screen hierarchy (wireframe inputs, not final wireframes)
| Surface | Desktop | Mobile | Critical states |
|---|---|---|---|
| Home | Left navigation; main balance + planning row; chart and goal; insights and recent activity | Balance, Add, compact chart/goal, purchase shortcut, insights and recent activity in single column | Fresh empty, active goal, no goal, negative balance, demo, storage warning |
| Activity | Search/filter toolbar, table/list with amount and date, optional calendar | Search, filter sheet, date-grouped rows, tap for edit | No matches, empty, edit/delete/undo, reserve release confirmation |
| Quick Add | Compact accessible dialog, amount focused | Bottom sheet or full-height sheet with keyboard-safe save area | Invalid amount, future date, storage failure, optional details, unsaved draft |
| Plan | Goal + spending plan leading; purchase simulator, budgets, secondary tools | Goal and allowance cards, purchase CTA, grouped expandable tools, Grow | Missing plan, due/overdue/achieved, commitments exceed balance |
| Purchase Impact | Two-column before/after, optional next action | Stacked comparison, concise impact summary | No goal, cost beyond flexible funds/balance, reserve release, no mutation |
| Insights | Chart and ranked explanations, weekly review | Chart summary, ranked cards, expandable details | No expense, zero previous week, budget threshold, custom categories |
| Grow | Inputs and chart/result, optional lesson cards below | Contribution/time/rate fields, result and chart, lesson links | Negative/zero return, invalid input, small screen, no actual data needed |
| Settings | Simple grouped utilities | Grouped list | Theme, demo exit/reset, invalid restore, storage limitations |

## 6. Validation plan (not executed)
Recruit a small voluntary student usability sample with permission where applicable; use fictional fixtures only, no names/real finances. Test on laptop and actual phone. Ask students to add ₹30 snacks, find total balance, reserve ₹100, assess ₹250 purchase, explain goal progress, identify spending share and explore negative Grow returns. Record completion, time, errors, assistance and comprehension. Quick Add target ≤5s after familiarity, core navigation target 1–3 interactions excluding typing and exceptional confirmations. Check 320/375/768/desktop viewport, keyboard, focus restore, 200% zoom/reflow, screen-reader labels, chart textual alternative, light/dark contrast, reduced motion, mobile keyboard and no horizontal overflow. Check all 50 capability IDs against spec, F1–F6 on both devices. Never label target achieved without results. Judge demo should exercise core functionality before extras.

## 7. Decision and next gate
Recommended creative direction is proposed; participant approved only the hybrid personality, 50-feature scope and earlier product decisions. Next: approve or refine direction, create concrete desktop/mobile wireframes, choose final tokens and components, then architecture and vertical-slice implementation. Primary research, direct competitor app testing, formal audit, final palette/typography and code are pending. Do not delay core implementation for exhaustive moodboarding. Keep official rubric and Dec 18 internal readiness goal in view. Grow is optional in use and must not displace mandatory features or video time.
