# Decision log — engineering handoff

## 15 December 2026 · Final M7.1 presentation pass

The participant authorized one targeted pass and a local checkpoint on codex/phase-2 after verification. Preserve 52942a5, the M7 baseline and main. This authority ends before M7.2.

- Keep full category names and IDs in saved data. Quick Add uses concise built-in labels when unambiguous. General displays as No wallet. Export fields remain stable.
- Isolate the native breakdown sheet from hero colour inheritance. Check dialog and chart colours in both themes. Keep focus indicators.
- Use one timeline for Grow with exact values and custom return available together. Keep risks, timing and exclusions visible. Preserve all lessons and require the practice result before capture.
- Use existing achievement events for the illustrated collection. No new awards or changes to points. Accept the additional mobile scroll for four explicit earned states pending participant observation.
- Use the [production evidence](M71_FINAL_POLISH_REPORT.md) for this pass. Preserve the earlier report as history and record physical verification separately.

## 15 December 2026 · M7.1 only

Participant authorized continuous A–E checkpoints on codex/phase-2 from 87336e8. Preserve main 2411136, M7, 58 capabilities, English-only UI, six competition flows and existing formulas. No authority for later work, merge or publication. Chose History and Review on compatible routes, Money ahead, and Unsorted for the existing general wallet. Retain ordinary Add with today's date and explicit save. Use focused destinations, browser modal dialogs, and a capped purchase-to-Grow handoff. Keep simulations and History filters in temporary page memory and clear them on workspace switches. In Money ahead, require an explicit separate-payment choice on a date with scheduled incoming money. Upcoming costs are still entered manually. Only the student knows whether two costs are the same. Keep the four manual criteria open.


Approved in participant discussion on 13 Dec 2026: D01 42 P0–P3 then D02 Grow INV-01–08 (50 Phase 1); D03 explicit reservation; D04 hybrid personality; D05 minimal entry; D06 contextual intelligence; D07 Midnight & Lime; D08 Apple-inspired adaptation + global dark/light switch; D09 prototype v1.3 goal-centred Before You Buy, What-if separate, visual outcomes over formulas; D10 richer motion in Phase 1, existing milestones/achievements retained; numeric Habit Points in Phase 2 (proposed values not approved).

Handoff reconciliation (assistant, 13 Dec): copies of PRODUCT_SPEC, INFORMATION_ARCHITECTURE, USER_JOURNEYS, UX_REQUIREMENTS and DESIGN_SYSTEM revised to v1.2 where relevant; replace earlier shared simulator/tabs/side-by-side layout with approved v1.3 presentation, preserve IDs and financial requirements. DESIGN_HANDOFF.md records category budget gap, Grow cap, wishlist, actual vs hypothetical. Earlier DESIGN_RESEARCH.md and DESIGN_PHILOSOPHY.md retained as historical/reference. Original files outside handoff preserved. No changed scope. Theme device-level preference shared across workspaces is a proposed engineering decision; normal ledger remains isolated. Source checksums stored in SOURCE_MANIFEST.txt.

Proposed architecture defaults for participant review: D11 React19/Vite/TS/Node24/npm and selected stack (exact versions not installed); D12 hash routes for static hosting; D13 explicit storage adapter with revision guard, single active editing tab, schema v1 and separate theme key; D14 bounds on amount/label/horizon/import size and 8-second undo; D15 GSAP lazy optional, Lottie deferred; D16 hosting eligibility check and GitHub Pages fallback; D17 independent QA gates with feature matrix, optional P4 only after Phase 1 stable. All are reversible engineering defaults not organizer mandates. Record actual implementation and any changes after review. No new account or public release authorized by this document.

| New decision | Date | Proposed/approved | Reason | Impact/test | Owner |
|---|---|---|---|---|---|
| D18. Bootstrap the current workspace with the pinned M0 stack | 13 Dec 2026 | Implemented for M0 | The Git directory was empty of commits and the workspace had no source files. React 19, Vite 8, compatible TypeScript 6.0, Tailwind 4 and one icon library cover this slice. | Exact npm lock, strict peers and tool evidence recorded. Node 26 and npm 11 already available. | Codex under M0 authorization |
| D19. Use native hash routing and a pre-render appearance read | 13 Dec 2026 | Implemented for M0 | The four primary screens and Settings need direct links and browser history on a static host. A head script reads the device key before CSS renders the selected appearance. | Production smoke covers fallback, history, keyboard, reload, OS changes and blocked storage. The reference CSS is bundled as tokens. | Codex under M0 authorization |
| D20. Keep Quick Add disabled in the empty shell | 13 Dec 2026 | Implemented for M0 | The action has a place in the layout ahead of the transaction workflow. | The preview confirms the disabled action, empty UI and no financial writes. M2/M3 own its behavior. | Codex under M0 authorization |

## M1 implementation choices for participant review, 13 December 2026

- D21. The participant authorized M0 baseline `fa8712b`. Both installed Node versions satisfy the lock. The project keeps npm 11.21.3 for lock generation, Node 24 as the compatibility baseline and Node 26 for local execution. M1 adds the two planned runtime libraries and Vitest's matching coverage provider.
- D22. Product §3 and the engine fixtures govern actual savings. Only explicitly reserved money counts. For the baseline goal ₹400 is reserved, so the pace is ₹80/day. The brief's earlier ₹55/day illustration requires ₹900 reserved. A zero purchase gives a neutral preview under DESIGN_HANDOFF. Posting any transaction requires a positive amount.
- D23. Individual paise fields use the proposed ₹10 lakh limit. Money input requires whole rupee digits before the optional decimal and one or two digits after it. Grouping and signs are display-only. Daily targets round up to the next paisa and flexible allowances round down. Category text rounds exact weights to the nearest tenth of a percent. Growth uses decimal rates, end-of-month contributions or annual lump compounding and retains fractional paise until display.
- D24. Manual periods use 1–366 days. Irregular plans require a manual period. Stale refill dates prompt review. A recurring net assumption counts both today and deadline if scheduled. A what-if daily projection uses at most the days remaining. An explicit total is entered once for that capped period. Missing net savings yield no feasibility verdict. Commitments stay explicit after an expense. Budget caps never reduce flexible cash.
- D25. IDs are unique across workspace entities. ISO UTC timestamps use millisecond precision. A normal workspace starts with deterministic categories only. Explicitly opening a missing demo creates a date-relative fictional workspace once. A rollback of local today flags existing future-dated records for correction. Invalid storage raises a typed recovery error and retains its original text.
- D26. Capture the revision when opening an edit. A preview owns its validated command and commit/cancel actions. Commit checks the exact prior snapshot, recalculates the transition and requires confirmation for a release or deletion. One validated write precedes a frozen Zustand update and event. Transaction deletion can be undone for eight seconds at the matching revision. Local storage supports a single active writer with detection of stale tabs. See QA for the residual race.

## M2 implementation choices for participant review, 13 December 2026

- D27. After rechecking M1, commit its 25 files locally as `ec38c3d`. Leave M2 uncommitted for review. Keep the approved reference, domain functions and schema unchanged.
- D28. Use one native dialog for the mobile sheet and desktop editor. Capture the starting revision when it opens. Keep draft fields local, focus the amount, collapse optional details on entry, and protect unsaved changes on Escape, close and Back. Validate while typing so the error area cannot move a category during a tap.
- D29. Use the existing preview and commit path for entries, goals and reservations. Confirm deletion and any required release. A saved store event drives feedback and the eight-second transaction undo. Block a stale draft and offer a reload. Keep damaged source text available for local recovery without overwriting it.
- D30. Derive lifetime totals, goal state, allocations and shares from the M1 engine in the application layer. Limit filters to Activity. Recompute the civil date at midnight, focus and visibility change. An accessible SVG and text list cover the category chart without a second charting dependency.
- D31. Use Motion for React for basic transitions with reduced motion support. Financial updates complete independently of animations. Keep the prototype as reference only. Compact layouts scroll fields separately to preserve access to Save.
- D32. The requested emulation matrix passed for all P0 capabilities. Keep P0-14 open until the phone workflow in Gate A has physical evidence. No usability speed, device or competition score claim.

## M3.1 · 13 December 2026

- D33. After rechecking M2, commit the authorized 24-file baseline locally as `da925ec`. Split the plan into M3.1 and M3.2. Leave M3.1 uncommitted until participant review.
- D34. P1-16 uses the existing rolling manual horizon of 1–366 days including today. Show an end date. No period means no daily estimate. Users explicitly update remaining essential costs after paying them. They can clear the plan with confirmation. Preserve existing goal and transaction amounts. P2-31 supplies this minimum dependency. Cadence setup belongs to P1-20.
- D35. P1-15 uses a secondary `#/buy` scene under Plan with Home and Plan shortcuts. Use the engine’s existing preview and a checked difference for the daily change. Keep deadline fixed. Separate new and existing essential gaps. Show any unfunded amount first. Opening Quick Add copies price, description and optional category into a draft. No save on navigation or cancellation. Keep Grow, budget and wishlist controls absent until implemented.
- D36. P1-17 sorts choices by the last two distinct active categories in newest-first history for the current type. It never silently commits a suggested category. Preserve a prefilled selection. Three clicks plus amount entry cover an ordinary expense. Automated measurements exclude human thought and typing time.
- D37. P1-22 uses a tab session marker to retain demo mode on refresh. Only the existing demo repository receives demo financial writes. Reset requires confirmation, demo mode and a fresh revision, then replaces the fictional records in one validated write. It never clears browser storage. Exit reopens normal records. Theme is device-wide. The tab marker contains no financial data.
- D38. Reuse Motion for React and CSS for basic transitions, including demo mode changes. GSAP is absent. Record installation and license verification for M3.2. Preserve the four primary navigation destinations.
## D39 · Continuous local execution
The participant authorized M3.1 baseline verification and local checkpoints after each successful automated gate through M6. This overrides milestone pauses only for M3.2, M4, M5 and M6. Keep manual gates visible. M7, M8, publication, external accounts and submission remain outside authorization.

## M3.2 · Financial planning and growth

D40. Keep refill and net saving inputs independent. Irregular plans require manual days. Use one in-memory Grow principal, with no amounts in URLs. Load Grow and GSAP on demand. The graph uses scoped useGSAP cleanup with static reduced motion.

## M4 · Financial intelligence

D41. Expense labels stay optional. Use existing month and week engines, with commitment adjustments only on explicit save. Centralize observation ordering by stable keys. Cross thresholds by exact integer comparison in the validated command and record historical events with the goal ID. Start Early uses inclusive contribution months and a common final month.

## M5 · Personalization, motion and portability

D42. Use an optional first-use prompt. Archive categories only after removing active budgets, preserving historical references. Limit restores to matching workspace type, validated v1 files up to 2 MiB and the previewed revision. Device theme remains independent. Preserve all crossed thresholds and show the highest new mark on one save. No points.

## M6 · Local candidate boundary

D43. Lazy-load the dedicated price simulator. Keep Quick Add and the shared financial calculations available immediately. Assign chart colours in legend order to keep adjacent custom slices distinct. Use the unchanged goal for the skip-purchase alternative even if buying would unfreeze savings.

D44. The automated gate is complete. Record device acceptance separately. Browser automation and CSS zoom cannot certify native Safari, a phone keyboard, student comprehension or frame rate. No change to Safari settings, no external account actions and no release authorization. See [candidate report](RELEASE_CANDIDATE_REPORT.md).

## M7 · 14 December 2026

D45. Participant authorized continuous local M7-A through M7-F checkpoints on codex/phase-2 from main at 2411136. Preserve M6 and stop before merge or further milestones. Initial participant review has no detailed results yet.

D46. Binding participant amendment removes P4-47 from scope. English only. Eight Phase 2 capabilities, 58 combined. M7-E is PWA and Offline Functionality. No language settings or related infrastructure. See [proposed implementation decisions](PHASE_2_SPEC.md).

D47. V2 keeps the original per-mode location and validates migration without writing until an intentional action. An absent wallet is General. No history is assigned to Cash or Digital. Older builds cannot read new snapshots, so test on a distinct origin and retain the original export.

D48. Aggregate savings fit cash after liabilities. Primary first, then other goals in displayed order. Every actual reduction requires visible confirmation. Principal movements live in debt records. Editing a debt recomputes its linked effect and deleting it removes its nested movements after confirmation. A scheduled occurrence needs explicit consent and retains its date even after a transaction is deleted. A changed template retains previously recorded dates.

D49. Transfers and repayments are single commands bound to the current revision. One preview cannot be committed twice. Separate intentional records of the same value remain possible. The wallet balance at the time of transfer governs available funds. Corrections and ordinary spending may reveal a wallet deficit. CSV labels principal and internal movement types separately.

D50. A forecast starts today and includes 7, 30 or 90 calendar days. Include active unposted schedules from today onward, outstanding principal due in the window and overdue payments on day one. Missed templates need separate review. Protect undated borrowing. Extra allowance is opt-in, dated and counted once. The cautious scenario excludes incoming scheduled money, collections and additional allowances. Only allocate amounts available by the deadline and sustainable through the rest of the period. Keep the existing net savings estimate independent to avoid counting receipts twice.

D51. Practice uses ₹10,000 fictional starting capital. Two fixed fictional rate paths per scenario compound annually without rebalancing. Save only validated inputs on explicit action under a separate per-mode practice key. No holdings enter the ledger, backups, CSV or reward calculation.

### M7-D · 14 December

Use the proposed fixed rewards and 50 HP per level. A correct comparison of the last two seven-day expense totals completes a review, once per local Monday–Sunday window. Two learning checks, a scam check and a price reflection work without a funded account. HP history survives ordinary restoration via a same-mode union. Preserve explicit M6 badges as matching keys silently. Deliberate fictional demo reset starts fresh. Level and score derive from the keys. No new packages.

### M7-E — PWA and Offline Functionality

Generate a content-hashed worker per production build. Scope the cache to this installation URL. Allow only GET for exact files generated by the build. Ignore a route fragment when matching the shell. Precache all lazy tools, local artwork, notices, styles and manifest so each can open after disconnection. No third-party responses or user records enter this cache. Refuse incomplete installs. Let the browser finish the update after the last controlled tab closes. No forced reload. The tradeoff is a larger first online download. No package or cloud service added.

### M7-F · 14 December

Audit confirmed that a positive balance can still leave borrowed principal uncovered. Expose the gap in the planner, purchase outcome and observations. Include principal movements when explaining a negative balance. Treat an overdue secondary goal independently. Load Activity and personal tools on demand to reduce initial JS while keeping Quick Add synchronous. Keep four manual acceptance items open. Participant review governs any next milestone.

## M7.2 implementation · 16 December 2026

Participant override authorizes local stages A–F only. Retain all 58 capabilities and rules. Independent verification and release decisions remain separate. See [design research](M72_DESIGN_RESEARCH.md).

## M7.2 audit · 17 December 2026

Preserved the tested implementation at 66f590f before G edits. The participant authorized G after the prior implementation-only boundary. Independent fixture amounts are documented. Fixed nested dialog cancellation so Escape cannot also trigger draft discard. Added links to the relevant debt and goal views from purchase outcomes. Show backup completion count before replacement. Active goals retain priority while completed goals continue protecting any remaining amount. Reuse the existing visual and animation stack. Leave P0-14, P1-17, P3-40 and P4-48 partial until the required participant and device checks. The next gate is participant acceptance.

## M8.1 · 18 December 2026

Keep the M7.2 checkpoint at 95f3d48. Fix the confirmed HTTP compatibility failure at the shared identifier provider using secure random bytes when the platform UUID method is absent. Publish reviewed Vite output to a new, dedicated public Vercel Hobby preview, with no GitHub connection and the feedback toolbar disabled. Open physical-device acceptance on this exact HTTPS origin. Competition submission and merging main remain separate decisions.
