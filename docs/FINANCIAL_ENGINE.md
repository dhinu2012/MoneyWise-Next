# Financial engine — calculation contract

## M7 extensions

Use [independent fixtures](PHASE_2_FINANCIAL_FIXTURES.md) with the [v2 invariants](PHASE_2_DATA_MODEL.md). All wallets reconcile to ordinary net income plus signed principal movements. A loan and its unpaid principal rise together. Deduct outstanding borrowing before protecting reserves in priority order. Principal uncovered equals max(0, owed − max(0, cash)). The full gap includes negative cash and uncovered essentials. Purchases must warn about lost principal coverage even without a goal. A repayment reduces both cash and debt once.

Forecast includes today and the next 6, 29 or 89 days. Each unpaused unposted occurrence in that interval contributes once. Older missed dates remain for confirmation. Assume overdue principal settles today and future dated amounts on the due day. No-receipts mode omits all incoming amounts. Subtract the entire unpaid essential estimate once from projected availability. Keep it separate from scheduled costs. A goal uses funds available from its cutoff through period end after earlier priorities. Overdue goals get no extra on-time allocation. Current reserves remain explicit and gaps are shown.

Each imaginary holding starts from its share of ₹10,000 and compounds annually at its path rate. Round each holding once to paise and sum. Portfolio outcomes, forecasts and HP never post to wallets.

## Phase 1 foundation

PRODUCT_SPEC.md §3 governs; pure functions receive immutable inputs and explicit local today. Use paise for all ledger/reservation/commitment values; projections use finite numeric calculations with documented assumptions and display rounding only. Never persist derived totals. For every function test valid/invalid, zero, boundaries, empty and overflow. Return typed states rather than NaN/Infinity; checked add/subtract/multiply and ceil/floor division use safe integers or intermediate BigInt. Do not compute percentages via unsafe integer multiplication. Date calculations use validated civil calendar ordinal, not millisecond differences in local timezone.

| Function family | Contract |
|---|---|
| money.parse | Positive decimal strings, 0–2 fractional digits; no exponent, signs, grouping or NaN. Convert with digit parsing, guard bounds; separate zero-allowed fields. Intl.NumberFormat en-IN INR. |
| ledger.totals | I=sum income; X=sum expenses; B=I−X (signed); never include reserves, goals, simulations, budgets or anticipated allowance. All-time dashboard; filtered activity totals labeled independently. |
| categoryShare | Expense-only category sums / same period total; no total -> empty, not 0% share; exact weights and rounded text. |
| date.range | Current seven days [today−6,today]; prior [today−13,today−7]; inclusive; month by civil date; history date/createdAt/id descending stable. |
| goal.status | R<=min(T,max(0,B)); gap=max(0,T−R); percent=R/T*100; D=deadline−today; achieved first; if D>0 ceil(gap/D) paise; due today amount; overdue no division. |
| goal.previewMutation | New ledger balance below R: preview release R−min(R,max(0,Bnew)); explicit confirmation; reserve changes are allocations, never expenses. Target reduction/delete likewise explicit release. |
| plan.summary | E remaining essential estimate; F=max(0,B−R−E); shortfall=max(0,R+E−B); separate unfunded ledger if negative. Daily flexible floor(F/horizon). Paid essentials adjusted only explicitly. No inferred income. |
| goal.feasibility | Compare remaining gap to user-entered net future reserve amount, total or cadence between today and deadline inclusive. Preserve original day when monthly date clamps; no verdict without assumption. |
| budget.status | Expense sum for selected category in current calendar month; cap threshold <80%, 80–<100%, exactly 100%, >100%; cap is not reserved money. |
| purchase.preview | B'=B−P, R'=min(R,max(0,B')), E'=E, F'=max(0,B'−R'−E), release=R−R', uncovered essentials=max(0,E−max(0,B'−R')). Incremental uncovered vs baseline shown separately. Total shortfall may also include negative balance; do not add both as if independent. Goal deadline unchanged. Category budget preview uses today and selected expense category; no category -> no verdict. |
| purchase.alternative | Reserve at most min(P,F,gap); no goal -> abstract keeping money only; optional growth principal <=min(P,F,10000000 paise), disclose cap. No scenario changes actual data. |
| whatIf | Extra daily × selected days or total; cap on-time horizon at goal deadline, projected reserve min(T,R+extra), gap and assumption; no ledger write. If achieved/today/overdue handle explicitly. |
| intelligence | Last-seven-day small expenses <=₹50 count/sum; repeat category >=3, current vs prior change, no percent change with zero baseline; neutral labels. Required two dynamic alerts when data supports; prioritize warnings and education. |
| grow.monthly | month-end contribution C, i=r/12, n months; C*n at zero; otherwise C*expm1(n*log1p(i))/i. Signed gain=FV−C*n. |
| grow.lump | A*(1+r)^years; annual compounding; no guarantee, exclude fees/taxes/inflation. |
| grow.inflation | future price A*(1+f)^years; purchasing power A/(1+f)^years. |
| grow.diversify | weights sum exactly 100%; weighted hypothetical returns; include both falling. |

Grow bounds from product spec: contribution/lump 0–₹100,000; 1–360 monthly periods or 1–30 annual years; rates −50% to +30%; inflation 0–20%, 1–30 years. Round only display; reject nonfinite/out-of-bounds output. Do not suggest actual securities or route actual ledger data to services.

## Independent fixtures (fixed local date 2026-12-13)
Base income 1500, expenses 600 (270 snacks/150 travel/120 entertainment/60 books), balance 900, reserve 400, essentials 150, goal 2000 due 2027-01-02, 7-day planning horizon. All amounts in table rupees.
| Case | Expected |
|---|---|
| base | F350, daily flexible 50, goal 20%, gap1600, 20 days, 80/day, snacks45% |
| purchase 250 | B650/R400/F100, no added uncovered essentials, goal 20%, pace80, alternative reserve650, 32.5%, pace67.50 |
| purchase 400 | B500/R400/F0, essential shortfall50, goal20%, pace80 |
| purchase 600 | B300/R300/F0, essential shortfall150, release100, goal15%, pace85 |
| purchase 1000 | B−100/R0/F0, insufficient balance100, essential shortfall150, release400, hypothetical only; no claim funded |
| record snacks50 | B850, X650, snacks320/650≈49.2%, R400, F300, daily flexible42.85, pace80 |
| reserve100 | B900,R500,F250,25%,pace75, no ledger change |
| income edit −700 | B200,R200 only with confirmation, shortfall150, gap1800, pace90 |
| what-if 20/day for20 | projected reserve800,40%,gap1200; state unchanged |
| grow ₹500/mo 8% 120m | principal60000, value91473.02 |
| same 180m | principal90000,value173019.11 |
| 0% 12m | 6000 exactly; negative rate <6000 |
| lump500 8% 10y | 1079.46 |
| inflation1000 5% 10y | future1628.89, purchasing power613.91 |
| diversification 50/50 −20%/+10% | −5% |

All tests include achieved, no goal, due today, overdue, negative B, invalid dates, leap day, same-day recurrence, Jan31 monthly clamp, invalid amount, maximum bounds, zero spend and already-uncovered essentials. Simulators tested by equality of serialized snapshots before/after. Mathematical examples verified independently for planning; application test evidence not yet available.

## M7 amendments

See [cash and allocation invariants](PHASE_2_DATA_MODEL.md) and [independent fixtures](PHASE_2_FINANCIAL_FIXTURES.md). Ordinary earnings and consumption remain the sources for category shares and budgets. Total cash includes principal movements. Goal eligibility and Safe-to-Spend protect outstanding borrowing. On a purchase, allocate remaining eligible cash in goal priority order up to existing reserves. Only explicit confirmation releases the difference. General, Cash and Digital balances include both principal and ordinary movements. Each internal transfer has one amount and two endpoints. Wallet history and CSV identify these separately.
