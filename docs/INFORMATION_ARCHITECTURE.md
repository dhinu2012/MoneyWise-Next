# MoneyWise — Information Architecture

## Implemented navigation · M7.1

All paths below use hash routes. Home, History, Plan and Review keep /home, /activity, /plan and /insights. Add opens a global sheet. Settings and appearance remain in the header.

| From | One task per destination |
|---|---|
| Home | My money breakdown → reconciliation sheet. /buy, /spending, /plan, /breakdown, /observations and /activity |
| History | Search, filter and calendar sheets, date groups, row edit. /wallets and /debts |
| Plan | /goals, /spending, /feasibility, /what-if, /limits, /forecast (Money ahead), /debts, /wallets, /regular (Regular payments & income), /buy, /wishlist, /grow |
| Review | Weekly overview, /breakdown for lifetime, /observations, /plan, /grow and /progress for points, milestones and checks |
| Grow | Time slider, optional Exact time & custom rate and one lesson sheet per topic. The purchase link seeds a capped example |
| /settings | Appearance, custom categories, report, backup, restore, install and demo |

[All destinations and tests](M71_FEATURE_DISCOVERABILITY.csv). Earlier proposals follow for context.

Version 1.2 · 13 December 2026 · Proposed interaction architecture

Source: PRODUCT_SPEC.md v1.2, USER_JOURNEYS.md v1.1. Approved scope P0–P3 plus INV-01–08; Grow is approved. Navigation is a design proposal, not implementation.

## Navigation map
- Home: totals, quick add, category chart, goal, configured allowance, purchase impact shortcut, up to two relevant insights, recent transactions.
- Activity: transaction list, search, filters, row detail/edit/delete, calendar toggle, optional scoped summary.
- Plan: goal and reservation; spending plan and remaining essentials; dedicated Before You Buy and separately linked What-if Savings (shared engine); budgets; wishlist; milestones; Grow educational card.
- Insights: category spending, ranked insight cards, weekly review, trends, small-spend patterns, optional classifications, contextual learning, achievements.
- Universal Quick Add: expense/income, amount, category, today, optional note/classification; category management and shortcuts.
- Secondary Settings: appearance, categories, demo, CSV export, JSON backup/restore, reset, storage/privacy, educational/about information.

## Full Phase 1 feature placement
| Destination | Feature IDs (primary placement) |
|---|---|
| Home | P0-01, P0-07, P0-11 |
| Activity | P0-04, P0-05, P0-06, P3-36 |
| Plan | P0-08, P0-09, P0-10, P1-15, P1-16, P1-19, P1-20, P1-21, P2-24, P2-31, P2-32, P3-37, INV-01, INV-02, INV-03, INV-04, INV-05, INV-06, INV-07, INV-08 |
| Insights | P1-18, P2-25, P2-26, P2-27, P2-28, P2-29, P2-30, P3-38 |
| Quick Add | P0-02, P0-03, P1-17, P2-23, P3-34, P3-35 |
| Onboarding / Settings | P1-22, P3-33, P3-39, P3-41, P3-42 |
| Cross-cutting | P0-12, P0-13, P0-14, P3-40 |

Each ID assigned once for ownership, with contextual links and summaries elsewhere. All 50 IDs assigned; no P4 capability introduced. Grow is a nested education surface, not a fifth destination.

## Layout hierarchy
Mobile: compact header, bottom nav Home/Activity/Add/Plan/Insights with Add action distinguished from destinations; settings accessible from header. Desktop: compact persistent navigation and visible Add action. Exact breakpoints, spacing and visual treatment follow design system. Core tasks must work at 320px without horizontal page overflow; charts adapt and provide text equivalent.

Home priority: balance and received/spent, quick add, compact goal and chart, configured spending allowance, purchase shortcut, one or two prioritized insights and recent history. Exact card order may adapt by viewport; never hide mandatory chart/goal behind optional features. Empty state replaces irrelevant cards rather than adding placeholders. Plan shows goal and current plan first, then Before You Buy, separate What-if Savings and expandable secondary tools. Insights progressively reveals analysis.

## Navigation rules
Use descriptive labels, visible active page, consistent back/dismiss and focus restoration. No nested modal stack; replace or expand in same surface. Preserve filters/drafts where appropriate. Deep links from insight cards open existing relevant tools. Settings not a mandatory step. Demo badge is persistent; exit easily available. No navigation based only on icons or color. Back never posts a transaction.
