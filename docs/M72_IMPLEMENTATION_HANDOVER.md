# M7.2 implementation handover and audit boundary

Original baseline `0cd40994d2eef605f9e33f075b6b4f409c50e65d` on `codex/phase-2`. A–F preserved at `66f590f3683ab9e83cecac158e136d53e22f4a04`. The participant subsequently requested G. This is a reconstructed handover from checkpoints and logs. The final report records fresh audit results.

| Stage | Local commit | Implementation and verified gate |
|---|---|---|
| A | bcf842a | Baseline, research, 128 Vitest, 36 browser checks, lint, types, build. |
| B | 78bd520 | Completed goal storage, priorities and confirmation. Route scroll and focus. 131 Vitest and 36 targeted browser passes after locator and rail fixes. |
| C | 83abe8c | MoneyKeys, Choice, name and note, search, report column. 132 Vitest and 20 targeted browser cases after a locator correction. 60 tests in the preceding wider run passed. |
| D | 3397009 | Guidance and links between income, expenses, goals, spending plans, purchase and Review. 134 Vitest and 40 targeted browser passes. |
| E | 738cafa | Goal artwork and accessible growth readout, chart and forecast visual improvements, split editor. 135 Vitest and 42 targeted browser passes after updating chart-readout locators. |
| F | 66f590f | Centre celebration, savings and level feedback, unchanged reward rules. 135 Vitest, 79 Chromium and 79 WebKit. |
| G | Checkpoint containing the final report | Scoped Escape repair, purchase links, restore count, independent fixtures, visual and motion capture, full regression and matrix review. |

For the verified implementation file list run `git diff --name-status 0cd4099..66f590f`. Changes span AppShell and editors, Dashboard, Hub, planning, BeforeYouBuy, FinanceTools, Review, Grow and Habits, application commands/guidance, domain model/accounts/workspace/ledger/simulations, local transfer, styles and regression tests. The G file list is `git diff --name-status 66f590f..HEAD`. The [UX matrix](M72_PARTICIPANT_FEEDBACK_REPORT.md) gives per-issue status and residual checks.

- Workspace v2 accepts optional completedGoals records and optional transaction names. Read legacy v1 and original v2. Preserve exact amounts, unique IDs, references and milestones. Goal completion inserts a protected historical snapshot without a financial transaction. Distributing reservations now includes completed balances after active goals. Forecasts and purchase previews use the same reconciled funds.
- No dependency or lockfile change. Use the [component register](M72_COMPONENT_AND_ASSET_REGISTER.md) for original assets, existing libraries, shadcn MCP setup and public sources. The MCP config is a local development setting in Codex.
- Important regression targets were confirming and cancelling release, active-to-completed promotion, editing after rollover, stale restore, rapid consecutive writes, nested dialogs, real keyboard overlay, transformed content while scanning contrast and unavailable storage.
- Reproduce G using the exact commands in the [QA report](QA_REPORT.md). Inspect the [current production gallery](qa/m72/index.html) and [financial fixtures](M72_FINANCIAL_AUDIT.md). The engineering audit is finished. Remaining participant checks include unassisted interpretation, native Safari and physical mobile performance and installation. A next release stage requires explicit participant authorization.
