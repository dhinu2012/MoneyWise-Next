# MoneyWise Phase 2 · M7 acceptance contract

14 December 2026. The participant authorizes eight additions to the 50 M6 capabilities. English only, with Indian currency and number grouping and day-month-year dates. P4-47 was removed by participant decision. No new destination in primary navigation. Keep optional tools behind disclosures or nested pages. The following implementation details are engineering choices for review.

| ID | Feature | Stage | Location | Required behaviour |
|---|---|---|---|---|
| P4-43 | Multiple goals | B | Plan and Before You Buy | Independent goals, primary priority, funded allocations, milestones and confirmed releases |
| P4-44 | Borrow and lend | B | Plan | Separate principal movements, edit and delete, partial settlement, due cues and liability protection |
| P4-45 | Wallets | B | Activity and Quick Add | General, Cash and Digital reconcile with debt and atomic internal transfers |
| P4-46 | Recurring templates | B | Plan | Due and upcoming schedules, manual posting once, retained history and calendar anchors |
| P4-49 | Financial forecasting | C | Plan | Compare assumptions and scheduled flows over 7, 30 or 90 days without posting |
| INV-09 | Virtual investment sandbox | C | Grow | Independent fictional allocations, signed deterministic outcomes, risk reflection and reset |
| HP | Habit Points | D | Insights | One award per eligible event, accessible learning, progression and post-save feedback |
| P4-48 | Progressive Web App | E | Settings and offline shell | Install metadata, offline writes and navigation, safe updates and physical installation |

## Behavioural decisions

- The primary goal is first in priority. On a cash shortfall show every proposed change to reservations, taking from lower priorities first. Require explicit confirmation before an actual release. Changing the primary moves it to the front. Transfers between goals cannot exceed the source reserve or receiving gap.
- Record income and expenses against General unless another wallet is chosen. Internal transfers move one amount between two different wallets. A recorded expense may reveal a negative balance. Refuse transfers that exceed available source funds.
- Borrowing and lending are principal movements. Use fictional labels. Protect all outstanding borrowed principal when calculating flexible funds and new reservations. Do not add the same obligation to remaining essentials. Deleting a debt removes all linked cash movements after explicit review.
- Offer the earliest unposted date, including missed dates. Posting requires confirmation. A paused template stays dormant. Resume retains missed dates for review. A monthly schedule always uses its initial day. Deleting a template preserves confirmed entries.
- Forecast from recorded balances. Show scheduled entries, dated debt cash flows and a separately entered one-off allowance. Compare with a cautious scenario excluding uncertain receipts. Explain any overlaps. Allocate available projected funds in priority order, respecting deadlines. A forecast never books a payment.
- The Grow sandbox uses only fictional capital, two fictional assets, a selectable horizon and fixed paths including losses. Sandbox state has its own validation, reset and storage, split by mode. It has no cash link or trading rewards.
- Proposed HP rules use 10 for first entry, 15 for first reserve, 10 for a completed decision reflection, 10 per learning activity and 20 per fixed Monday–Sunday review. Keep the rolling seven-day analysis unchanged. No streaks, rankings, cash value or wealth-based rewards.
- M7-E — PWA and Offline Functionality. Cache only the generated shell and bundled assets after load. Install a complete version before retiring its predecessor. Never force reload an active draft. Browser and device installation support needs independent evidence.
- M7-F checks the full 58 active capabilities. Keep M6 manual checks open without participant results. No merge, deployment, publication, account actions, M7.1 or M8.
