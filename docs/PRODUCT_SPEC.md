# MoneyWise — Product Specification

**M7 scope amendment · 14 December 2026 IST**
See [active status and test evidence](FEATURE_STATUS.csv). Phase 1 sections describe the original defaults. The M7 extension below takes precedence on this branch.
**Competition:** IGNITE AI BUILDATHON 2026 — BUILD, Financial Literacy  
**Companion source:** `PROJECT_BRIEF.md` v1.0 (official requirements consolidated from supplied rules, problem statement and portal instructions). In any conflict, official organizer rules prevail. This file supersedes earlier proposed product/savings defaults, not official rules.

## 1. Product intent and boundaries

MoneyWise is a student-first, browser-based pocket-money and savings tracker. Its promise: **Understand the impact of every rupee.** It connects recording money, understanding habits, evaluating choices and improving financial literacy. Primary audience: school students (design hypothesis: ages 12–18); secondary audience: older students with limited allowances. Use Indian rupees and plain English. Treat audience assumptions as hypotheses, not results of primary research.

### Participant-approved decisions

| Decision | Approved choice |
|---|---|
| Phase 1 | All 50 capabilities: original 42 P0–P3 plus INV-01–08; mandatory functionality passes first |
| Grow | INV-01–08 approved; educational, isolated from ledger; nested under Plan |
| Phase 2 | 8 additional capabilities on a separate local branch, 58 combined |
| Savings model | Explicit savings reservation, not automatic entire-balance savings |
| Visual personality | Hybrid: mature premium fintech foundation, playful student-friendly accents |
| Financial tracking | Minimal entry: amount/category, sensible type/date defaults, optional detail |
| Financial intelligence | Contextual intelligence, not compulsory lessons or separate course |

### Product constraints

- No authentication, registration, server-side storage, bank linking, UPI/payment integration, cloud sync or external financial-data APIs. Static client-side application; browser persistence only. No external AI required. No paywall or advertising.
- Educational/demo use only. Use fictional/sample information only; never solicit personal identifiers, real bank details, secrets or sensitive financial information. All examples, screenshots and video use fictional records. Insights are educational arithmetic, not investment or financial advice.
- Individual participant must understand, direct, test and explain the work. AI assistance is permitted and must be disclosed, alongside every actual library, builder, API and third-party resource in README and submission form. Respect licenses, age requirements and guardian involvement. No invented research, tests, commits or authorship claims.
- No irreversible submission without participant approval. Refer to brief for deadlines, slot booking and submission links.

### Success criteria

Mandatory F1–F6 pass on laptop and mobile; financial calculations match independently worked examples; users can enter a transaction, see a goal and simulate a purchase without instructions. Internal score ambition 95+/100, not guaranteed. Quick Add under 5 seconds for ordinary entries is a usability target, not an achieved result. Prefer a reliable and intuitive product over feature quantity if schedule slips; any scope cut must be recorded and approved.

## 2. UX architecture and principles

Four proposed primary destinations: **Home** (current situation), **Activity** (transactions), **Plan** (future decisions), **Insights** (habits). Universal Quick Add, accessible from all four; settings is a secondary utility, not a primary tab. Mobile bottom navigation and desktop compact navigation are proposed patterns, subject to design research. Purchase Impact is prominently accessible on Home and Plan. Before You Buy is a dedicated, goal-centred single-input experience; What-if Savings is a separate, linked experience. Both use shared financial functions. See DESIGN_HANDOFF.md for approved prototype v1.3 presentation rules. Within Plan, show goal and allowance first; budgets, wishlist and Grow are secondary. Grow is accessible without a goal or transactions; no fifth tab. In Insights, show the most relevant insight and category chart first; deeper analytics are expandable. Home must include received, spent, balance, a spending chart and goal progress when configured, even if compact; use meaningful empty states rather than fabricated numbers. Recent activity is limited; link to full history. Show at most two primary insight cards at once; additional insights are accessible in Insights.

- Minimal data entry: default to expense and today; visible amount and category, easy income toggle; date editable; note and classification in optional details. Do not silently save until confirmed. No mandatory profile or allowance questionnaire. Keep commonly used actions one to three interactions from main views; entry typing is not included in tap count.
- Progressive disclosure: reveal planning inputs, filters, explanation, backup and preferences only when useful. No nested maze of dialogs; use accessible sheets/dialogs or inline expansion, preserve back navigation and focus. Never conceal mandatory functionality.
- Hybrid visual personality: clear typography and hierarchy, calm neutral surfaces, restrained accent colors, friendly illustrations or milestone moments only where useful. No excessive decorative animation; respect reduced motion and never convey financial state through color alone. Final palette, typography, component tokens and breakpoints beyond minimum QA targets belong to the design system.
- Non-judgmental language; distinguish estimates from facts. No pressure to skip essentials, no shame or competitive financial leaderboards. Optional learning and achievements are dismissible. Use accessible chart summaries and direct labels.
- First launch: short optional intro with Start tracking and Explore demo. Starting tracking goes to empty workspace and first-entry affordance. No personal name required. Demo is isolated and visibly labeled; exit returns to unchanged normal workspace. No mandatory setup before recording.

## 3. Financial model — implementation defaults

These are proposed implementation semantics derived from approved explicit reservation. Participant may revise before development; changes require updated tests. They are not additional official requirements.

### 3.1 Ledger and dates

- One currency INR; represent money as nonnegative safe integer paise per transaction; signed balance is computed. Parse decimal input as text, at most two fractional digits; reject blank, nonnumeric, NaN, Infinity, zero, negatives, exponent notation, overprecision and unsafe amounts/aggregate sums. Format in Indian grouping with up to two decimal digits. A new transaction may be income or expense, with a required category, a valid local calendar date no later than today, and optional short note (proposed max 120 characters). Future transactions are not recorded as actual entries; planning has separate fields. A future target date is valid. Do not use floating-point rupee arithmetic for ledger amounts.
- Use local calendar dates `YYYY-MM-DD`, validated by actual Gregorian day/month/year. Today uses browser local date; date differences are calendar-day differences, not elapsed 24-hour intervals. This week = today and preceding six days; previous week = the seven days immediately before that. Date-range filters inclusive. Monthly budgets use local calendar month. History sorted by transaction date descending, creation timestamp descending, then stable ID. Recency shortcuts use creation time, not backdated transaction date.
- Total received I = sum of income. Total spent X = sum of expense. Balance B = I − X. Negative balance is allowed as an honest representation of incomplete/overspent records, visibly labeled; do not invent credit or silently correct it. Do not confuse balance with discretionary spending. Ledger totals are derived, never stored independently as editable values. Dashboard totals always all-time; explicitly label other periods in charts/insights. Activity filters do not modify global totals.
- Category share = category expense sum / total expense in same period × 100; no expenses means no percentage (show empty state). Round display to one decimal where helpful; rounding may produce totals not exactly 100%; raw chart segment weights use exact amounts. Exclude income from expense charts.

### 3.2 Explicit savings and essentials

- One active goal in Phase 1, optional name, positive target T, chosen deadline, explicit reservation R (initial 0). User can reserve or release amounts manually. Reservation is an allocation of existing balance, never a transaction, new income or expense. Goal progress = min(100%, R/T × 100). Remaining = max(0,T−R). Do not allow R greater than T or max(0,B). Saving beyond goal not needed in Phase 1; goal target reduction that would release excess requires confirmation. Goal deletion confirms release; completion does not automatically remove reserved money. Goal spending is an actual expense recorded explicitly; never invent a transaction on goal completion.
- On an income/expense addition, edit or deletion that would lower B below R, preview the new balance and necessary reservation release; confirm before applying the ledger change and set R to min(old R,max(0,new B)). Cancel leaves both unchanged. Later income does not silently restore released reserves. All dependent views update immediately after commit. No hidden goal allocation. Undo immediately after deletion restores transaction and prior reservation together only if no intervening mutation; otherwise offer explicit re-entry rather than overwrite newer data.
- Planned essentials E are an optional user-maintained amount for the selected planning period (remaining expected essential costs, not already recorded expenses). Entering E is not a transaction. If the student pays a planned essential, give an optional link to update remaining commitments; no automatic matching. Explain that E is a remaining estimate, which must be reviewed after actual purchases, edits or period changes. Never subtract a recorded expense a second time as a paid commitment. E may exceed available money as a plan; show shortfall rather than erase commitment or reserve. Keep E and goal reservation separate.
- Flexible funds F = max(0,B−R−E); plan shortfall = max(0,R+E−B). If B is negative, show negative ledger balance and no flexible funds. The plan does not forbid recording real expenses. Label total balance as including reserved funds; call F “Available for flexible spending” or “Planned spending money.”
- Goal days D = local target date minus local today. If remaining is zero, show achieved regardless of date. If D > 0 and remaining > 0, daily savings needed = ceil(remaining paise / D), displayed in rupees (round upward to paise). If D = 0, show amount still needed today, not division. If D < 0 and incomplete, show overdue and allow date adjustment. Past dates accepted for existing/edited goal history and overdue state; no impossible dates. No goal -> neutral create-goal invitation; no false projections.

### 3.3 Planning, forecasts and simulation

- Allowance planner supports daily, weekly, monthly and irregular modes. Optional expected allowance amount and next date are user assumptions, never recorded income. A flexible planning period is selected as number of days from today, including today (minimum 1); show its end date. For predictable allowance next date, default planning period = days until refill (today to day before next refill); if date is today/past, prompt update or manual period. Irregular mode never assumes a refill or extrapolates income.
- Safe-to-Spend = floor(F / planning days) in paise, with unallocated rounding remainder left in balance. It excludes hypothetical future income; if plan missing, show optional setup not misleading estimate. Show formula and shortfall. It is an educational estimate, not a promise or instruction to spend.
- Goal feasibility: compare remaining amount with student-entered expected **net amount available to reserve** per chosen cadence or explicit total over target horizon. Label assumptions; do not infer future income from historical receipts. For recurring net amounts, count only occurrences on/after today's date and on/before target date based on explicit first date and cadence; monthly dates clamp to last day of month while preserving original anchor day. If inputs are unknown, show required amount but no feasibility verdict. Show estimated shortfall or sufficient projected amount; overdue and due-today states override inappropriate projections. Avoid guaranteeing a goal or labeling a person financially responsible/irresponsible.
- Purchase Impact: positive hypothetical purchase P. B' = B−P; R' = min(R,max(0,B')); E' = E (assume optional/unplanned purchase); F' = max(0,B'−R'−E). Compare balance, flexible funds, potential reserve release, goal progress, daily savings needed, and category budget if category selected. Explain any essential plan shortfall, insufficient balance and reserve release. Do not mutate ledger, goal, budget or plan unless user explicitly chooses Record and confirms a normal Quick Add form. For a planned essential purchase the user can update E separately after recording. No goal -> show balance and planning impact only. Never call a purchase affordable merely because ledger balance covers it; separate commitment shortfalls from balance shortfall.
- What-if Savings: student enters realistic hypothetical additional saving per day or total (positive or zero), and number of days; use a horizon no later than deadline for on-time projections. Additional amount = daily amount × days, or explicit total, checked for overflow. Projected reservation = min(T,R+additional); show additional amount, resulting progress and remaining gap; assume the additional amount is actually retained and available, not guaranteed by current balance. Do not add to actual balance or reservation. If simulating spending reduction, label assumption that this money would otherwise have been spent and that reduction is achievable. No valid future goal -> explain/setup. Both separate experiences share financial engine and calculation components.

### 3.4 Budgets, habits and intelligence

- Category budgets are optional positive caps for expense categories per calendar month, with current-month spend and remaining/overrun. Threshold proposal: near limit at 80% up to below 100%, at limit exactly 100%, exceeded above 100%; no cap -> no alert. Expense edits/delete immediately update. Caps are not allocations, so never subtract category caps from balance or duplicate E.
- Needs/Wants classification is optional and student-selected (`need`, `want`, `unclassified`); show unclassified separately, never infer that all food/transport is optional. Use neutral wording.
- Small spending default threshold ₹50 inclusive (positive individual expenses only), compare last seven days and show count, total and threshold. Spending trends compare current and previous seven days; absolute change always meaningful, percentage change only if previous period > 0. Habit detector groups repeated expenses by category in seven-day window; proposed threshold at least 3 occurrences, factual counts only. No claim of waste, addiction or abnormal behavior from small data. Weekly review uses the same seven-day window and labeled metrics, not calendar-week ambiguity.
- Insights are pure functions of current data plus planning settings and local date. Show required goal-date insight and category-share insight when applicable; show honest empty states otherwise. Additional insights ranked by relevance: actual shortfalls/overdue goals, budget alerts, then patterns and education. Deduplicate; recompute on mutations, page opening/date rollover. Every insight has explanatory inputs/formula and period available on demand. No claim of generative AI. No external calls. Financial learning appears within relevant actions and can be dismissed.
- Milestones at 25/50/75/100% of explicit reservation (proposed). Achievements reward constructive actions (first entry, reviewing a week, first reservation); no requirement to avoid necessary purchases. Avoid repetitive celebrations: record milestone event once per goal and keep historical achievements distinct from live progress. No shaming for setbacks. Demo achievements never leak to normal workspace.

### 3.5 Grow — isolated investment education (approved scope; proposed calculation defaults)

- Grow is a client-side educational lab, never a brokerage, recommendation tool or real investment account. No quotes, external financial APIs, product referrals, real security names, trade execution, or guaranteed returns. No personal profile or actual balance required. All scenarios fictional/hypothetical; allow negative and zero returns. Provide assumptions next to outputs, not only in a footer. No changes to ledger, goals, essentials, budgets or reserves; inputs can be transient in component state. No new financial entity or transaction type.
- Growth: use nominal hypothetical annual rate r as a decimal, monthly periodic rate i=r/12, n=12×years (whole months), contribution C at end of each month. FV=C×((1+i)^n−1)/i when i≠0; FV=C×n when i=0. For a one-off amount A use annual compounding A×(1+r)^years, explicitly distinguish this convention from monthly contributions. Total contributions and signed gain/loss displayed separately. Default examples are illustrative, not expected returns; show negative/zero/positive scenarios side by side. Exclude fees, taxes, inflation unless specifically modeled. Round only for display; never add these values to ledger. Proposed input limits: 0–₹1,00,000 per contribution or lump sum, 1–360 whole months for monthly mode, 1–30 whole years for lump sum; annual hypothetical return −50% to +30%; reject nonfinite, out-of-range and unsafe outputs. Use accessible numeric fields alongside sliders. No promise of real-world outcomes from constant-rate examples.
- Purchase comparison uses the hypothetical cost as a one-off amount, subject to Grow input limits; show spend now, potential reserve allocation constrained by actual unreserved funds and goal gap, and hypothetical growth as distinct scenarios. Do not imply that an unaffordable purchase can be invested or that spending is inherently wrong. Never reserve or post automatically. No goal -> show saving as an abstract option, not actual allocation. Label assumptions and make link optional.
- Start Early: compare two fictional start dates at common ending date, same monthly contribution/rate, show contributions and final values separately; clarify unequal contribution totals. Risk & Reward: independent fictional outcomes for a fixed principal (e.g. −25%, 0%, +8%, +20%); no implied probabilities or forecasts. Investment types: neutral explanations of bank savings, fixed deposits, stocks, mutual funds and gold, including liquidity/risk distinctions; no ranked recommendations. Inflation: future price = current price×(1+f)^years; equivalent purchasing power = amount/(1+f)^years; hypothetical f 0–20% and 1–30 years; reject invalid values.
- Diversification: fictional asset A and B with user-adjustable weights summing to 100%, compare single-asset vs mixed outcomes using weighted returns; include scenario where both fall, explain it cannot prevent losses. Scam awareness: short fictional examples of assured returns, pressure and unverified tips; reveal warning signs and link to SEBI Investor education, no sensitive data or contact collection. All educational copy is neutral and optional; no gamified trading or incentives to invest real money.
- Educational content sources: SEBI Investor (https://investor.sebi.gov.in/personalinvestments.html, https://investor.sebi.gov.in/investment-thingsbeforeinv.html, https://investor.sebi.gov.in/spot-any-scam.html, https://investor.sebi.gov.in/moneymatters-powerofcom.html). Paraphrase with attribution; disclose actual resources used in README. These sources support concepts, not the chosen hypothetical rates.

## 4. Feature register — Phase 1 (50 capabilities)

IDs retain original priority ordering. These are capability-level acceptance criteria; multiple capabilities can share a screen, component or test. F1–F6 refer to mandatory brief requirements. Priority tags indicate order, not independent official marks. All statuses initially NOT IMPLEMENTED / NOT VERIFIED.

| ID | Feature | Surface / dependency | Acceptance criterion |
|---|---|---|---|
| P0-01 | Financial dashboard | Home / ledger | Received, spent and signed balance match ledger; update after all CRUD; empty state is honest. F5 |
| P0-02 | Income recording | Quick Add / ledger | Valid income increases received and balance; date and category required; invalid entries rejected. F1 |
| P0-03 | Expense recording | Quick Add / ledger | Valid expense increases spent and reduces balance; optional note; invalid entries rejected. F1 |
| P0-04 | Transaction history | Activity / ledger | All records accessible in specified newest-first ordering; persist on reopening. F2 |
| P0-05 | Edit/delete | Activity / ledger, reservation | Correct/remove any entry; all derived values update; confirm reserve release and destructive actions. F3 |
| P0-06 | Search/filters | Activity / history | Case-insensitive category/note search, inclusive date range, category and type filters combine; clear resets; no global total mutation. F4 |
| P0-07 | Spending charts | Home, Insights / ledger | Expense-only category chart, accurate labels/shares and text alternative; empty state. F5 |
| P0-08 | Savings goal | Plan / goal | Create/edit/delete one named or unnamed goal with positive amount and valid deadline. F5 |
| P0-09 | Goal progress | Home, Plan / reservation | Explicit reserve/release changes progress; never counts as expense; handles achieved/shortfall. F5 |
| P0-10 | Daily savings needed | Home, Plan / goal | Correct rounded amount, days and due/overdue/achieved states. F6 |
| P0-11 | Dynamic spending alerts | Home, Insights / ledger and goal | Two required insights respond to data and dates; no fixed demo messages in normal mode. F6 |
| P0-12 | Local persistence | All / storage | Records, goal and preferences survive refresh/reopen; errors shown; no server persistence. F2 |
| P0-13 | Financial/input validation | All / shared engine | Reject invalid fields and unsafe arithmetic; valid negative balance shown; no NaN/Infinity or silent corruption. F1–F6 |
| P0-14 | Responsive UX | All / design system | All mandatory tasks work on phone and laptop; no clipping/horizontal overflow at 320px; keyboard usable. F1–F6 |
| P1-15 | Purchase Impact Simulator | Home, Plan / engine | Before/after values correct; insufficient/committed funds explained; simulation never mutates records. |
| P1-16 | Safe-to-Spend Planner | Home, Plan / planning | Correct F/days and shortfall; no fake estimate with absent settings. |
| P1-17 | Quick Add | Universal / P0-02/03 | Defaults today and relevant type/category; optional details collapsed; single explicit save; target 5 seconds for typical entry. |
| P1-18 | Small Spending Detector | Insights / ledger | Correct count/sum for purchases ≤ threshold in last seven days; no income included. |
| P1-19 | Goal feasibility | Plan / goal, assumptions | Explicit net-saving assumptions drive projection; unknown/overdue inputs handled honestly. |
| P1-20 | Flexible allowance | Plan / planning | Daily/weekly/monthly/irregular setup; manual horizon available; no phantom income. |
| P1-21 | What-if Savings | Plan / goal, simulation | Correct projected additional amount and progress; assumptions shown; no actual mutation. |
| P1-22 | Interactive demo | Onboarding, settings / isolated store | One-click fictional scenario; visibly separate; edit and exit demo without altering normal workspace. |
| P2-23 | Needs vs Wants | Quick Add optional, Insights | Optional classification; unclassified shown separately; edit recalculates summaries. |
| P2-24 | Category budgets | Plan / categories | Set/edit/remove monthly category caps; month-specific spend and remaining correct. |
| P2-25 | Budget alerts | Home, Insights / budgets | Near/at/exceeded thresholds respond to ledger changes; no cap -> no alert. |
| P2-26 | Weekly review | Insights / ledger, goal | Correct seven-day totals, category highlights, trends and current goal progress clearly distinguished. |
| P2-27 | Spending trends | Insights / periods | Correct current vs previous seven-day expenses; zero-baseline handled. |
| P2-28 | Habit detection | Insights / ledger | Factual repeated category counts, minimum threshold; no unsupported behavioral inference. |
| P2-29 | Rule-based insights | Home, Insights / engine | Ranked, deduplicated, transparent contextual insights; updates after relevant changes. |
| P2-30 | Contextual financial learning | All / insight content | Optional short explanations of income, budgets, savings, opportunity cost etc. shown in context; dismissible. |
| P2-31 | Essential expense reservation | Plan / planning | Enter remaining essential commitment estimate; flexible allowance decreases; ledger unchanged; clear shortfall. |
| P2-32 | Savings milestones | Plan / goal | Accurate 25/50/75/100% thresholds; no repeated celebration or fake balance changes. |
| P3-33 | Interactive onboarding | First launch / state | Skip or start directly; demo option; no registration or personal information required. |
| P3-34 | Custom categories | Quick Add, settings / ledger | Create unique case-insensitive name by type; rename updates references; archive used category rather than delete history. |
| P3-35 | Frequent transaction shortcuts | Quick Add / ledger | Suggest recent/frequent type-category entries; repeat prefills amount/date/category but requires explicit save. |
| P3-36 | Spending calendar | Activity / ledger | Month navigation and day selection; correct daily expense totals; day links to filtered records. |
| P3-37 | Wishlist/cooling-off | Plan / simulator | Store hypothetical item, amount and optional reconsider date; no actual expense or reserved funds unless confirmed; in-app revisit cue only. |
| P3-38 | Financial habit achievements | Insights / local state | Award constructive, evidence-based achievements once; no coercive streak or comparison. |
| P3-39 | Light/dark mode | Settings / tokens | System, light and dark choices persist; contrast and charts readable in each. |
| P3-40 | Micro-interactions/animation | All / design system | Save feedback, subtle transitions and milestone celebration; reduced motion supported; no blocked entry or layout instability. |
| P3-41 | Exportable financial reports | Settings or Insights / ledger | Local CSV includes selected period or all records with clear scope; proper escaping and spreadsheet formula-injection protection; no transmission. |
| P3-42 | Local backup/restore | Settings / storage | Download versioned JSON; validate and preview before replacement; invalid file leaves existing workspace unchanged; confirmation and backup option. |

### Grow extension — approved Phase 1

| ID | Capability | Primary location | Acceptance criteria |
|---|---|---|---|
| INV-01 (P1) | Wealth Growth Simulator | Plan / Grow | Monthly and one-off modes; editable hypothetical amounts, period and rates; contributions, signed gain/loss, accessible trend chart and assumptions; zero/negative and invalid inputs tested. |
| INV-02 (P1) | Spend / Save / Hypothetical Growth | Plan / Purchase Impact | Optional comparison using simulated purchase amount; reserve availability and goal gap respected; no mutation or implication of guaranteed gain. |
| INV-03 (P2) | Start Early Simulator | Plan / Grow | Two start dates with same end date, contribution and rate; disclose contribution totals; compare results and zero/negative cases. |
| INV-04 (P2) | Risk and Reward | Plan / Grow | Illustrate positive, zero and negative fictional outcomes; no probabilities or advice. |
| INV-05 (P2) | Investment types | Plan / Grow | Neutral, short explanations of savings accounts, deposits, stocks, mutual funds and gold; risks and access tradeoffs. |
| INV-06 (P2) | Inflation Simulator | Plan / Grow | Show future price and equivalent present purchasing power; zero inflation and input boundaries verified. |
| INV-07 (P3) | Diversification demonstration | Plan / Grow | Weights sum to 100%; weighted outcomes and both-assets-fall example; no recommended allocation. |
| INV-08 (P3) | Scam awareness | Plan / Grow | Fictional warning-sign scenarios and official SEBI educational links; no collection of personal data. |

### Phase 2 · authorized 14 December 2026

Eight additions bring the total to 58. P4-43 goals, P4-44 borrowing and lending, P4-45 wallets, P4-46 schedules, P4-48 PWA and offline use, P4-49 forecasting, INV-09 fictional portfolio learning and HP Habit Points. P4-47 removed by participant decision. English only. See [Phase 2 criteria](PHASE_2_SPEC.md) and [migration rules](PHASE_2_DATA_MODEL.md) for extensions to the Phase 1 defaults below.

## 5. Data contract (framework-neutral)

Proposed logical schema; final implementation names, storage library and component structure belong to architecture. Use stable IDs and schema version. Keep a single authoritative state per workspace; derived aggregates are computed from it.

| Entity | Required logical fields |
|---|---|
| Transaction | id, type (income/expense), amountPaise, date, categoryId, createdAt, updatedAt; optional note, classification |
| Category | id, type, name, archived, default/user-created flag |
| Goal | id, optional title, targetPaise, deadline, reservedPaise, milestone history |
| Plan | mode, planningDays or nextRefillDate, remainingEssentialPaise, optional explicitly provided allowance/net-saving assumptions and schedule |
| Budget | categoryId, monthlyLimitPaise; one active cap per category |
| Wishlist | id, label, amountPaise, optional reconsiderDate, createdAt, state |
| Preferences | theme, onboarding completion, optional insight dismissals, achievement event IDs |
| Workspace | schemaVersion, transactions, categories, goal (nullable), plan (nullable), budgets, wishlist, preferences; revision |

Use separate namespaces for normal and demo workspaces; demo reset/exit cannot modify normal. Default income categories: Pocket money, Gifts, Rewards, Other. Default expense categories: Food & snacks, Travel, Books & school supplies, Entertainment/gaming, Shopping, Other. Keep user-defined categories tied to stable IDs, not names. Seed fictional demo only on explicit demo start; normal starts empty. Demo may be reset independently. No identifying profile fields.

Storage writes are validated and atomic at workspace snapshot level; handle quota, denied storage, malformed JSON and unsupported versions without silently overwriting. Show an actionable warning, preserve original data where possible, allow safe export/recovery. Do not claim data was saved when write fails. Backup import validates schema/version, fields, unique IDs, references, numeric limits, dates, reservation invariants, budgets and preferences before replacement; never execute imported strings; render text safely. Preview counts and replacement effect, require explicit confirmation; offer export of existing workspace first. No automatic merge in Phase 1. Reset normal data requires confirmation. CSV exports escape quotes/newlines and neutralize formula-like text cells; backup and exports stay local. Browser data may be cleared or unavailable in private browsing or on a different device; communicate limitation in settings.

## 6. End-to-end journeys and verification gates

### Required journeys

1. New student: skip intro → add pocket money → add expense → see updated totals/chart → reopen browser → same data.
2. Correct mistake: Activity → search/filter → edit or delete → see updated balance, chart, goal/alerts → undo deletion if offered.
3. Goal: Plan → set target and date → reserve part of balance → see progress and required daily amount → release part → recalculate.
4. Before purchase: Home shortcut → enter amount → see balance/commitment/goal implications → dismiss, wishlist or explicitly record → only record changes ledger.
5. Plan: set allowance cadence or irregular horizon, remaining essentials and reservation → daily allowance → update after payment; no phantom income.
6. Learn: open Insights → understand category share, small expenses, weekly change and contextual explanation → optional budget or goal adjustment.
7. Judge: start demo → exercise all mandatory features and signature tools → exit → verify normal workspace untouched.
8. Grow: Plan → Grow → change amount, return and time → compare growth and risk → leave without ledger or reservation mutation.
9. Data care: export, backup, restore valid file, reject corrupt file, change theme and reopen; verify no external data transmission.

### Independent calculation fixture (fictional)

Use fixed test clock 2026-12-13 and deadline 2027-01-02 (20 calendar days). Income ₹1,500; expenses ₹600 comprising snacks ₹270, travel ₹150, entertainment ₹120, books ₹60; B=₹900. Explicitly reserve R=₹400 for ₹2,000 target; remaining E=₹150 for a 7-day planning period. These values are new examples adapted from the brief's illustrative fixture; do not reuse earlier automatic-balance progress unless R actually equals ₹900.

| Case | Expected |
|---|---|
| Base | B ₹900, R ₹400, E ₹150, F ₹350; daily allowance ₹50; goal 20%, gap ₹1,600, daily savings ₹80; snacks 45% |
| Simulate ₹250 purchase | B' ₹650, R' ₹400, E ₹150, F' ₹100; progress 20%, daily savings ₹80; actual state unchanged |
| Simulate ₹400 purchase | B' ₹500, R' ₹400, E ₹150, F' ₹0, commitment shortfall ₹50; goal unchanged |
| Simulate ₹600 purchase | B' ₹300, R' ₹300, E ₹150, F' ₹0, commitment shortfall ₹150; reserve release ₹100, progress 15%, daily savings ₹85 |
| Simulate ₹1,000 purchase | B' −₹100, R' ₹0, F' ₹0; insufficient balance ₹100; no actual mutation |
| Record ₹50 snacks from base | B ₹850, expenses ₹650, snacks ₹320 (~49.2%), R ₹400, F ₹300; daily savings still ₹80, daily allowance ₹42.85 (floor) |
| Reserve another ₹100 from base | B ₹900, R ₹500, F ₹250, progress 25%, daily savings ₹75; ledger unchanged |
| Reduce income by ₹700 from base | B ₹200; preview release ₹200; if confirmed R ₹200, E ₹150, F ₹0, shortfall ₹150; daily savings ₹90; cancel changes nothing |
| Set reserve ₹900, E ₹0 from base | Progress 45%, daily savings ₹55, F ₹0; matches earlier illustration only with explicit reservation |
| No expenses | Chart and category insight show no spending, not NaN or invented percentages |
| Deadline today/past | Show today-needed or overdue, never divide by zero or negative days |
| What-if additional ₹20/day × 20 days | Projected reserve ₹800, 40%, gap ₹1,200, actual R remains ₹400 |

### Grow independent calculation fixtures (fictional)

| Case | Expected (round for display only) |
|---|---|
| ₹500 monthly × 120 months, 8% nominal annual, month-end | Contributions ₹60,000; FV ₹91,473.02 |
| Same contribution × 180 months | Contributions ₹90,000; FV ₹1,73,019.11; difference ₹81,546.09 |
| ₹500 monthly × 12 months at 0% | ₹6,000, zero gain |
| ₹500 monthly × 12 months at −12% nominal | FV less than ₹6,000; loss visibly signed |
| ₹500 one-off, 8% annual, 10 years | ₹1,079.46 |
| ₹1,000 price, 5% inflation, 10 years | Future price ₹1,628.89; purchasing power ₹613.91 |
| 50/50 fictional mix, A −20%, B +10% | −5% mixed return; both falling means mixture can lose |
| Open Grow from purchase simulator, edit fields, close | Ledger, goal, plan, budgets, normal/demo workspaces unchanged |

### QA gates

- Gate A (P0): F1–F6 verified on laptop and phone, including add/edit/delete/filter, persistence, chart, goal and two dynamic alerts. Do not prioritize extras until this passes.
- Gate B (P1): test all simulations and planning calculations with empty, negative, shortfall, achieved and overdue states; verify no accidental writes; test demo isolation and quick-entry usability.
- Gate C (P2–P3): test every feature ID including INV-01–08, Grow isolation and formula boundaries, budget periods, date rollover, empty histories, leap dates, decimal paise, category rename/archive, undo, backup malformed data and theme/keyboard/reduced motion. Test current and previous seven-day boundaries. Test storage failure. Check viewport widths 320/375/768/desktop, touch targets (aim ≥44 CSS px for main controls), focus, labels and screen-reader chart summaries. Aim WCAG AA contrast and visible focus. Test in actual mobile browser as well as emulation if available. Record environment and results, not merely claims.
- Gate D (release): production build verified; all three links public in incognito; README describes actual features, limitations, tools and licenses; no secrets/personal data; demo video 2–3 min; student can explain calculations and engineering. Verify access through organizer evaluation period; no post-deadline edits.

## 7. Delivery plan and scope guard

Phase 1 milestones: (1) data contract and pure calculation engine; (2) transaction CRUD, Quick Add and persistence; (3) dashboard, history, chart and goal; (4) allowance, reservations and simulations; (5) intelligence, budgets and review; (6) Grow education and comparisons after Gate A; (7) remaining personalization, demo, calendar, wishlist, backup/export; (8) integrated QA and usability. Each milestone ends with verified acceptance results, documentation and genuine version history. Phase 2 P4 begins only after Phase 1 passes; avoid compromising submission readiness. If schedule slips, report incomplete IDs and propose deferral, never silently mark complete.

Internal target: submission-ready Dec 18; official project deadline Dec 19 2026, 11:59 PM IST. Verify MoneyWise selection by Dec 13, 11:59 PM IST per consolidated terms (portal selection not verified here); screening slot deadline Dec 18; screening test Dec 20. Keep exam prep separate. See brief for submission rules and official rubric: 36 mandatory, 12 correctness, 12 problem solving, 12 usability, 10 repository, 13 video, 5 extras. Primary scope is ambitious relative to bonus marks; protect core functionality and explanation video time.

## 8. Decision log and next step

**Approved by participant:** P0–P3 scope, INV-01–08 in Phase 1 (13 December 2026), P4 later, explicit reservation, hybrid visual personality, minimal tracking, contextual intelligence. Prior participant messages explicitly favored Purchase Impact and Quick Add and required convenience/no clutter.

**Assistant-proposed implementation defaults, not separately approved:** four primary destinations; single goal; manual remaining essential estimate; reservation release confirmation policy; date and period semantics, threshold values, category defaults, separate purchase and What-if presentation (approved prototype v1.3), storage/backup rules, QA fixture and usability targets. They resolve ambiguities for a coherent v1.1 and may be revised transparently. No validated user interviews yet. Earlier balance-based simulator examples are superseded by explicit-reservation semantics. Research claims are not copied into this spec as verified primary findings.

**Still pending:** actual implementation of the approved prototype v1.3, motion expansion and theme controls; dependency version resolution and hosting eligibility; repository establishment; actual implementation; real device and user testing; official selection/slot verification and submission. No tests, deployment, repository changes or submission performed by creating this document.

Next: follow the engineering milestones in IMPLEMENTATION_PLAN.md and AGENTS.md. DESIGN_HANDOFF.md resolves presentation precedence; ARCHITECTURE.md defines technical choices. Keep this spec next to `PROJECT_BRIEF.md`; when repo exists place both in `docs/` and refer to them in `AGENTS.md`. Maintain traceability to F1–F6 and P0–P3 and INV-01–08 IDs. Only change requirements through documented decisions.

## 9. Handoff refinements — approved visual baseline

Prototype v1.3 approved in discussion: present outcome first, goal impact and days/daily saving requirement next, optional alternative savings and Grow, with numerical details on demand. Preserve all existing financial acceptance criteria, including category budget impact (not yet in prototype). What-if is a separate linked screen. Midnight & Lime and Quiet Intelligence remain; header theme switch plus Settings Light/Dark/System. MOTION_AND_ENGAGEMENT.md supplies richer event motion in Phase 1; numeric Habit Points remain Phase 2. No new Phase 1 ID. See companion files for current engineering evidence.
