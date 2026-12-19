# Testing and release strategy

Use independent expected results from FINANCIAL_ENGINE.md and product spec, not values calculated by code under test. Run unit tests with explicit clock and fixtures, component interactions with React Testing Library, Playwright in Chromium and WebKit (and Firefox if available), actual Safari/phone manual checks separate from emulation. No claim that WebKit equals Safari or that screenshots equal usability testing. Production not yet implemented.

## Commands to establish at M0
`npm ci`, `npm run typecheck`, `npm run lint`, `npm run test` (Vitest run, nonwatch), `npm run build`, `npm run test:e2e` (Playwright against isolated local preview). CI if authorized; no secrets. Add coverage report for domain; proposed >=90% branch coverage in core money/date/ledger/goal functions as investigation target, no substitution for meaningful cases. Use isolated browser contexts and injected date. Never seed normal with test fixture. Test actual storage quota/denied and corrupted JSON via adapter injection; verify error and recovery. Capture trace/screenshots on failures, no personal data.

## Mandatory rubric mapping
| Test | F | Minimum observable journey |
|---|---|---|
| T-F1 | F1 | Add ₹1500 income, ₹270 snacks, backdate; reject 0, negative, blank, invalid date, malformed decimal, unsafe input. |
| T-F2 | F2 | History newest first, reload/reopen, preserve ledger and preferences; test real local storage. |
| T-F3 | F3 | Edit amount/category, delete, totals and charts/alerts update, cancel required reservation release; undo revision guard. |
| T-F4 | F4 | Category + inclusive range + search/type combined and clear; global totals unchanged. |
| T-F5 | F5 | All dashboard totals, category chart, target/date, reserve and progress; no goal/no expense states. |
| T-F6 | F6 | Goal date and category share messages recalculate, due today/overdue and no data explicit. |

## Cross-cutting regression
- Domain: every row in FINANCIAL_ENGINE.md fixtures, invalid and overflow, leap date, DST, month anchor, date rollover, signed balance, rounding, zero base, small expense threshold, budget 80/100% and category archive. Use deterministic random property tests if useful: sum invariants, reservation bound, previews immutable, positive horizon, no NaN.
- State: storage commit failure does not publish success; stale revision and multi-tab warning; malformed/unknown schema recovery; undo only before another mutation; strict import and CSV formula injection; demo exit/reset isolation; no network transmission of records, no remote asset dependency.
- Before You Buy: 0/250/350/400/500/600/900/1000, no goal/achieved/overdue/existing shortfall, category budget selected/unselected, alternative capped by F and gap, Grow negative/zero/positive, deadline unchanged, optional detail, no actual write until explicit normal form save. No tabs or comparison-heavy default UI.
- Grow: monthly and lump compound convention, negative and zero, valid bounds, inflation, both-assets-fall, neutral education, no ledger mutation. Use offline assets; no financial advice.
- Motion: post-commit exactly once, no false success on failure, rapid save, reload/undo/restore/navigation mid-animation, no double effects; reduced motion static; theme/keyboard; measure performance on actual hardware before claiming fps.
- UI: Home/Activity/Plan/Insights/Quick Add/Purchase/What-if/Grow/Settings, 320/375/390/768/1024/1440px, light/dark/system, 200% zoom, visible focus, labels, keyboard traversal/Escape, chart text alternative, no horizontal overflow, visible save with phone keyboard; no clipped long labels or amounts. Test no-data and errors.
- Usability: with permission use fictional tasks, anonymous observations only. Quick Add target <=5s after familiarity, not achieved yet; test whether student understands reserved vs flexible and purchase vs alternative without help. Log actual timings, no claims of representative research.

## Evidence template
For each ID in FEATURE_STATUS.csv record milestone, test ID/file and command, environment, fixture, expected, observed, pass/fail/blocked, date/commit, issue and retest. PASS requires actual run and output; screenshots optional. QA_REPORT.md starts empty. Gate A desktop+phone; Gate B P1; Gate C all 50; Gate D public repo, build/deployment smoke, incognito no login, Drive viewer video 2–3 min, README disclosure, no secrets/PII, eligibility and access through evaluation. Participant explains data flow and calculation examples. Do not claim a score guarantee.
