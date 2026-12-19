# Implementation plan — milestone gates

Phase 1 = 50 IDs, not 50 pages. Gate A is mandatory F1–F6, Gate B P1, Gate C P2–P3, Gate D release. Implement vertical slices. Every milestone: read documents, write plan and tests, implement, run checks, independently review, fix, document evidence, participant demonstration/approval, genuine local commit if authorized. Stop at milestone boundary; no automatic deployment. If tests unavailable mark BLOCKED, not PASS.

| Milestone | Work and scope | Exit evidence |
|---|---|---|
| M0 | Inspect workspace, bootstrap Vite/React/TS, selected deps, npm lock, tokens, responsive shell, theme boot, test scripts and Git only with authorization. No finance UI pretending to work. | clean install, typecheck/lint, build, smoke test, recorded versions/licenses, empty app. |
| M1 | Domain money/dates/ledger/goal/plan/budget and projection primitives; Zod schema and explicit storage commit; deterministic fixtures. | independent fixture unit tests; invalid/overflow/date cases; failed storage and stale revision cases. |
| M2 | P0-01–14, base Add interaction, transaction history, search/filter, goal/reservation, two alerts, chart, responsive and persistence. | Gate A: F1–F6 evidence desktop/mobile; refresh/edit/delete; screenshots; participant explains amounts. |
| M3.1 | P1-16 manual horizon and minimum P2-31 essentials → P1-15 purchase preview → P1-17 recent choices → P1-22 isolated demo. | Test after each slice and checkpoint PROJECT_STATE. Verify fixtures, cancellation, timing, profile isolation, two browsers, four widths and rendered comparison. Stop for review. |
| M3.2 | P1-18–21, INV-01–02, Grow and Spend, Save or Grow integration for P1-15. GSAP absent at M3.1 preflight. Schedule installation and license check here for justified motion. | Complete Gate B with projection, isolation, edge cases and participant review. Category budgets remain M4 and wishlist M5. |
| M4 | P2-23–32 and INV-03–06: needs/wants, budgets, budget preview, reviews, trends, habits, transparent insights, contextual education, essentials, milestone logic, investment lessons. P2-31 essential estimate may be implemented earlier as P1 dependency; milestone logic before animations. | all IDs mapped; date rollover and budget tests, no duplicate achievements; accessible education and negative growth. |
| M5 | P3-33–42 and INV-07–08: optional onboarding, categories, shortcuts, calendar, wishlist, achievements, theme refinements, motion events, CSV/JSON, diversification, scam lessons. | Gate C: every ID tested, theme/keyboard/reduced motion, storage recovery, responsive all screens, feature matrix updated. |
| M6 | Integrated QA, review all gates, bug fixes, actual student usability, actual Safari/mobile checks where available, README and draft video plan. | Phase 1 release candidate, 50-ID evidence, rubric review, no known release blockers. |
| M7 | Eight additions on codex/phase-2. P4-47 removed by participant decision. | Full 58-capability audit, no merge before participant review. |
| M8 | Confirm account/host eligibility, public repo and static deploy after approval; README actual disclosures, 2–3 minute video, incognito links, final checks and user approval. | Gate D evidence; submit only participant approval, no post-deadline modifications. |

Dependencies can be implemented earlier only when needed by a gate; feature status remains pending until its own acceptance test. Motion basic feedback may be done in M2; signature assets M5. Shared engine pure functions; no placeholders counted. Scope may not be expanded or silently cut. Report any delay and propose deferrals before optional work. Prioritize 60 core marks, mobile and video (13 marks) over extras (5).

## M2 implementation and verification plan

| Slice | Trace | Acceptance evidence |
|---|---|---|
| Normal workspace, Quick Add and validation | P0-02–03, 12–13 · F1, F2 | Real entry, invalid drafts, retry, reopen, damaged storage and stale tabs |
| Activity and corrections | P0-04–06 · F2–F4 | Newest first, inclusive combined filters, edits, release preview, delete and guarded undo |
| Home, Plan and Insights | P0-01, 07–11 · F5, F6 | Fixed-date ledger, accessible chart, reservation and deadline alerts before and after changes |
| Responsive interaction | P0-14 · F1–F6 | Chromium and WebKit at 320, 390, 768 and 1440px, keyboard, motion preferences, light and dark screenshots |

## M1 verification plan

- P0-01–13, product §3.1–2. Check bounded paise, civil dates, ledger, filters, reservations and goal deadlines against the December 13 fixtures, rounding and overflow cases.
- P1-15–16, P1-18–21, P2-23–29 and P2-31, §3.3–4. Check allocation, cadence, budgets, insights, purchase and what-if projections against independent values and immutable inputs.
- INV-01–04, INV-06–07, §3.5. Check hypothetical growth, risk, inflation and mixing outcomes at zero, losses and limits.
- P0-05, P0-12–13 and P1-22, data model v1. Validate commands and snapshots, inject storage failures, check confirmation, undo, isolation and stale writers before publication.
- Recheck the lockfile and both Node versions, measure domain coverage, then run the existing M0 browser regression. All feature-level gates remain pending their scheduled journeys.

## Calendar (proposed, IST)
Dec 13 M0/M1 start, verify selection before 23:59; Dec 14 M1/M2; Dec 15 M3/M4; Dec 16 M4/M5; Dec 17 M6 and optional M7 only if safe; Dec 18 M8 preparation, book screening slot before 23:59, target submission readiness 18:00; Dec 19 emergency buffer, official deadline 23:59; Dec 20 screening test. This is a planning estimate only; participant study availability and current progress unknown. Protect time for screening exam and explanation video. Do not wait until optional features finish to produce a stable candidate.
## Continuous Phase 1 checklist · local only

| IDs | Locations | Gate |
|---|---|---|
| P1-15–22 | BeforeYouBuy, Dashboard, Planning, EditorDialog, useTracker | Verify previous purchase and demo cases, rolling seven days, explicit cadence, horizon limits, no phantom income |
| INV-01–02 | Grow, BeforeYouBuy | Month-end and annual fixtures, bounded three-way alternative, immutable ledger |
| P2-23–25 | EditorDialog, Budgets, BeforeYouBuy | Optional classification, monthly caps and exact thresholds |
| P2-26–31 | Review, Dashboard, Planning | Two date windows, repeated categories, ordered explanations, explicit remaining costs |
| P2-32 | commands, store, Dashboard | Deduplicated historical thresholds |
| INV-03–06 | Grow lessons | Matched end, signs of return, neutral tradeoffs, inflation fixtures |
| P3-33–37 | AppShell, EditorDialog, Activity, personal tools | Optional entry, references, explicit repeat, leap calendar, wishlist isolation |
| P3-38–40 | commands, feedback, styles | Stable awards, reduced motion, themes and cleanup |
| P3-41–42 | Settings, transfer tools, store | Safe CSV and atomic validated replacement |
| INV-07–08 | Grow lessons | Weighted outcomes and official scam references |
| M6 · all 50 | FEATURE_STATUS.csv and release report | Clean gate, F1–F6 journeys, evidence, limitations, manual review and presenter materials |

Authorization applies only through the local M6 checkpoint.

## M6 stop · 13 December 2026

Completed the continuous local checklist above. Verified checkpoints in order were aa4942e, 39f652e, 703d6e6 and 2be7652, followed by the M6 report checkpoint. The 50-row [audit](FEATURE_STATUS.csv) and [manual checklist](MANUAL_QA_CHECKLIST.md) govern remaining acceptance. Automated gates passed. Gate A still requires a phone, Gate B a student timing and understanding check, and Gate C a real-device motion review. Gate D has not started. Any further milestone needs separate participant authorization.

## Authorized M7 sequence · 14 December 2026

M7-A migration → M7-B goals, wallets, debts and schedules → M7-C forecast and learning sandbox → M7-D Habit Points → M7-E **PWA and Offline Functionality** → M7-F integrated audit. Use [acceptance criteria](PHASE_2_SPEC.md) and [stage gates](PHASE_2_TEST_STRATEGY.md). Local checkpoints only. No pending participant refinements included.

## M7 stopping point

The six local stages have passed their automated gates. See the [M7 report](PHASE_2_COMPLETION_REPORT.md) for the eight additions, 58 active IDs, evidence, assumptions and four partial criteria. The participant must review the separate branch, confirm the competition prerequisites and finish the manual checklist. No authority to merge, start M7.1 or M8, publish or submit.
