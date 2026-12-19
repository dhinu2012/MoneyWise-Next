# MoneyWise · M7.1 final interface terminology

15 December 2026 · English · Review alongside the [production gallery](qa/m71-polish/index.html). Amounts and dates here come from the fictional profile. UI terms describe existing records and outcomes. No stored identifiers changed.

| Surface | Earlier wording or presentation | Current wording | When it appears |
|---|---|---|---|
| Home | ₹20.71/day through 19 Dec 2026 | About ₹20.71 a day through 19 Dec | Same-year end date. A different year stays visible. The last day is included. |
| Home | Where my money is | My money breakdown | Opens the total, amounts protected and money available. |
| Quick Add | Food & snacks, Books & school supplies, Entertainment/gaming | Food, School, Fun | Built-in entry choices only. Travel, Shopping and Other retain their names. |
| Entry editor | Numeric date for today | Today | Focus shows the native date. The accessible name stays Date. Earlier dates remain explicit. |
| Quick Add | Save | Save ₹30 | Valid positive amount for a new entry. Invalid input still goes through validation. Editing retains Save changes. |
| Wallets and selectors | Unsorted | No wallet | Existing general balance, including older records with no assigned wallet. Cash and Digital remain choices. |
| Wallets | Source wallet, Destination wallet | Move money from, Move money to | Both sides of an internal transfer. |
| Plan | Regular entries | Regular payments & income | Templates require explicit confirmation. |
| Spending limits | Monthly budgets | Monthly spending limits | Category limits leave actual balances unchanged. |
| Settings | Back up my records (JSON) | Back up my records | Restore records describes the JSON file and workspace. |
| Before you buy | ₹105 of upcoming costs would be left unpaid | You’d be ₹105 short for upcoming costs | ₹250 purchase preview. |
| Before you buy | Savings fall to | You’d have ₹395 saved toward ₹2,000. | ₹400 preview, primary goal. |
| Before you buy | All goals · ₹500 left → | ₹500 still saved across your goals | Multiple goals after a preview with unchanged savings. Opens the detail sheet. |
| Before you buy | ₹145 more → ₹545 (27.3%) · ₹72.75/day | Saving ₹145 more would bring you to ₹545 (27.3%). You’d need ₹72.75 a day. | Saving alternative capped by available money and target. |
| Grow | Save every month, Start with one amount | Monthly, Once | Contribution frequency. |
| Grow | Several duration choices and a separate chart cursor | Time, Exact time & custom rate | Slider reads “1 year 1 month” for 13 months. Open the precise controls for direct entry. |
| Grow | Example return choices | Loss -5%, Flat 0%, Gain 8% | Yearly change. “Example only. You could lose money.” remains next to the result. |
| My progress | Achievement list | Achievements, Earned · 13 Dec 2026, Not earned yet | Dates for recorded actions and prompts for available activities. Points history appears after an award. |

## Consistency checks

- Checked the production components, route titles, confirmation and validation strings, wallet references and the target phrases. Home, History, Plan and Review retain their names. Quick Add keeps Spent, Received, Repeat, Note & label and the optional Need, Want and Not labelled choices.
- History, filters, limits and reports keep full category names. The editor also exposes the full title. If a student already has a category called Food, the built-in choice shows Food & snacks. A custom name is never shortened.
- The display label No wallet maps to the internal general wallet. Historical data, API-free local backups and the CSV schema are unchanged. “Destination wallet” remains a data column in the CSV export.
- “Available to spend” is separate from “Total money”. “Money to repay” is separate from “Upcoming costs”. “Money put in” and “Possible value” distinguish contributions from an example result. HP has no cash value.
- This inventory covers changed terms and the terms that distinguish financial states. The [feature map](M71_FEATURE_DISCOVERABILITY.csv) lists all 58 entry paths.
