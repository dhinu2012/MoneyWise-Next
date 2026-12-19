# MoneyWise M7 · Local candidate review

14 December 2026 IST · branch `codex/phase-2` · English only

**Ready for participant review.** The automated gate passed. Four acceptance items need manual evidence. The participant's initial review supplied no detailed results. M7.1 can be considered after review and separate authorization. No further milestone, merge, public repository, deployment, external account action or submission was performed.

| Scope | Implemented | Automated and browser evidence | Local PASS | Partial | Failed or blocked IDs |
|---|---:|---:|---:|---:|---:|
| Phase 1 | 50 | 50 | 47 | 3 | 0 |
| Phase 2 | 8 | 8 | 7 | 1 | 0 |
| Active total | 58 | 58 | 54 | 4 | 0 |

Local PASS means the feature-specific local criteria passed. Partial means the automated journeys passed and an explicit acceptance step remains. The shared device and competition checks still apply to the whole candidate. Full real-world verification remains open. P4-47 is a historical removal by participant decision, excluded from all totals. No language infrastructure was present or added. Indian rupees, number grouping and calendar conventions remain.

## Baseline and recovery

The original main checkpoint is `24111364fdb3f42ef8422c0b3b7ed00a6b89200b`. Preflight repeated 112 Vitest cases and 96 Chromium/WebKit cases before the new stages. Main is unchanged. Three pre-existing untracked duplicate records remain untouched. No dependency or lockfile change.

| Local stage | Git | Logic and integration | Browser cases |
|---|---|---:|---:|
| M6 baseline | 2411136 | 112 | 96 |
| M7-A data migration | 1c80afa | 115 | 96 |
| M7-B advanced management | c5de464 | 119 | 102 |
| M7-C forecasting and practice | 8c086cb | 122 | 104 |
| M7-D Habit Points | 6fd6d84 | 125 | 108 |
| M7-E PWA and Offline Functionality | d852f8d | 125 | 112 |
| M7-F integrated audit | Commit introducing this report | 128 | 130 |

Use `git log --oneline main..codex/phase-2` for the complete sequence. Each stage reruns earlier cases. Counts are cumulative by suite, never additive across stages.

## Mandatory organizer acceptance

[Production tracker journeys](../e2e/m2-tracker.spec.ts) and [route audit](../e2e/m6.spec.ts) passed in both engines. Additional [Phase 2 journeys](../e2e/m7f.spec.ts) cover disclosures, forecast, principal exposure and side effects.

| Requirement | Evidence in the running production build | Local result |
|---|---|---|
| F1 | Reject invalid amount, category and date, accept income and expenses through Quick Add | PASS |
| F2 | Reload and inspect newest-first entries, including dates and same-day order | PASS |
| F3 | Edit food from ₹270 to ₹220, see ₹950 balance, delete and undo, confirm required releases | PASS |
| F4 | Search part of a category, combine type, category and inclusive dates, reset, filter by wallet | PASS |
| F5 | ₹1,500 received, ₹600 spent, ₹900 balance, chart, dated target ₹2,000, ₹400 reserved and 20% progress | PASS |
| F6 | Food share 45% changes to 40% on edit. Dated goal shows ₹80 per day, due today and overdue states | PASS |

## Walkthrough and financial review

The [presenter guide](PRESENTER_GUIDE.md) explains all eight tools. The [fixture sheet](PHASE_2_FINANCIAL_FIXTURES.md) gives independent expected amounts. The [model](PHASE_2_DATA_MODEL.md) and [calculation contract](FINANCIAL_ENGINE.md) describe invariants and rounding.

- **P4-43** reserves belong to individual goals. The primary goal is protected first. A transfer moves existing reserved money between goals. A purchase shows each proposed release before confirmation. Cancelling keeps the original bytes.
- **P4-44** principal and repayments affect cash and outstanding amounts exactly once. Borrowing ₹100 and spending ₹25 from an otherwise empty workspace would leave ₹75 cash and a ₹25 repayment gap. The audit corrected a misleading positive verdict in this case. Partial payments, editing, removal and overpayment refusal are tested.
- **P4-45** moving ₹200 into Cash and spending ₹20 there leaves General ₹700 and Cash ₹180. Combined money is ₹880. Only ₹20 is spending. A failed or replayed transfer cannot publish a partial balance.
- **P4-46** a 31 January monthly schedule reaches 29 February 2024 then 31 March. Only confirmed occurrences post. Edits and pauses preserve posted dates. Deleting a schedule leaves ordinary history intact.
- **P4-49** an extra ₹250 takes the demo from ₹900 to a hypothetical ₹1,150. No-receipts mode stays at ₹900 without other commitments. Forecast protects liabilities, essentials and priority savings. The screenshot case also includes weekly expenses and a dated debt. Unconfirmed assumptions stay outside history.
- **INV-09** fictional ₹10,000 split equally at −20% and +10% leaves ₹9,500. Flat, both falling and rising paths give ₹10,000, ₹8,500 and ₹11,250 for one year. Save and reset change only the separate practice key. No trade rewards or financial advice.
- **HP** first entry 10, first reserve 15, completed reflection 10, each distinct check 10 and a correct weekly comparison 20. Levels span 50 HP. The rolling seven-day review can earn credit once per local Monday–Sunday window. Two zero totals count. A student can reach level 2 without a transaction. Points are learning evidence with no monetary value.
- **P4-48** Settings explains installation and offline readiness. The original icon, manifest and service worker are local. A physical installation remains pending.

The Phase 1 tests also reproduced ₹800 hypothetical savings and ₹1,200 remaining, ₹91,473.02 for 120 month-end contributions of ₹500 at hypothetical 8% nominal return, ₹1,628.89 future price and ₹613.91 purchasing power at 5% over ten years. Budget thresholds, edits, date boundaries, signed balances, clamped anchors and milestones passed. Budgets never consume money. Enter unpaid essentials separately from outstanding loans and scheduled costs to avoid counting an obligation twice.

## Storage, update safety and privacy

Follow the [migration guide](PHASE_2_MIGRATION_GUIDE.md) before opening older data. Schema 1 opens in memory without writing. The next successful intentional change persists schema 2. V1 and v2 JSON backups need a matching workspace type. Existing entry IDs, categories, primary goal, reservation, plan, preferences, wishlist, revision and earned badges survive conversion. Explicit legacy badges carry matching HP evidence. Restoring an older snapshot merges same-mode HP keys once. CSV covers movements with wallet, destination, principal label and ID. Practice preferences are outside ledger backups.

[Migration cases](../src/tests/migration.test.ts), [mixed cases](../src/tests/integrated.test.ts) and [update tests](../e2e/m7e.spec.ts) passed. A missing icon made a test worker install fail without displacing the working shell. A replacement worker waited while an open v1 draft was committed as v2. Closing the client activated the new version. Both browsers preserved those exact saved bytes and an unrelated cache. Fresh offline tabs, hash reload, entry, correction from ₹1,500 to ₹1,200, ₹400 reservation, 20% progress, ₹800 flexible, lazy routes and reconnect passed. The initial investigation corrected a cache miss caused by route fragments.

Cache contents are allowlisted static files. External education links need connectivity. The worker does not access financial records. Use one editing tab. Revision checks catch stale writes but localStorage lacks atomic cross-tab compare-and-swap. Intentional separate confirmations may record equal amounts. Device time drives dates. Browser clearing or eviction can remove local data. Keep backups private and retain the old v1 file for M6. Older builds cannot consume v2. Use distinct origins. No remote data service or authentication exists.

## QA and performance

- Clean offline lockfile install with strict peers and engines, TypeScript, ESLint, Vitest, coverage, Vite build and local preview passed. See [commands](../README.md) and [QA record](QA_REPORT.md).
- **128 Vitest checks in 18 files**. Grouped by suite, 85 unit and feature checks plus 43 integration-oriented cases across advanced, integrated, integrity, migration, points and transfer. The coverage run repeats the same tests. **130 Playwright cases** split evenly between Chromium and WebKit. No skipped gate cases.
- V8 domain coverage was 388/388 lines and 328/334 branches (98.20%). Combined domain, application, storage and store reached 97.17% lines, 92.92% branches, 95.24% statements and 94.71% functions. React is covered through browser journeys outside that denominator.
- Tested 320, 375, 390, 768, 1024 and 1440px. Checked control positions, overflow, accessible names, keyboard disclosure, focus and Escape, reduced motion, theme switching, CSS zoom and error handling. Device and assistive technology evidence is separate.
- Initial JS in kB raw / gzip went from M6 490.25 / 156.77 to M7-E 506.12 / 162.09 and M7-F 498.73 / 160.21. Final increase over M6 is 8.48 / 3.44. Deferring Activity and personal tools removed 7.39 kB raw from the entry chunk while retaining synchronous Quick Add. CSS is 8.84 kB gzip.
- Lazy gzip kB by chunk — Activity 1.38, Personal 2.23, FinanceTools 3.16, Forecast 2.98, Practice 1.51, Habits 1.63, Grow 4.02, BeforeYouBuy 4.18, scenarios 0.70, Transfer 1.39, Feedback 1.42 and timeline 27.81. Both engines measured **21 shell responses, 704,234 body bytes**. This excludes cache metadata, the worker script and user storage. Precache downloads the lazy files for offline access even though the initial UI defers execution.
- Motion for React updates level progress and the HP increment. Scoped GSAP timelines reveal original SVG badges and paired upward marks at a level change. Persistence completes first. Cleanup cancels replaced timelines and timers. Reduced motion displays static text. Restores, undo, refresh and duplicate keys produce no new reward.
- One 800 ms headless sample per engine and setting under parallel test load measured the next animation callback after an automated income save. The saved text and points were present by that callback. Chromium with motion / reduced was 16.2 / 16.8 ms and WebKit 18 / 28 ms. Largest subsequent callback gaps were 17.7 / 17.5 and 39 / 25 ms respectively. This limited sample cannot isolate animation cost or predict physical performance. No student speed or Lighthouse result is inferred.
- No package changes from M6. React 19.3.1, Motion 15.0.2, GSAP 3.15.1 and @gsap/react 2.1.2 remain locked. OpenAI Codex provided substantial implementation, testing, visual inspection, artwork and documentation assistance. See [resource disclosure](TOOL_AND_LICENSE_REGISTER.md).

## Production captures

Chromium production preview with fictional data and a controlled date. Two viewport widths, with full page height for the first two rows and the actual practice section for the third.

| Screen | Desktop light | Mobile width dark |
|---|---|---|
| Forecast | [1440](qa/m7-forecast-1440.png) | [390](qa/m7-forecast-390.png) |
| Habit Points and review | [1440](qa/m7-insights-1440.png) | [390](qa/m7-insights-390.png) |
| Fictional portfolio | [1440](qa/m7-portfolio-1440.png) | [390](qa/m7-portfolio-390.png) |

## Participant decision

1. With a guardian, check the actual problem selection and eligibility immediately. The supplied [brief](PROJECT_BRIEF.md) lists 13 December 2026 for selection, 18 December for screening slot booking and 19 December for submission, each at 11:59 PM IST. Portal status is unverified.
2. Use a separate profile and production preview. Complete the [manual checklist](MANUAL_QA_CHECKLIST.md) for physical phone, native Safari, soft keyboard, real-device motion, installation, entry timing and student understanding. Record the device and observed result for each.
3. Rehearse the [eight new tools](PRESENTER_GUIDE.md) and [mandatory demonstration](VIDEO_SCRIPT.md). Review the primary-first rule, loan coverage, HP progression and update behaviour. Provide a separate decision before refinements or merging.

## Combined acceptance matrix

Every row is implemented with local automated evidence. The [feature tracker](FEATURE_STATUS.csv) includes locations, evidence paths and remaining limitations. PASS and PARTIAL refer to the definitions above.

### Phase 1

| ID | Capability | Acceptance | Result |
|---|---|---|---|
| P0-01 | Financial dashboard | Received, spent and signed balance match ledger, update after all CRUD, empty state is honest. F5 | PASS |
| P0-02 | Income recording | Valid income increases received and balance, date and category required, invalid entries rejected. F1 | PASS |
| P0-03 | Expense recording | Valid expense increases spent and reduces balance, optional note, invalid entries rejected. F1 | PASS |
| P0-04 | Transaction history | All records accessible in specified newest-first ordering, persist on reopening. F2 | PASS |
| P0-05 | Edit/delete | Correct/remove any entry, all derived values update, confirm reserve release and destructive actions. F3 | PASS |
| P0-06 | Search/filters | Case-insensitive category/note search, inclusive date range, category and type filters combine, clear resets, no global total mutation. F4 | PASS |
| P0-07 | Spending charts | Expense-only category chart, accurate labels/shares and text alternative, empty state. F5 | PASS |
| P0-08 | Savings goal | Create/edit/delete one named or unnamed goal with positive amount and valid deadline. F5 | PASS |
| P0-09 | Goal progress | Explicit reserve/release changes progress, never counts as expense, handles achieved/shortfall. F5 | PASS |
| P0-10 | Daily savings needed | Correct rounded amount, days and due/overdue/achieved states. F6 | PASS |
| P0-11 | Dynamic spending alerts | Two required insights respond to data and dates, no fixed demo messages in normal mode. F6 | PASS |
| P0-12 | Local persistence | Records, goal and preferences survive refresh/reopen, errors shown, no server persistence. F2 | PASS |
| P0-13 | Financial/input validation | Reject invalid fields and unsafe arithmetic, valid negative balance shown, no NaN/Infinity or silent corruption. F1–F6 | PASS |
| P0-14 | Responsive UX | All mandatory tasks work on phone and laptop, no clipping/horizontal overflow at 320px, keyboard usable. F1–F6 | PARTIAL |
| P1-15 | Purchase Impact Simulator | Before/after values correct, insufficient/committed funds explained, simulation never mutates records. | PASS |
| P1-16 | Safe-to-Spend Planner | Correct F/days and shortfall, no fake estimate with absent settings. | PASS |
| P1-17 | Quick Add | Defaults today and relevant type/category, optional details collapsed, single explicit save, target 5 seconds for typical entry. | PARTIAL |
| P1-18 | Small Spending Detector | Correct count/sum for purchases ≤ threshold in last seven days, no income included. | PASS |
| P1-19 | Goal feasibility | Explicit net-saving assumptions drive projection, unknown/overdue inputs handled honestly. | PASS |
| P1-20 | Flexible allowance | Daily/weekly/monthly/irregular setup, manual horizon available, no phantom income. | PASS |
| P1-21 | What-if Savings | Correct projected additional amount and progress, assumptions shown, no actual mutation. | PASS |
| P1-22 | Interactive demo | One-click fictional scenario, visibly separate, edit and exit demo without altering normal workspace. | PASS |
| P2-23 | Needs vs Wants | Optional classification, unclassified shown separately, edit recalculates summaries. | PASS |
| P2-24 | Category budgets | Set/edit/remove monthly category caps, month-specific spend and remaining correct. | PASS |
| P2-25 | Budget alerts | Near/at/exceeded thresholds respond to ledger changes, no cap -> no alert. | PASS |
| P2-26 | Weekly review | Correct seven-day totals, category highlights, trends and current goal progress clearly distinguished. | PASS |
| P2-27 | Spending trends | Correct current vs previous seven-day expenses, zero-baseline handled. | PASS |
| P2-28 | Habit detection | Factual repeated category counts, minimum threshold, no unsupported behavioral inference. | PASS |
| P2-29 | Rule-based insights | Ranked, deduplicated, transparent contextual insights, updates after relevant changes. | PASS |
| P2-30 | Contextual financial learning | Optional short explanations of income, budgets, savings, opportunity cost etc. shown in context, dismissible. | PASS |
| P2-31 | Essential expense reservation | Enter remaining essential commitment estimate, flexible allowance decreases, ledger unchanged, clear shortfall. | PASS |
| P2-32 | Savings milestones | Accurate 25/50/75/100% thresholds, no repeated celebration or fake balance changes. | PASS |
| P3-33 | Interactive onboarding | Skip or start directly, demo option, no registration or personal information required. | PASS |
| P3-34 | Custom categories | Create unique case-insensitive name by type, rename updates references, archive used category rather than delete history. | PASS |
| P3-35 | Frequent transaction shortcuts | Suggest recent/frequent type-category entries, repeat prefills amount/date/category but requires explicit save. | PASS |
| P3-36 | Spending calendar | Month navigation and day selection, correct daily expense totals, day links to filtered records. | PASS |
| P3-37 | Wishlist/cooling-off | Store hypothetical item, amount and optional reconsider date, no actual expense or reserved funds unless confirmed, in-app revisit cue only. | PASS |
| P3-38 | Financial habit achievements | Award constructive, evidence-based achievements once, no coercive streak or comparison. | PASS |
| P3-39 | Light/dark mode | System, light and dark choices persist, contrast and charts readable in each. | PASS |
| P3-40 | Micro-interactions/animation | Save feedback, subtle transitions and milestone celebration, reduced motion supported, no blocked entry or layout instability. | PARTIAL |
| P3-41 | Exportable financial reports | Local CSV includes selected period or all records with clear scope, proper escaping and spreadsheet formula-injection protection, no transmission. | PASS |
| P3-42 | Local backup/restore | Download versioned JSON, validate and preview before replacement, invalid file leaves existing workspace unchanged, confirmation and backup option. | PASS |
| INV-01 | Wealth Growth Simulator | Monthly and one-off modes, editable hypothetical amounts, period and rates, contributions, signed gain/loss, accessible trend chart and assumptions, zero/negative and invalid inputs tested. | PASS |
| INV-02 | Spend / Save / Hypothetical Growth | Optional comparison using simulated purchase amount, reserve availability and goal gap respected, no mutation or implication of guaranteed gain. | PASS |
| INV-03 | Start Early Simulator | Two start dates with same end date, contribution and rate, disclose contribution totals, compare results and zero/negative cases. | PASS |
| INV-04 | Risk and Reward | Illustrate positive, zero and negative fictional outcomes, no probabilities or advice. | PASS |
| INV-05 | Investment types | Neutral, short explanations of savings accounts, deposits, stocks, mutual funds and gold, risks and access tradeoffs. | PASS |
| INV-06 | Inflation Simulator | Show future price and equivalent present purchasing power, zero inflation and input boundaries verified. | PASS |
| INV-07 | Diversification demonstration | Weights sum to 100%, weighted outcomes and both-assets-fall example, no recommended allocation. | PASS |
| INV-08 | Scam awareness | Fictional warning-sign scenarios and official SEBI educational links, no collection of personal data. | PASS |

### Phase 2

| ID | Capability | Acceptance | Result |
|---|---|---|---|
| P4-43 | Multiple goals | Independent goals, primary priority, funded allocations, milestones and confirmed releases | PASS |
| P4-44 | Borrow and lend | Separate principal movements, edit and delete, partial settlement, due cues and liability protection | PASS |
| P4-45 | Wallets | General, Cash and Digital reconcile with debt and atomic internal transfers | PASS |
| P4-46 | Recurring templates | Due and upcoming schedules, manual posting once, retained history and calendar anchors | PASS |
| P4-49 | Financial forecasting | Compare assumptions and scheduled flows over 7, 30 or 90 days without posting | PASS |
| INV-09 | Virtual investment sandbox | Independent fictional allocations, signed deterministic outcomes, risk reflection and reset | PASS |
| HP | Habit Points | One award per eligible event, accessible learning, progression and post-save feedback | PASS |
| P4-48 | Progressive Web App | Install metadata, offline writes and navigation, safe updates and physical installation | PARTIAL |
