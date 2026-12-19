# MoneyWise · M7.1 before and after

15 December 2026 IST · Local review on `codex/phase-2` · M7 baseline `87336e877d8a77f8dd697bad8d21322c24a1cb7d` · main `2411136` preserved.

[Open the visual comparison](qa/m71/index.html) · [Matched measurements](qa/m71/comparison.csv) · [Every feature and test](M71_FEATURE_DISCOVERABILITY.csv) · [Participant tasks](M71_PARTICIPANT_CHECKLIST.md)

**The automated gate passed. First-use comprehension remains unmeasured.** All 58 active capabilities are implemented and browser exercised. 54 pass the local acceptance matrix. Four have outstanding criteria. P4-47 remains removed by participant decision. No merge, publication or later stage.

## What changed

The links show real production views at 390 × 844. Switch to desktop, dark mode or full pages in the gallery. The conclusions about ease of use are design judgments.

| Reported problem | Shipped change and remaining cost | Direct evidence |
|---|---|---|
| UX-01 · Home required mental subtraction | ₹145 available leads. ₹885 total, received and spent stay on the dashboard. Before you buy fits entirely in the first viewport. The full cash reconciliation takes one tap. | [before](qa/m71/before/home-default-390-light-view.png) · [after](qa/m71/after/home-default-390-light-view.png) · [money](qa/m71/after/money-390-light-view.png) |
| UX-02 · Filters displaced history | The first dated rows are immediately visible. Search stays inline. The filter sheet has category, dates, type and wallet with Apply, reset and removable chips. Transfers and repayments have distinct rows. Desktop history gets longer. | [before](qa/m71/before/activity-default-390-light-view.png) · [after](qa/m71/after/activity-default-390-light-view.png) · [filters](qa/m71/after/filters-390-light-view.png) |
| UX-03 · Entry steps competed | The amount, recent categories and Save take priority. Wallet and date remain editable. Repeat and Note & label are peer actions. Invalid inputs prompt a correction. A missing category still needs a choice. | [before](qa/m71/before/quick-add-default-390-light-view.png) · [after](qa/m71/after/quick-add-default-390-light-view.png) |
| UX-04 · One long planning form | Plan separates goal actions, spending, money tools and exploration. Spending plan shows the daily allowance with a direct cost adjustment. My goals, limits and feasibility have their own destinations. Some secondary tasks take one extra tap. | [before](qa/m71/before/plan-default-390-light-full.png) · [after](qa/m71/after/plan-default-390-light-full.png) · [goals](qa/m71/after/goals-default-390-light-full.png) · [costs](qa/m71/after/spending-default-390-light-full.png) |
| UX-05 · Purchase results resembled a report | One price reveals the cash consequence, affected costs, primary goal and pace. Other goals and calculations open separately. Saving and growing use capped amounts. The preview retains the price on return from Grow. An unfunded purchase has no Record purchase action. | [before](qa/m71/before/buy-price-250-390-light-full.png) · [after](qa/m71/after/buy-price-250-390-light-full.png) · [shortfall](qa/m71/after/buy-price-1000-390-light-view.png) |
| UX-06 · Competing time periods and rewards | Review leads with the dated week, comparison and category bars. Lifetime detail and My progress are distinct. The first screen now has more text because it includes the weekly evidence. | [before](qa/m71/before/insights-default-390-light-full.png) · [after](qa/m71/after/insights-default-390-light-full.png) · [progress](qa/m71/after/progress-default-390-light-view.png) |
| UX-07 · Growth lesson buried below inputs | The graph and possible result lead. Loss, flat and gain have explicit buttons. Seven named lessons open individually, including fictional practice. Visible presets add words and controls. | [before](qa/m71/before/grow-default-390-light-full.png) · [after](qa/m71/after/grow-default-390-light-full.png) · [loss](qa/m71/after/growth-loss-390-light-view.png) · [practice](qa/m71/after/sandbox-1440-light-view.png) |
| UX-08 · Assumptions before results | Money ahead starts with a projection and distinguishes today's money. Change assumptions checks a possible duplicate receipt. What if I save more? stays independent, with a deadline cap. | [before](qa/m71/before/forecast-default-390-light-full.png) · [after](qa/m71/after/forecast-default-390-light-full.png) · [before](qa/m71/before/what-if-default-390-light-view.png) · [after](qa/m71/after/what-if-default-390-light-view.png) |
| UX-09 · Repayment buried among money forms | Separate wallet, debt and regular entry destinations. Pay back and Record money returned lead to the correct direction. Cash impact is reviewed before confirmation. Unsorted keeps the original general wallet ID. The earlier journey shows entry, the new example shows review. | [earlier form](qa/m71/j16-repayment-form-390-light-view.png) · [debts](qa/m71/after/debts-default-390-light-full.png) · [review](qa/m71/after/review-repayment-390-light-view.png) · [regular](qa/m71/after/regular-default-390-light-full.png) |
| UX-10 · Technical settings and overlapping feedback | Download, backup, restore and installation use task names. Replacement still needs preview and confirmation. App confirmations use accessible dialogs. Level art has clearer contrast. A prior notification could be photographed within its timeout. No evidence of permanent persistence. Route changes now clear short notices while retaining the timed Undo. | [before](qa/m71/before/settings-default-390-light-full.png) · [after](qa/m71/after/settings-default-390-light-full.png) · [ordinary motion](qa/m71/motion/no-preference.webm) · [reduced](qa/m71/motion/reduce.webm) |

## Matched production evidence

Fictional audit profile, 13 December 2026, noon in India. Same device dimensions and theme, distinct isolated browser storage. M7 originals from the sibling MoneyWise-UX-Audit are byte checked. M7.1 uses [the local fixture](../e2e/fictional-m71.json) and Chromium production preview. 88 baseline gallery PNGs plus the earlier repayment example, 168 new PNGs, two 390 × 844 WebM clips. There are 80 exact filename pairs. Where a full-page image is absent the gallery labels the available extent. Some new destinations had no standalone M7 equivalent.

| Default | Full words | First viewport words | Mobile height px | Desktop height px | ₹ or % tokens | Disclosures | Buttons / selectable |
|---|---:|---:|---:|---:|---:|---:|---:|
| Home | 188 → 127 | 58 → 46 | 2244 → 1809 | 1434 → 1111 | 30 → 17 | 2 → 0 | 6/0 → 5/0 |
| Activity → History | 175 → 134 | 38 → 71 | 1619 → 1551 | 1326 → 1530 | 8 → 13 | 3 → 0 | 9/5 → 11/0 |
| Plan | 228 → 83 | 78 → 54 | 2842 → 1497 | 2114 → 900 | 24 → 9 | 6 → 0 | 8/1 → 3/0 |
| Insights → Review | 197 → 111 | 46 → 64 | 2461 → 1513 | 1405 → 900 | 26 → 21 | 7 → 0 | 0/0 → 0/0 |
| Before you buy, empty | 49 → 31 | 49 → 31 | 844 → 844 | 900 → 900 | 0 → 0 | 2 → 1 | 0/0 → 0/0 |
| Grow | 101 → 121 | 45 → 59 | 1878 → 1692 | 1834 → 1184 | 5 → 8 | 7 → 0 | 2/3 → 16/6 |
| Forecast → Money ahead | 176 → 80 | 73 → 74 | 1929 → 1054 | 1790 → 1057 | 16 → 8 | 2 → 0 | 6/6 → 7/5 |
| What-if | 58 → 59 | 54 → 55 | 868 → 844 | 900 → 900 | 4 → 4 | 0 → 0 | 0/1 → 0/1 |
| Settings | 82 → 61 | 58 → 41 | 1121 → 1046 | 991 → 981 | 0 → 0 | 3 → 4 | 2/3 → 2/3 |

Home, Plan and Review reduced full words by 32.4%, 63.6% and 43.7%. Mobile document height fell 19.4%, 47.3% and 38.5%. Subtracting 844px for the viewport, Plan's scrollable distance fell from 1,998 to 653px and Review's from 1,617 to 669px. Both now fit the desktop viewport for this profile. Other accounts, keyboard display, zoom and longer labels can change this.

The [measurement code](../scripts/capture-m71.mjs) uses main or the open dialog, whitespace-separated innerText and text ranges within viewport bounds. First-view ranges skip selects, SVG and screen-reader-only nodes and do not subtract sticky overlays. The table uses 390px Light except the desktop height. [Raw observations](qa/m71/metrics.json) cover 21 defaults × two sizes × two themes. Buttons exclude links. Selectable includes pressed buttons, so columns overlap. Disclosures count summary and aria-expanded controls, excluding closed descendants. Settings gained a separate Restore records disclosure. Quick Add has 31 words and two peer disclosures. The old complexity CSV lacks a comparable Add row. Document height includes at least one viewport and cannot measure a sheet's inner scrolling.

## Task cost

These are control activations reconstructed from equivalent visible paths, the audit journeys and Playwright actions. Start on the named surface. Count a selection once and confirmation separately. Exclude typing, scrolling, browser keyboard and file-picker behaviour. The old audit's longer demonstrations include optional trials. Those totals would misstate the cost of a minimal task.

| From → outcome | M7 → M7.1 | Revised path and caveat |
|---|---|---|
| Global Add → ordinary snack | 1 + 2 → 1 + 2 | Open Add separately, enter amount, category, Save. Received adds one choice from Spent. First launch Start tracking opens income directly. |
| History → change amount | 2 → 2 | Open row, edit, Save changes. Using savings adds a separate review. |
| History → one category | 1 → 3 | Filters, category, Apply. Dates can be combined in the same visit. Search has no extra step. |
| Plan → create first goal | 2 → 2 | Set a goal, enter target and deadline, save. |
| Plan → fund primary goal | 2 → 2 | Add to savings, amount, Add to savings. Check the upcoming cost warning. |
| Home → purchase consequence | 1 → 1 | Before you buy, enter price. No panel needed to read the primary goal. Formerly needed scrolling. |
| Plan → set a category limit | 2 → 3 | Spending limits, category, amount, Set limit. |
| Plan → check daily estimate | 0 → 0 | Summary on the Plan row when configured. One tap opens the breakdown. |
| Review → weekly totals | 0 → 0 | No expansion. Lifetime category detail now takes one link. |
| Plan → move money | 5 → 5 | Wallets, source, destination, amount, Move money, Confirm. Assumes both wallets deliberately chosen. |
| Plan → repay | 4 → 4 | I owe / Owed to me, Pay back, amount, Save repayment, Confirm. No nested disclosure. |
| Plan → add a schedule form | 2 → 2 | Regular entries, New schedule. Posting stays manual. |
| Plan → change forecast horizon | 2 → 2 | Money ahead, horizon. Editing the detailed assumptions now adds Change assumptions and Apply. |
| Plan → practice example | 2 → 2 | Grow, Practice investing. A separate lesson replaces a long inline expansion. |

These counts describe the interface. They do not establish faster task completion. The extra filter steps, longer desktop History, less visible lifetime breakdown and number of Grow controls are priorities for the [unassisted tasks](M71_PARTICIPANT_CHECKLIST.md).

## Accuracy and competition regression

[266 named passing results](qa/m71/regression.csv) · [Acceptance matrix](FEATURE_STATUS.csv) · [QA and reproduction](QA_REPORT.md)

| Official check | Chromium and WebKit result |
|---|---|
| F1 · Validated input | PASS. Explicit income and expense saves. Missing, invalid and future values rejected. Storage failure retained the draft. |
| F2 · Persistent history | PASS. Five entries survived reload. Newest entry first, including same-day ordering. |
| F3 · Changes recalculate | PASS. Editing ₹270 to ₹220 raised ₹900 to ₹950. Removing ₹60 raised it to ₹1,010. Confirm, cancel and Undo exercised. |
| F4 · Find records | PASS. Mixed-case search, date range, type and category reduced five records to one. Reset, invalid ranges, wallet filtering and chip removal covered. |
| F5 · Dashboard and goal | PASS. ₹1,500 received less ₹600 spent, signed total, category chart, 2 January deadline, ₹400 saved toward ₹2,000 and 20% after reload. |
| F6 · Changing alerts | PASS. The category share changed from 45% to 40% to 44.9%. ₹80 a day for 20 days remained tied to the dated goal. Midnight, due today and overdue cases passed. |

**Separate examples matter.** The built-in demo has ₹900 total, ₹400 saved, ₹150 costs and ₹350 available. A ₹250 purchase leaves ₹100. Saving instead gives ₹650 at 32.5% and ₹67.50/day. The audit profile has two goals. ₹1,500 less ₹675 plus ₹120 received and ₹60 paid in borrowing and lending movements gives ₹885. Deducting ₹500 saved, ₹90 owed and ₹150 planned leaves ₹145, or ₹20.71 a day rounded down over seven days.

| Audit preview | Consequence |
|---|---|
| [₹100](qa/m71/after/buy-price-100-390-light-view.png) | ₹45 available afterward. |
| [₹250](qa/m71/after/buy-price-250-390-light-view.png) | ₹105 of costs unpaid, ₹400 headphones savings unchanged. Choosing food would put the category ₹215 over. The separate saving alternative is capped to ₹145, reaching ₹545, 27.3%, ₹72.75/day. |
| [₹400](qa/m71/after/buy-price-400-390-light-view.png) | ₹105 from savings and ₹150 of costs unpaid. Release remains subject to explicit review. |
| [₹1,000](qa/m71/after/buy-price-1000-390-light-view.png) | Short ₹115, savings depleted, ₹90 repayment shortfall and ₹150 of costs unpaid. No purchase action. |

A ₹20 confirmed repayment reduces ₹885 to ₹865 and ₹90 owed to ₹70. Available money stays ₹145. Cancelling retained the draft and original records. Preview changes alone left the fixture byte-identical. The existing paise, date, allocation, budget, schedule, forecast and hypothetical return fixtures passed. For example, ₹500 at month end for 120 months at 8% nominal produced ₹91,473.02 on ₹60,000 put in. Loss and zero examples also passed. Manual costs can still overlap an expected payment if entered twice. Software cannot establish that two similar items are the same.

## Engineering result and limits

M7 had 128 Vitest and 130 browser passes. M7.1 retained those cases and added four paired browser scenarios. 128 Vitest plus 69 Chromium and 69 WebKit passed. Pure domain coverage was 388/388 lines and 328/334 branches. No changes to domain, persistence, schema, dependency manifest or lockfile. Two application modules changed messages. The financial conditions are unchanged. The M7 service worker update, offline writes, migration, backup failure and demo isolation regressions passed.

Initial production JS fell from 498.73 to 490.83 kB, gzip 160.21 to 158.35. Main CSS increased from 36.03 to 40.92 kB, gzip 8.84 to 9.90. Loading planning and review code on demand addressed a 505.09 kB intermediate build. The entire offline shell grew from 21 files and 704,234 bytes to 27 files and 722,449 bytes. Smaller first JS does not imply a smaller offline download.

Local checkpoints A `b3397f1`, B `a657e92`, C `c4e61d0`, D `7c52c54`. E contains this report, the final checks and captures. See local Git history for the final hash. No claim of physical installation, native Safari behaviour, soft keyboard fit, actual student speed or animation smoothness. **P0-14, P1-17, P3-40 and P4-48 remain partial.** The participant should use the no-help checklist before demonstrating the interface. M7.2 and M8 have not begun.
