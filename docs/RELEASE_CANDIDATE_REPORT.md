# MoneyWise · Phase 1 local release candidate

13 December 2026 IST · BUILD, Financial Literacy · M6 stop

**Automated engineering gate passed. Participant acceptance and publication remain open.** All 50 approved capabilities have implementation and browser evidence. 47 pass their scoped local criteria and three remain partial for real-world checks. No reproducible release-blocking defect remains in the exercised automated paths. There is no claim of 50 fully verified capabilities, hardware certification, completed submission or a competition score.

## Milestone record

| Checkpoint | Delivered and retested | Vitest | Chromium + WebKit | Local commit |
|---|---|---:|---:|---|
| M3.1 baseline | Recovered the implemented working tree and reran the gate before committing. Price preview, spending plan, fast entry and isolated demo | 100 | 54 | `aa4942e` |
| M3.2 | Rolling small expenses, allowance and goal outlook, What-if, Grow and bounded alternatives. Retained M3.1 and tested all ten M3 IDs | 102 | 60 | `39f652e` |
| M4 | All ten P2 capabilities and INV-03–06. Labels, budgets, alerts, review, commitments, milestones and four Grow lessons | 105 | 66 | `703d6e6` |
| M5 | All ten P3 capabilities and INV-07–08. Personalization, feedback, portability, diversification and scam education | 111 | 78 | `2be7652` |
| M6 | Integrated review and fixes, dashboard chart colours, on-demand purchase screen, complete evidence and presenter materials | 112 | 96 | Commit containing this report |

Counts are cumulative within each row. Earlier local checkpoints are M0 `fa8712b`, M1 `ec38c3d` and M2 `da925ec`. Run `git log -1 --oneline -- docs/RELEASE_CANDIDATE_REPORT.md` to identify M6. No remote, account changes, publication, submission, Phase 2, M7 or M8 work.

## Mandatory features

The [production tracker journeys](../e2e/m2-tracker.spec.ts) entered records through the UI at 320, 390, 768 and 1440px in each engine. The [integrated audit](../e2e/m6.spec.ts) exercised populated routes at those widths plus 375 and 1024px. All six rows still need the shared physical-phone check.

| ID | Browser result | Observed evidence |
|---|---|---|
| F1 | PASS | Entered ₹1,500 and four expenses. Invalid amounts, dates and missing category blocked. |
| F2 | PASS | Newest first and refresh retained records. Separate launches using the same isolated profiles retained two entries and ₹1,230 in each engine. |
| F3 | PASS | Changing snacks from ₹270 to ₹220 gave ₹950 balance. Deleting books gave ₹1,010. Confirmations, cancellation and undo tested. |
| F4 | PASS | Combined mixed-case search, expense type, category and inclusive dates returned one matching row. Reset restored the list. |
| F5 | PASS | ₹900 balance, ₹600 category chart and ₹400 reserved toward ₹2,000 with deadline and 20% progress. |
| F6 | PASS | Spending share moved from 45% to 40% to 44.9%. ₹80/day pace responded to reservations and deadline rollover, including today and overdue states. |

## Financial audit

[Independent fixtures](FINANCIAL_ENGINE.md) use 13 December 2026 with a 2 January 2027 goal. Actual amounts are whole paise. Arithmetic checks reject overflow and malformed input. Dates use local days, bounded manual periods and a recurring anchor that returns from February’s last day to 31 March. Only explicit net savings drive estimates. Expected allowance, category caps and hypothetical returns add nothing to the ledger.

| Scenario | Verified result |
|---|---|
| Base | ₹900 − ₹400 reserved − ₹150 remaining essentials = ₹350 flexible. ₹50/day over seven days. Goal gap ₹1,600 over 20 days. |
| Buy ₹250 | ₹650 balance, ₹100 flexible. Goal stays at 20% and ₹80/day. Keeping and reserving the amount would give 32.5% and ₹67.50/day. |
| Buy ₹400 / ₹600 / ₹1,000 | ₹50 essential shortfall / ₹100 release and ₹85/day / −₹100 balance and ₹400 release respectively. Deadlines and actual storage unchanged. |
| Pay a planned ₹50 | After explicitly adjusting unpaid costs to ₹100, ₹850 − ₹400 − ₹100 still leaves ₹350. |
| Thresholds | 80%, exactly 100% and one paisa over a cap gave distinct states. Month rollover cleared spending against the limit. Goal marks 25, 50, 75 and 100% appeared once. |
| What-if | ₹20/day for 20 days on ₹400 projected ₹800, 40% and ₹1,200 remaining. Days beyond the deadline added nothing. |
| Grow | ₹500 at each month-end for 120 months at nominal 8% gave ₹91,473.02 on ₹60,000 deposited. At 180 months it gave ₹1,73,019.11 on ₹90,000. Twelve months at zero gave ₹6,000. At −12% the independent calculation gave ₹5,680.76. |
| Inflation and allocation | At 5% over ten years ₹1,000 becomes a ₹1,628.89 equivalent price with ₹613.91 purchasing power for a fixed ₹1,000. An equal mix at −20% and +10% gave −5%. With both falling it gave −15%. |

[Fixtures and projections](../src/tests/projections.test.ts), [integrity](../src/tests/integrity.test.ts), [transfers](../src/tests/transfer.test.ts) and [simulator journeys](../e2e/m32.spec.ts) distinguish simulations from explicit actions. The wishlist and lesson check save their own metadata only. Preview and Grow tests compare serialized storage before and after interaction.

## Quality, privacy and performance

- Strict cached clean install, TypeScript, ESLint, Vitest, coverage, Vite build and production-preview Playwright all passed. The 112 tests include domain and integration checks. 48 Chromium and 48 WebKit browser cases passed. Domain coverage was 206/207 branches (99.51%) and 246/246 lines. Across domain, application, storage and store the result was 545/591 branches (92.21%) and 566/585 lines (96.75%). React UI behaviour is tested separately.
- Failing writes, corrupt or unknown versions, stale edits, time-limited undo, category integrity, demo isolation, formula-like CSV fields and failed JSON replacement were exercised. No external request occurred during the populated route audit. The two explicit SEBI destinations open only when selected. No participant data or credentials found in the reviewed app and release files. Retain package attribution.
- One active editing tab per workspace. LocalStorage cannot provide compare-and-swap across tabs. Backup contents are plain text with a 2 MiB restore cap. Workspace labels prevent accidental mixing, not malicious relabelling. Site-data deletion can lose records. Settings and exports explain those limits.
- Main JavaScript moved from 501.00 kB (159.60 gzip) at M5 to 490.25 kB (156.77 gzip) at M6. CSS is 8.77 kB gzip. Lazy JS gzip sizes in kB are 3.68 for Before You Buy, 3.78 for Grow, 0.69 shared scenarios, 1.29 Transfer, 1.34 Feedback and 27.81 for the shared timeline. One installed copy each of React, Motion and GSAP. See [licenses](TOOL_AND_LICENSE_REGISTER.md).
- Motion for React controls transitions, sheets, bars and outcomes. GSAP 3.15.1 and @gsap/react 2.1.2 coordinate scoped original SVG sequences. A wallet token and pulse or a transfer toward a goal take about 570 ms. Expenses use a 180 ms check and row reveal. Threshold seals add progressively more rays and a completion star. An award can share a single confirmation. Reduced motion uses a static icon and text. Persistence precedes every success and awards do not replay on restore, refresh or undo.
- The six automated Quick Add journeys took 299–391 ms. Five price changes per engine took 5–18 ms to the next animation-frame callback on this host with correct text. These measurements exclude human typing and do not establish frame rate, paint latency or student speed. No Lighthouse score was measured.

## Production screenshots and design review

Chromium, fictional demo, expanded page heights except for Quick Add. The v1.3 purchase design retains one price, immediate result, goal progress, unchanged date, daily pace, alternative and optional explanation. The working version adds a demo banner, budget preview, wishlist and explicit logging. What-if remains separate. The 320px audit prompted a calendar label fix. Themes, focus, Escape, long category names, chart equivalents and twofold CSS zoom were exercised. Browser-native zoom and assistive technology still require hands-on checks.

| Screen | Mobile width | Desktop width |
|---|---|---|
| Home | [390px](qa/m6-home-390.png) | [1440px](qa/m6-home-1440.png) |
| Activity and calendar | [390px](qa/m6-activity-390.png) | [1440px](qa/m6-activity-1440.png) |
| Plan | [390px](qa/m6-plan-390.png) | [1440px](qa/m6-plan-1440.png) |
| Insights | [390px](qa/m6-insights-390.png) | [1440px](qa/m6-insights-1440.png) |
| Quick Add | [390px](qa/m6-entry-390.png) | [1440px](qa/m6-entry-1440.png) |
| Before you buy | [390px](qa/m6-buy-390.png) | [1440px](qa/m6-buy-1440.png) |
| What-if savings | [390px](qa/m6-what-if-390.png) | [1440px](qa/m6-what-if-1440.png) |
| Grow | [390px](qa/m6-grow-390.png) | [1440px](qa/m6-grow-1440.png) |
| Settings | [390px](qa/m6-settings-390.png) | [1440px](qa/m6-settings-1440.png) |

## Exactly 50 approved capabilities

PASS is scoped to tested functionality. PARTIAL means the software path passed and a named acceptance condition still needs a person or real hardware. The [CSV matrix](FEATURE_STATUS.csv) gives the criterion, location, evidence file, implementation and limits for every row. Browser evidence covers the related workflow. Financial boundaries also use domain tests.

| ID | Capability | Status | Evidence summary |
|---|---|---|---|
| P0-01 | Financial dashboard | PASS | F5 · Empty and signed lifetime totals, allocation and CRUD verified. |
| P0-02 | Income recording | PASS | F1 · Pocket money, gifts, rewards and other income tested. |
| P0-03 | Expense recording | PASS | F1 · Positive spending, notes, backdates and reserve consent tested. |
| P0-04 | Transaction history | PASS | F2 · Newest first, reload and persistent profile reopening tested. |
| P0-05 | Edit/delete | PASS | F3 · Edit, confirm deletion and undo with reserve restoration tested. |
| P0-06 | Search/filters | PASS | F4 · Combined search, type, category and inclusive dates, reset and unchanged totals. |
| P0-07 | Spending charts | PASS | F5 · Expense-only SVG, text shares, zero state and live changes tested. |
| P0-08 | Savings goal | PASS | F5 · Create, edit, target reduction, invalid deadline and delete tested. |
| P0-09 | Goal progress | PASS | F5 · Reserve, release, insufficient funds and reached state tested. |
| P0-10 | Daily savings needed | PASS | F6 · Daily pace, local midnight, due, overdue and completion tested. |
| P0-11 | Dynamic spending alerts | PASS | F6 · Spending share and goal messages updated after changes. |
| P0-12 | Local persistence | PASS | F2 · Reopen, quota retry, damaged/unsupported records, unavailable storage and stale drafts tested. |
| P0-13 | Financial/input validation | PASS | F1–F6 · Invalid inputs preserve drafts. Signed balances and safe arithmetic covered. |
| P0-14 | Responsive UX | PARTIAL | Six widths from 320 to 1440, populated routes, focus and 2x CSS zoom passed. |
| P1-15 | Purchase Impact Simulator | PASS | Purchase, save, Grow, budget and wishlist journeys integrated. |
| P1-16 | Safe-to-Spend Planner | PASS | Manual horizon, no estimate without period, commitments, shortfall and removal passed in both engines. |
| P1-17 | Quick Add | PARTIAL | Recent options and one-save journey passed. Three clicks plus amount. Real student timing pending. |
| P1-18 | Small Spending Detector | PASS | Seven-day inclusive ₹50 count, amount and breakdown |
| P1-19 | Goal feasibility | PASS | Explicit total or anchored cadence only, gap and surplus |
| P1-20 | Flexible allowance | PASS | Manual or refill period, no assumed ledger entries |
| P1-21 | What-if Savings | PASS | Separate daily or total deadline-capped scenario |
| P1-22 | Interactive demo | PASS | Demo entry, edits, reload, reset, exit and normal ledger isolation passed in both engines. |
| P2-23 | Needs vs Wants | PASS | Optional expense classification and weekly totals |
| P2-24 | Category budgets | PASS | Calendar month spending and editable limits |
| P2-25 | Budget alerts | PASS | Exact threshold and purchase effects |
| P2-26 | Weekly review | PASS | Seven-day review with lifetime goal label |
| P2-27 | Spending trends | PASS | ₹600 vs ₹400 showed ₹200 more and 50.0%. No percentage on zero baseline. |
| P2-28 | Habit detection | PASS | Repeated categories with at least three entries |
| P2-29 | Rule-based insights | PASS | Prioritized unique observations |
| P2-30 | Contextual financial learning | PASS | Opened and closed income, spending, budgeting, planning and opportunity cost details with unchanged storage. |
| P2-31 | Essential expense reservation | PASS | ₹50 planned payment with explicit ₹100 remainder keeps ₹350 flexible. |
| P2-32 | Savings milestones | PASS | One event per crossed goal threshold |
| P3-33 | Interactive onboarding | PASS | Start, skip, demo and persistence |
| P3-34 | Custom categories | PASS | Case-insensitive duplicates, rename and archive with retained history |
| P3-35 | Frequent transaction shortcuts | PASS | Repeat prefills without writing |
| P3-36 | Spending calendar | PASS | Day filters, reset, month navigation and leap dates |
| P3-37 | Wishlist/cooling-off | PASS | Reconsideration and isolated price handoff |
| P3-38 | Financial habit achievements | PASS | Record, learning and goal awards persist without replay |
| P3-39 | Light/dark mode | PASS | System, Light and Dark across routes and boot |
| P3-40 | Micro-interactions/animation | PARTIAL | StrictMode, static motion, save interruption, milestone and badge tested. Device performance pending. |
| P3-41 | Exportable financial reports | PASS | All or dated records with text guards and quote escaping |
| P3-42 | Local backup/restore | PASS | Local preview, confirmation, quota, stale, invalid and demo safeguards |
| INV-01 | Wealth Growth Simulator | PASS | Month-end and annual projection, interactive graph and loss states |
| INV-02 | Spend / Save / Hypothetical Growth | PASS | Flexible-funds and principal caps, three scenarios and Grow handoff |
| INV-03 | Start Early Simulator | PASS | Same end month and contribution comparison |
| INV-04 | Risk and Reward | PASS | Interactive loss, flat and gain examples |
| INV-05 | Investment types | PASS | Five neutral product explanations |
| INV-06 | Inflation Simulator | PASS | Future prices and real purchasing power |
| INV-07 | Diversification demonstration | PASS | 50/50 loss, both down and complementary weights |
| INV-08 | Scam awareness | PASS | Five examples, warning check and official links |

## Remaining decisions and next steps

1. Check the selection deadline with a guardian immediately. The supplied [brief](PROJECT_BRIEF.md) says 13 December 2026 at 11:59 PM IST for selection, 18 December for slot booking and 19 December for submission. Portal status has not been verified.
2. Complete the [manual checklist](MANUAL_QA_CHECKLIST.md). Native Safari WebDriver declined automation. No system setting changed. No physical phone, real keyboard, VoiceOver, participant timing or comprehension session was completed. Gates A through C remain open for these cross-cutting checks.
3. Explain the worked example independently with the [presenter guide](PRESENTER_GUIDE.md). Review the [README](../README.md) and AI disclosures, then rehearse the [video script](VIDEO_SCRIPT.md). No recording or independent participant sign-off is claimed.
4. Stop at M6. Gate D has not run. Public repository, production URL and video access are outside this authorization. Any later release requires separate participant direction, eligibility and guardian review.
