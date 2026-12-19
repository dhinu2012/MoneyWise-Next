# MoneyWise M7.2 · Local verification

**Automated gate passed. Participant acceptance is open.** The candidate is ready for local review. Browser results cover all six mandatory requirements. The scope retains 58 capabilities, with 54 passing their tracked local acceptance criteria and four still partial for device or participant checks. The verification did not include a physical phone, native Safari, standalone installation or an unassisted student session.

| Evidence | Location |
|---|---|
| Production evidence | [Gallery](qa/m72/index.html), [90 current screenshots and 54 comparable M7.1 pairs](qa/m72/screenshot-index.csv), [normal motion](qa/m72/normal-motion.webm), [reduced motion](qa/m72/reduced-motion.webm) |
| Test evidence | [295 cases](qa/m72/regression.csv), [coverage counts](qa/m72/coverage.json), [QA commands](QA_REPORT.md), [financial audit](M72_FINANCIAL_AUDIT.md), [58-ID matrix](FEATURE_STATUS.csv) |
| Product review | [UX-01 through UX-14](M72_PARTICIPANT_FEEDBACK_REPORT.md), [connected actions](M72_CROSS_FEATURE_INTEGRATION_MAP.md), [goal lifecycle](M72_GOAL_LIFECYCLE_REPORT.md), [wording](M72_TERMINOLOGY_INVENTORY.md) |
| Engineering | [Implementation checkpoint](M72_IMPLEMENTATION_HANDOVER.md), [research](M72_DESIGN_RESEARCH.md), [components and licenses](M72_COMPONENT_AND_ASSET_REGISTER.md) |
| Participant | [Acceptance checklist](M72_PARTICIPANT_ACCEPTANCE_CHECKLIST.md), [demonstration](PRESENTER_GUIDE.md) |

## What changed

The main journeys now share outcomes and optional next actions. A receipt offers saving toward the current goal. A recorded expense offers a separate paid-cost adjustment. Purchase consequences link to the affected plan, goal, spending limit or repayments. The goal moves through target reached and confirmed completion to a permanent collection. Money in a completed goal remains protected until separately released.

Quick Add has an app-themed keypad, keyboard fallback, an optional name and focused note entry. Visible optional wallet and date controls retain their values. The audit reproduced an Escape event dismissing the picker and opening the outer transaction discard prompt. The repair isolates the event and verifies that the amount and optional name survive in both engines. The audit also added direct purchase links for repayments and affected savings and showed the number of completed goals in restore previews.

## Production measurements

The same fictional profile, local date and viewport were used for the default captures. Screen words count rendered main content or the active sheet. Button counts include keypad digits. Values are diagnostic and do not establish comprehension. See all 84 combinations in [comparison.csv](qa/m72/comparison.csv).

| 390 × 844 Light | Words in M7.1 → M7.2 | Buttons in M7.1 → M7.2 | Page height in M7.1 → M7.2 |
|---|---:|---:|---:|
| Spending plan | 111 → 50 | 1 → 1 | 1,009 → 844 px |
| Home | 128 → 141 | 5 → 6 | 1,809 → 1,981 px |
| Quick Add | 28 → 46 | 11 → 25 | Modal. Underlying page height excluded. |
| Plan | 85 → 88 | 3 → 3 | 1,497 → 1,533 px |
| Review | 111 → 118 | 0 → 0 | 1,513 → 1,580 px |
| Grow | 101 → 110 | 12 → 12 | 1,480 → 1,522 px |

Spending plan shows the available amount, daily estimate, upcoming costs and goal link in one default mobile viewport. Home’s first viewport has 42 words, down from 46, even though the full page grew. Goal progress is more prominent. The direct goal action may still require scrolling. Quick Add exposes familiar keypad controls. A usual expense still uses Quick Add, amount, category and Save. The audit did not measure human speed. Grow gives exact chart values through keyboard and pointer without adding a control tier. Some detail pages and lessons remain reading-heavy.

Initial JS reduced from 492.10 to 485.65 kB, 158.91 to 157.03 kB gzip. Initial CSS increased from 44.72 to 49.55 kB, 10.59 to 11.52 kB gzip. The editor and the timeline load as separate chunks. No new runtime dependencies. The keyboard contrast and sampled-control audit evaluated 9,774 opaque pairs with zero failures under its sampling rules. Manual reads include charts, selected controls, flow panels and the static and rising achievement states. The scan excludes composited layers, browser controls and some transient states.

## Mandatory acceptance

All rows were exercised in scripted Chromium and WebKit journeys. The main journey ran at 320, 390, 768 and 1440 CSS px. Live validation, lossless storage reload and related recovery tests ran separately.

| Requirement | Result | App evidence |
|---|---|---|
| F1 · Validated entry | Pass | Money and category save. Invalid, zero, missing and future inputs are rejected. |
| F2 · Persistent history | Pass | Five entries reload and group newest first. Note and name are searchable. |
| F3 · Edit/delete | Pass | Editing the Food expense and deleting the books expense recalculates balances, goal context and category shares. Undo and consent checks pass. |
| F4 · Search and filter | Pass | Case-insensitive term, type, category and inclusive dates intersect. Reset restores the listing. |
| F5 · Dashboard, chart and dated goal | Pass | ₹900 balance, 45% Food share, ₹400 protected toward ₹2,000, 20% progress and displayed deadline. |
| F6 · Dynamic alerts | Pass | Category share changes with edits. Due date remains a distinct daily saving requirement of ₹80 across 20 days. Date rollover regression passes. |

## Motion and remaining quality checks

Recordings use isolated Chromium at 390 × 844 with the same money profile and different OS motion preferences. They show keypad input, income, saving, target reached, completion, Plan to Review and level-up. Both WebM clips decode and seek locally. Their duration is 11.20 and 11.56 seconds. That is recorded automation time. GSAP powers the bottom-to-centre movement with a scoped SVG timeline. Motion handles smaller transitions. Reduced motion presents immediate confirmation and the same continuation. Touch and physical responsiveness remain open.

P0-14, P1-17, P3-40 and P4-48 remain partial. Direct-route focus can outline the entire main region. The target reach and completion cards can each temporarily occupy the centre while a compact toast remains below. These are visual trade-offs for participant review. Chart readouts, symbols and alternative exact values pass targeted checks. Labels, focus and reduced motion were tested with browser automation. A live screen-reader session and CSS zoom comparison with native browser zoom remain open.

## Verify locally

Run `npm ci --ignore-scripts --strict-peer-deps --engine-strict`, then `npm run build` and `npm run preview -- --host 127.0.0.1`. Open the printed localhost address in a separate fictional test profile. Open [the acceptance checklist](M72_PARTICIPANT_ACCEPTANCE_CHECKLIST.md) before the session.

The M7.1 final-polish baseline is `0cd4099`. M7.2-A through F culminates in `66f590f` on `codex/phase-2`. The latest G checkpoint is identified by `git log -1 --oneline -- docs/M72_FINAL_EXPERIENCE_REPORT.md`. The stable Phase 1 main tip is `2411136`. The earlier Phase 2 checkpoint is `87336e8`.
