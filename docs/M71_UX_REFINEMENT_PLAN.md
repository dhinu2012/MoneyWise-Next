# M7.1 · Student-first refinement

15 December 2026 IST · Local codex/phase-2 from 87336e8. Preserve main 2411136 and both checkpoints. No storage, formula, account, language or publication changes. P4-47 stays removed.

## Working wireframes

Top to bottom, mobile first. Brackets mark a direct action. The numbers are from the audit fixture on 13 December. Each row doubles as the change matrix using the participant's issue numbers.

| Issue and screen | First reading | Next action | Secondary context |
|---|---|---|---|
| 01 Home | Available ₹145 • daily horizon • total ₹885 and flows | [Before you buy] | [Where my money is] • dated goal • chart • recent rows |
| 02 History | Search [Filters] [Calendar] | dated row → edit | chips • [Wallets] |
| 03 Add | Spent / Received → ₹ → category | [Save] | date • wallet • note and label • repeat |
| 04 Plan | Headphones ₹400 / ₹2,000 → save ₹80 a day | [Add to savings] | My goals • spending • money • explore |
| 05 Buy | ₹250 → ₹105 of costs left unpaid | goal unchanged → save instead ₹145 | record if applicable • later • details |
| 06 Review | Seven days → spending change → category bars | [All time] | observations • My progress |
| 07 Grow | Possible value ₹91,473.02 → chart and risk | change example | learning destinations |
| 08 Money ahead | possible vs today → chart | change assumptions | dated path • what-if separate |
| 09 Money tools | owed / owed to me • wallet balances • regular entries | pay back / move / record | explicit confirmation |
| 10 Settings | appearance • categories • downloads • restore | review replacement | offline • demo |

Use History and Review on existing hashes. Use “saved for goals”, “upcoming costs” and “money to repay” for separate claims on cash. Unsorted means the existing general wallet. Price checks and Grow stay hypothetical. Make cost shortfalls visible ahead of reassuring goal outcomes. Use the existing icon, colour and motion libraries. Retain accessible text. No account setup.

## Evidence and gates

Compared the sibling production audit, terminology and interaction inventories, original 390px captures and sampled frames of both speed variants. The audit's own UX-01–13 numbering differs. Reuse its fixture, local clock, measurement function and viewports. Preserve all baseline test cases and migrate selectors with the workflows. B covers shell, entry, Home and History. C covers planning and purchase decisions. D covers Review, Grow, simulations and settings. E repeats automated gates, checks evidence and records open device and student criteria.

## Crosswalk

| ID | Capability | Destination |
|---|---|---|
| P0-01 | Financial dashboard | Home |
| P0-02 | Income recording | Add → Received |
| P0-03 | Expense recording | Add → Spent |
| P0-04 | Transaction history | History |
| P0-05 | Edit/delete | History → row |
| P0-06 | Search/filters | History → Filters |
| P0-07 | Spending charts | Home → Spending by category or Review → All-time spending |
| P0-08 | Savings goal | Plan → Set a goal |
| P0-09 | Goal progress | Home and Plan |
| P0-10 | Daily savings needed | Home and Plan |
| P0-11 | Dynamic spending alerts | Home → goal and category share, Review → All-time spending / My savings |
| P0-12 | Local persistence | Save → reload |
| P0-13 | Financial/input validation | Add and planning editors |
| P0-14 | Responsive UX | All routes |
| P1-15 | Purchase Impact Simulator | Home → Before you buy |
| P1-16 | Safe-to-Spend Planner | Plan → Spending plan |
| P1-17 | Quick Add | Global Add |
| P1-18 | Small Spending Detector | Review → Small purchases |
| P1-19 | Goal feasibility | Plan → Can I reach my goal? |
| P1-20 | Flexible allowance | Plan → Spending plan → Set spending plan / Update upcoming costs |
| P1-21 | What-if Savings | Plan → What if I save more? |
| P1-22 | Interactive demo | Home → Explore demo |
| P2-23 | Needs vs Wants | Add → Note & label and Review → Last 7 days |
| P2-24 | Category budgets | Plan → Spending limits |
| P2-25 | Budget alerts | Plan → Spending limits, Review → All observations, Before you buy → Check a spending limit or add a note |
| P2-26 | Weekly review | Review |
| P2-27 | Spending trends | Review |
| P2-28 | Habit detection | Review → All observations |
| P2-29 | Rule-based insights | Home or Review → All observations |
| P2-30 | Contextual financial learning | Review → My progress and Grow |
| P2-31 | Essential expense reservation | Plan → Spending plan |
| P2-32 | Savings milestones | Review → My progress |
| P3-33 | Interactive onboarding | Home |
| P3-34 | Custom categories | Settings → Custom categories |
| P3-35 | Frequent transaction shortcuts | Add → Repeat |
| P3-36 | Spending calendar | History → Calendar |
| P3-37 | Wishlist/cooling-off | Plan → Things I want |
| P3-38 | Financial habit achievements | Review → My progress |
| P3-39 | Light/dark mode | Header and Settings |
| P3-40 | Micro-interactions/animation | Save and navigate |
| P3-41 | Exportable financial reports | Settings → Download spending report |
| P3-42 | Local backup/restore | Settings → Back up my records / Restore records |
| INV-01 | Wealth Growth Simulator | Plan → Grow |
| INV-02 | Spend / Save / Hypothetical Growth | Before you buy → Grow |
| INV-03 | Start Early Simulator | Grow → Start earlier |
| INV-04 | Risk and Reward | Grow → What if it loses value? |
| INV-05 | Investment types | Grow → Ways to save and invest |
| INV-06 | Inflation Simulator | Grow → Prices rise over time |
| INV-07 | Diversification demonstration | Grow → Spread your money |
| INV-08 | Scam awareness | Grow → Spot a scam |
| P4-43 | Multiple goals | Plan → My goals |
| P4-44 | Borrow and lend | Plan → I owe / Owed to me → Pay back or Record money returned |
| P4-45 | Wallets | Plan or History → Wallets, Add → Wallet |
| P4-46 | Recurring templates | Plan → Regular entries |
| P4-49 | Financial forecasting | Plan → Money ahead |
| INV-09 | Virtual investment sandbox | Grow → Practice investing |
| HP | Habit Points | Review → My progress |
| P4-48 | Progressive Web App | Settings → Install MoneyWise |
