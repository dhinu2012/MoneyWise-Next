# MoneyWise — User Journeys
Version 1.2 · 13 December 2026 IST · Interaction design proposal

Basis: PROJECT_BRIEF.md and PRODUCT_SPEC.md v1.2. P0–P3 plus Grow INV-01–08 (50 capabilities) approved. Virtual investment sandbox (INV-09) deferred to P4. These are design requirements, not implemented or tested results. All examples fictional.

## Journey conventions
Each journey states trigger, default experience, action, response, recovery and acceptance target. Keep four main destinations and universal Quick Add. Do not require setup to track. Simulation and demo state never silently change normal records. Use the explicit reservation financial model, not the earlier balance-based goal model.

## J01 — First launch (P1-22, P3-33)
- Trigger: first opening. Present Start tracking and Explore demo, plus skip if needed; no name, login or questionnaire.
- Start tracking: empty Home with Add money and Record expense affordances; show honest zero totals and empty chart/goal prompts. First income can preselect Pocket money. Nothing is fabricated.
- Explore demo: enter an isolated, visibly labeled fictional workspace. All mandatory and signature tools can be exercised. Exit demo returns to untouched normal workspace; reset demo is separate.
- Recovery: storage failure shows actionable error rather than success; do not repeatedly force intro.
- Accept: user reaches an entry form without providing personal information; demo edits and exits do not alter normal data.

## J02 — Daily overview (P0-01,07,09,10,11; P1-15,16)
- Open Home: show all-time balance, received/spent, quick add, compact category chart, goal progress or setup, relevant insight and purchase shortcut. Optional planning card if configured; recent activity links to full list.
- Tap balance detail to distinguish reserved savings, remaining essential commitments, flexible funds and any shortfall. Goal card opens Plan. Chart opens Insights. No more than two primary insight cards.
- Empty/negative states: no invented percentages, negative ledger balance visible; no fake allowance with missing plan. Show achieved/due/overdue goal labels.
- Accept: user can locate balance, add action, chart and goal without navigating away; all values update after any successful mutation.

## J03 — Quick Add (P0-02,03,13; P1-17; P2-23; P3-34,35)
- Trigger universal Add. Open a single sheet/dialog with expense/income toggle, focused amount, category shortcuts, today's editable date, optional details (note, classification).
- Choose amount/category; show explicit Save. Do not infer or automatically post amounts. Recent shortcuts prefill but do not save; user-created categories available without losing draft.
- Validate positive decimal amount, type, category and valid actual date; inline errors preserve draft. If transaction would release reserved savings, preview amount and request confirmation; cancellation changes nothing.
- On successful save, close sheet, announce success and update all views. If storage fails, preserve draft and offer retry. Back/dismiss with nonempty draft should not silently discard meaningful input.
- Accept: returning user completes typical valid entry in 5 seconds target (measure, not promise); all controls keyboard/touch accessible; date and note available but not forced. No duplicate saves on rapid clicks.

## J04 — Find and correct activity (P0-04,05,06; P3-36)
- Activity defaults to newest-first history; search visible, filter controls accessible, calendar secondary. Show active filter count and clear action. Calendar day opens matching day filter.
- Tap row to edit/delete. Edit retains fields; save validates and previews required reserve release. Delete confirms; undo available immediately when safe under spec revision rule.
- If no matches, show clear filters; if no records, show Quick Add. Filtered totals, if shown, explicitly scoped; global ledger remains all-time.
- Accept: edit/delete any record, verify totals/chart/budgets/alerts; filters combine; reopen retains records. Undo cannot overwrite later mutations.

## J05 — Savings goal and reservation (P0-08,09,10; P1-19; P2-32)
- Plan opens goal card. Create with target amount and valid deadline, optional name; no automatic reservation. Show progress from explicit reserved amount only.
- Reserve/release action shows maximum available and preview; no change to income or expense. Explain that reserved funds remain in balance but are excluded from flexible funds. Show remaining and per-day requirement, due/overdue/achieved states.
- Optional feasibility panel asks explicitly for expected net available savings and cadence; unknown inputs show no verdict. Edit target/date; confirm reductions/deletion releasing funds. Milestones noncoercive.
- Accept: for B=₹900, R=₹400, target ₹2,000, 20 days, show 20% and ₹80/day. Reserve ₹100 more -> 25%, ₹75/day, balance unchanged. Cancel leaves state unchanged.

## J06 — Purchase Impact and What-if (P1-15,21; P3-37)
- From Home or Plan, choose Check a purchase; enter hypothetical positive cost, optional label/category. Show one outcome-first scene, then goal progress, deadline and daily savings; communicate reserve release, essential shortfall and applicable budget impact. Keep ledger balance and arithmetic breakdown in optional details. Offer a visual alternative reservation and optional Grow comparison. No competing tabs or comparison tables. Do not require category to show basic impact.
- Offer Dismiss, Save for later, or Record purchase. Record opens normal prefilled expense form; user explicitly saves. Wishlist remains non-ledger and can have optional reconsider date.
- Separate linked experience: What-if savings; enter hypothetical additional daily or total savings and horizon; show assumption and projection, no real mutation. Missing goal prompts setup; no misleading date math.
- Accept: base B=900,R=400,E=150,T=2000,20 days. ₹250 hypothetical -> B'=650,R'=400,F'=100,20%,₹80/day; ₹600 -> B'=300,R'=300,F'=0, essentials shortfall ₹150, reserve release ₹100,15%,₹85/day. Actual state unchanged until confirmed transaction. Over-balance purchase clearly flagged.

## J07 — Allowance, essentials and budgets (P1-16,20; P2-24,25,31)
- Plan shows optional Set spending plan. Pick daily/weekly/monthly/irregular or manual horizon; optional refill amount/date is assumption only. Enter remaining essential estimate and review existing savings reservation.
- Show flexible money, plan period, floor-rounded daily allowance, shortfall and formula. No estimated future allowance counted as income. Update remaining essentials separately after paying a planned expense.
- Category budget drawer allows optional monthly caps; show spend, remaining and near/at/exceeded states; budgets do not subtract again from balance.
- Accept: B=900,R=400,E=150,7 days -> F=350,₹50/day; missing plan does not show fake amount; overcommitment explains shortfall. Budget edits update alerts without ledger writes.

## J08 — Financial insight and learning (P0-07,11; P1-18; P2-23,25,27,28,29,30)
- Insights opens spending chart and most relevant insight. Expand small spending, repeated categories, trends and optional needs/wants; display unclassified separately. Each insight has period and How calculated explanation.
- Optional action leads to relevant existing Plan or Activity tool (e.g. set budget), not new wizard. Financial concepts appear as short dismissible contextual explanations. No generative AI claim, shame or pressure to avoid necessities.
- Accept: snacks ₹270 out of ₹600 -> 45%; threshold ≤₹50 and seven-day period labeled; no spending shows no share; previous period zero avoids undefined percent; insights refresh after transactions/date rollover.

## J09 — Grow (INV-01–08)
- Plan secondary card opens educational Grow, clearly labeled simulation. Start with contribution, period and editable hypothetical rate. Show contribution vs value, losses as well as gains, assumptions and no guaranteed returns. No real security names or personalized recommendations.
- Secondary lessons: start early, risk/reward, investment types, inflation, diversification and scam awareness. Use progressive disclosure and brief examples; no forced lessons. Purchase simulator may offer optional Explore hypothetical growth link that passes only hypothetical amount; no money allocation or ledger changes.
- Accept: negative and zero returns supported, invalid/overflow inputs handled, simulations and demo separate from actual balance/reservation, readable assumptions (timing, compounding, fees/taxes/inflation excluded where relevant). No APIs or real trading. Use and test the formulas in PRODUCT_SPEC.md v1.2 §3.5.

## J10 — Weekly review and constructive achievements (P2-26; P3-38)
- Insights weekly summary: today and previous six days, with receipts, expenses, net change, category highlights and comparison to prior seven days. Current goal progress labeled as current, not historical. Offer optional budget/goal adjustments.
- Celebrate first entry, review or reservation and milestones once, never reward skipping essentials. Dismiss celebration. No notifications requirement or loss of progress for missing days.
- Accept: rolling periods correct; weekly metrics match ledger; event id prevents duplicate achievements; new users get meaningful empty state.

## Supporting journeys
J11 Settings/data care (P0-12,14; P3-39,41,42): choose system/light/dark, manage categories, export scoped CSV, backup local JSON, restore preview with confirmation and optional backup first, reset with confirmation. Invalid import leaves existing workspace unchanged. Storage limitations visible. J12 Cross-screen feedback (P3-40): subtle confirmation, accessible announcements and reduced motion; all navigation preserves focus and avoids obstructing core actions.

## Usability checks (not executed)
Use fictional data and permission where applicable; no personal identifiers. Observe unassisted completion of first entry, finding balance, editing, reservation, simulated purchase, weekly review, backup. Record task completion, time, errors, assistance required and comments; test laptop and phone. Aim ordinary entry ≤5 seconds after familiarity, primary actions within 1–3 interactions excluding typing; assess comprehension of total vs reserved vs flexible money. Report observed results, not invented scores.
