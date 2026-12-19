# Independent Phase 2 checks

These are fictional, hand-calculated expectations. See [advanced tests](../src/tests/advanced.test.ts) and [browser checks](../e2e/m7b.spec.ts). Use the Phase 1 fixture with ₹1,500 income, ₹600 expenses, ₹900 General, ₹400 reserved for headphones and ₹150 unpaid. Each case starts fresh unless specified.

| Case | Expected |
|---|---|
| Reserve ₹200 for Books, a second ₹400 goal | Aggregate ₹600 reserved, ₹150 flexible. Books reaches 50% and earns 25% and 50% once. |
| Preview ₹600 with Headphones first | Balance ₹300. Release ₹200 Books and ₹100 Headphones. Headphones now needs ₹85/day in the preview. |
| Instead move ₹50 from Books to Headphones and prioritize Books, then preview ₹800 | Books ₹150 and Headphones ₹450 before preview. Release ₹450 Headphones and ₹50 Books. Cancel leaves both unchanged. |
| Move ₹200 to Cash and spend ₹20 in Cash | General ₹700, Cash ₹180, combined ₹880. Only the ₹20 changes spending. |
| Then borrow ₹100 and repay ₹40 | ₹940 cash, ₹60 outstanding. ₹940 − ₹60 − ₹400 − ₹150 = ₹330 flexible. |
| Lend ₹300 and collect ₹100 | Cash ₹700, outstanding receivable ₹200. Income and expenses unchanged. |
| Monthly ₹100 starting 31 Jan 2024 ending 31 Mar | Confirm 31 Jan, 29 Feb and 31 Mar exactly once each. Only confirmed income increases the total to ₹1,800. |
| Record ₹100 due today on a daily template | No prior cash movement. After confirmation, six entries and the next date tomorrow. Deleting the template preserves all six. |

## Forecast and portfolio

- Start with ₹900, protect ₹400 and ₹150. Borrow ₹50 due today so recorded cash is ₹950. Over seven days assume a weekly ₹100 receipt, ₹10 daily costs and settlement of ₹50. End cash is ₹930. ₹380 remains above savings and essentials. A priority target of ₹600 takes ₹200 more, leaving ₹180 for a second ₹300 target. Enter a separate ₹120 receipt to cover the second gap. Excluding all receipts yields ₹830 cash.
- Start with ₹900 and lend ₹50 today. A ₹50 collection and ₹100 allowance tomorrow cannot fund a goal due today. With ₹150 protected for essentials, only ₹700 including existing savings is available for that goal today.
- Allocate fictional ₹10,000 equally. Comet −20% and Harbour +10% leave ₹4,000 + ₹5,500 = ₹9,500 after one year. After two years the holdings become ₹3,200 and ₹6,050, totalling ₹9,250. The one-year joint fall is ₹8,500, rising case ₹11,250 and unchanged case ₹10,000.

## HP

Empty ledger, equal expenses in two rolling weeks. Review 20 plus three distinct checks at 10 each gives 50 HP and level 2. Money stays at zero. Sunday 13 December belongs to the week starting 7 December 2026. Monday 14 December opens a new review. Two reservations still earn 15 HP in total. An older backup must keep the once-only keys.

## Integrated cases

- No other funds, no goals, no essentials. Borrow ₹100 and preview ₹25. Cash would be ₹75, ₹25 of borrowing would be uncovered and flexible money would be zero. Preview must warn even when the total balance stays positive. A further ₹76 after recording the purchase would leave cash ₹1 below zero and the full ₹100 uncovered.
- Desktop and mobile forecast captures use the demo on 13 December 2026. Borrow ₹100 due 16 December. Schedule ₹25 weekly starting today and assume one ₹500 refill on 19 December. Cash now ₹1,000. Through 11 January count five expenses and settle ₹100, giving ₹1,275. After ₹400 reserved and ₹150 unpaid, ₹725 could be added to priority savings. No actual refill is recorded.
