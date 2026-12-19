# MoneyWise — UX Requirements

## M7.1 acceptance

Use the participant's M7.1 screen contracts for both phases. Show the actual total separately from the amount available. Put purchase consequences and dated savings ahead of details. Keep four destinations and no nested disclosures on routine paths. Test first-screen reachability, labelled controls, keyboard cancellation, active filter removal, no mutation on preview, theme contrast, reduced motion, short-height entry and the six competition workflows. The 25–40% word reduction and 25% height reduction are diagnostic goals. Student comprehension and phone checks remain [open](M71_PARTICIPANT_CHECKLIST.md). Historical design requirements follow.

Version 1.2 · 13 December 2026 · Proposed acceptance requirements

Approved decisions: hybrid visual personality, minimal entry, explicit savings reservation, contextual intelligence, P0–P3 and Grow INV-01–08. Source: PRODUCT_SPEC.md v1.2. Detailed visual tokens and technical stack not selected here.

| ID | Requirement | Verification |
|---|---|---|
| UX-01 | Four primary destinations and global Quick Add; secondary settings. | Core action from each destination; no fifth tab for Grow. |
| UX-02 | No compulsory onboarding, profile, login or financial questionnaire. | Fresh workspace can record first entry directly. |
| UX-03 | Amount/category prominent, type and date sensible editable defaults, optional details collapsed. | Typical entry timed after familiarity; target ≤5s, not yet measured. |
| UX-04 | Primary core actions target 1–3 interactions excluding typing and required exceptional confirmation. | Walk through first entry, goal, edit and simulator. |
| UX-05 | Dashboard includes received, spent, balance, category chart, goal and applicable required alerts. | Verify empty/populated state on laptop/mobile. |
| UX-06 | Explicit reservation distinguished from balance, essential estimate and flexible amount. | Test user comprehension and spec fixture; no double counting. |
| UX-07 | Simulators clearly hypothetical, no mutation without explicit normal save; warnings explain shortfalls. | Compare before/after state and check cancellation. |
| UX-08 | Progressive disclosure: filters, lessons, charts and plan settings only when needed. | Default Home no more than two primary insight cards; optional tools not intrusive. |
| UX-09 | Contextual education uses plain language, formula explanations and assumptions. | Inspect relevant contexts and no-data states; no claims of guaranteed outcomes. |
| UX-10 | Validation inline, preserve draft on errors, actionable storage warnings. | Invalid input, failed write and retries; no false success. |
| UX-11 | Explicit confirmation for destructive/releasing changes; safe undo under revision rule. | Delete/edit/restore/reset cases, cancellation and intervening mutation. |
| UX-12 | Isolated fictional demo and clearly labeled workspace. | Demo mutation/exit/reset leaves normal data unchanged. |
| UX-13 | Responsive layout at 320, 375, 768 and desktop CSS px. | No horizontal page overflow, clipped controls or inaccessible mandatory features. |
| UX-14 | Accessible controls: visible focus, keyboard navigation, meaningful labels, accessible dialogs and chart text. | Manual keyboard and screen-reader checks; aim WCAG AA contrast, ≥44px primary touch targets. |
| UX-15 | Hybrid visual identity: mature hierarchy, playful accents only at helpful moments. | Review consistency and legibility in light/dark. |
| UX-16 | Reduced motion honored; no distracting animation or delayed save. | Reduced-motion setting and repeated entry test. |
| UX-17 | Nonjudgmental language, no pressure to avoid necessities, no leaderboards. | Review all insight/achievement copy. |
| UX-18 | Data remains local; clear backup and storage limits; no personal identifiers or real financial info requested. | Inspect storage/export and app network behavior. |
| UX-19 | Grow: educational only, hypothetical rates including losses, assumptions clear, no balance mutation or product recommendations. | Formula tests, negative outcomes, no real trading/financial APIs. |

## Release evidence
Record device/browser, viewport, task, input fixture, expected/observed result, pass/fail, time (if measured), issue and retest. Separate usability observation from automated functional tests. Do not label any target achieved until evidence exists. If optional scope threatens core requirements or submission readiness, report and seek scope change rather than hide unfinished work.

Approved prototype refinement: outcome first, visual goal impact second, arithmetic on demand. Before You Buy has no competing simulator tabs or side-by-side dashboard; What-if is separate. Header sun/moon toggle and Settings Light/Dark/System; both persist and never modify financial state. See DESIGN_HANDOFF.md and MOTION_AND_ENGAGEMENT.md.
