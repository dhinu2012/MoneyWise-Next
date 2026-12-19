# QA report — MoneyWise

## M7.2-G · 17 December 2026 IST

**Automated gate passed.** [Every test case](qa/m72/regression.csv) · [F1–F6 and audit results](M72_FINAL_EXPERIENCE_REPORT.md) · [Fictional calculations](M72_FINANCIAL_AUDIT.md) · [Manual checks](M72_PARTICIPANT_ACCEPTANCE_CHECKLIST.md)

| Command | Outcome |
|---|---|
| `npm ci --no-audit --no-fund --fetch-retries=1` | Clean lockfile install, 203 packages. The default offline cache first lacked Zustand. Registry install completed. npm noted the optional fsevents install script was outside allowScripts. |
| `npm run typecheck` and `npm run lint` | Pass. |
| `npm run test:coverage` | 137/137 in 22 files. Domain 394/394 lines and 340/346 branches (98.27% rounded). Across instrumented files 96.96% lines and 92.55% branches. |
| `npm test -- --reporter=json --outputFile=/tmp/m72-vitest.json` | 137/137. Used to index cases and excluded from duplicate totals. |
| `PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --workers=5 --fully-parallel --reporter=list` | Production build and 158/158 browser cases in 2.8 minutes. 79 Chromium, 79 WebKit. All 270 M7.1 test identities retained. Both engines verified 32 offline cache files totalling 752,841 bytes and offline writes, navigation and restore of connectivity. |
| `node scripts/audit-polish.mjs --m72` | 21 defaults at 390 and 1440 in Light and Dark. 9,774 sampled text, icon, control and chart pairs, zero threshold failures. |
| `node scripts/capture-m72-motion.mjs` | Two 390 × 844 production WebM recordings. Chromium decoded and sought both. The script records normal and reduced motion with local fictional data. |
| `python3 scripts/m72-report.py /tmp/m72-vitest.json /tmp/m72G.log` | 84 matched screen measurements, 295 unique case rows and 90 current PNGs with 54 baseline references. All PNG references decoded at their indexed dimensions. No blank images or byte-identical current captures. |

The first supplemental audit stopped on nested picker Escape. After the fix, a desktop wait briefly timed out during route loading. The capture script now checks explicit lazy-loading messages and blocks service workers only in capture contexts. Offline application behaviour was tested by the main browser suite with service workers enabled. Automated viewport and keyboard checks include 320, 375, 390, 430, 768, 1024 and 1440 widths, modelled zoom and colour preferences. Screen-reader labels and focus were exercised. These results do not establish device performance or student comprehension.

## M7.1 final student polish · 15 December 2026

[Final report](M71_FINAL_POLISH_REPORT.md) · [All cases](qa/m71-polish/regression.csv) · [Contrast samples](qa/m71-polish/contrast.csv) · [Before and after](qa/m71-polish/index.html)

From 52942a5, npm run typecheck, npm run lint, npm test, npm run test:coverage and npm run test:e2e -- --workers=5 --fully-parallel --reporter=list passed including the production build. 128 Vitest, 71 Chromium, 71 WebKit. Domain 100% lines and 98.2% branches. First browser run had four failures because Today changed the Date field name. Fixed the accessible name and repeated the full gate. Both engines also passed a custom Food versus Food & snacks persistence check. A first ad hoc selector expected two decimal places. The app displays ₹30.5 and stored 3,050 paise correctly.

F1–F6 and automated paths across 58 IDs passed. The production audit covered 21 defaults at two sizes in both themes plus interactions. All 132 [after images](qa/m71-polish/after/) and their paired references decoded. The contrast audit found no failures among 9,052 samples. Manual evidence remains pending for P0-14, P1-17, P3-40 and P4-48. [Outstanding checks](M71_PARTICIPANT_CHECKLIST.md).

## M7.1 · 15 December 2026 IST

**Local automated gate passed.** [Before and after](M71_BEFORE_AFTER_REPORT.md) · [All 266 cases](qa/m71/regression.csv) · [58 feature destinations](M71_FEATURE_DISCOVERABILITY.csv) · [Manual tasks](M71_PARTICIPANT_CHECKLIST.md)

- Preflight at 87336e8 passed types, lint, 128 Vitest and 130 production browser checks. No changes to dependencies or financial engine. The original 258 cases remain, with migrated UI journeys and wording. Four additional tests in m71.spec.ts run in each engine.
- Final sequence ran `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:coverage` and `PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --workers=5 --fully-parallel --reporter=list`. The last command includes Vite production build and preview. Use your local Playwright browser path or omit the override. 128/128 across 18 files, 138/138 browsers in 3.0 minutes, zero skipped. The coverage and JSON reporter repeats are excluded from totals. The only logged runner warnings were about terminal colour flags.
- Instrumented files reached 1,002/1,052 statements, 775/834 branches, 251/265 functions, 790/813 lines. Pure domain coverage 100% lines and 98.2% branches. These figures exclude the React view layer.
- Both engines exercised F1–F6, paid-cost adjustments, reservation releases, multiple goals, wallet transfers, repayment cancellation and confirmation, repeated postings, demo isolation, corrupt data, stale revisions, quota failures, imports, migration, PWA cache/update safety, investment lessons, points and reduced motion. The initial integrated attempt had 130 passes and eight failures on obsolete Review expectations. Reached My savings and All-time spending through their visible links and retained the ₹80/day and 44.9% assertions. Full rerun passed.
- Production testing included 320, 375, 390, 768, 1024 and 1440 widths, keyboard, focus, Escape, long labels, 2× CSS zoom and light/dark/system. Sampled text/background pairs on Home met 4.5:1 in light and dark. This is a limited contrast sample and CSS zoom is an approximation. No certification or physical device claim.
- Post-save sampling via m7f measured the next animation frame after scripted Save with feedback already present. Chromium ordinary/reduced 34/29.5 ms, WebKit 89/93 ms. Largest sampled frame gaps over about 800 ms were 25.1/18.9 and 63/46 ms respectively. Single observations during a parallel run. WebKit warrants device review. No estimates of student speed or physical frame rate.
- Reproduce production captures with `npm run build` then `node scripts/capture-m71.mjs` with Playwright Chromium and recording tools available. Port 4185 must be free. This regenerates the after set, metrics and clips. The comparison table and gallery use the archived audit defaults. Checked PNG decoding, widths, tonal variation and matching original hashes. Opened the offline gallery and checked video metadata and decodability in Chromium. Ordinary clip 11.08 s, reduced 10.24 s. Local test data only.
- Manual criteria remain open for P0-14, P1-17, P3-40 and P4-48. Earlier entries below describe historical builds.


## M6 · Final local run · 13 December 2026 IST

**Automated PASS. Manual acceptance open.** Start with the [release report](RELEASE_CANDIDATE_REPORT.md) and [50-row matrix](FEATURE_STATUS.csv). Later sections preserve the evidence and limitations as recorded at earlier milestones.

| Run | Actual result |
|---|---|
| `npm --cache /tmp/moneywise-npm-cache ci --offline --ignore-scripts --strict-peer-deps --engine-strict --no-fund` | 203 installed using the lockfile and cached packages. No current online advisory scan implied. |
| `npm run typecheck`, `npm run lint` | Both passed. No lint warnings. |
| `npm test`, `npm run test:coverage` | Both 112/112 across 13 files. Coverage rerun excluded from counts. Statements 692/730, branches 545/591, functions 173/182, lines 566/585. Pure domain 206/207 branches, 246/246 lines. Domain exception translation at workspace.ts line 35 remains uncovered. No React coverage percentage claimed. |
| `PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --workers=4 --reporter=list` | Vite production build and preview, 96/96 in 1.1 minutes, 48 per engine. No skipped tests. Includes all F1–F6 workflows. |
| `MW_SHOTS=m6` with the same command | [18 screenshots](qa/) at 390 and 1440px, fictional data, 13 Dec controlled date. Earlier capture run had a missing release-confirmation step in the new test. The app correctly retained the modal. The corrected two-engine test asserted no prior write, clicked Confirm release, then passed. Final full run above used the same production asset hashes and added two disclosure and rollover checks. |
| Additional fresh-profile smoke | Used Node, Vite preview on loopback port 4186 and Playwright launchPersistentContext in isolated test-results directories. Entered ₹1,500 and ₹270. Closed and relaunched each engine using its test profile. Observed ₹1,230 and two records, expense first. Narrowed an initial ambiguous balance locator to .balance-value because flexible money also equalled ₹1,230. |
| Responsiveness | Playwright Quick Add to toast in milliseconds, Chromium 301, 299, 307 and WebKit 341, 391, 349. On separate unmocked previews issued five input events for ₹200 through ₹600. Time to the next requestAnimationFrame callback in ms was 5, 14, 15, 17, 18 and 14, 5, 17, 16, 16 respectively. Correct text at each sample. No physical performance inference. |
| Native Safari | SafariDriver refused session creation because Allow remote automation is off. No settings changed. Manual Safari and real-device review pending. |

### Inspection and repair

- Audited integer bounds, arithmetic, calendar rollover, exact cap thresholds, milestone crossings, stale data, undo, category references and restore validation. Tested ₹50 paid and remaining obligations adjusted from ₹150 to ₹100. Flexible money stayed ₹350. An independent Python Decimal loop applied monthly interest before each ₹500 contribution. For 120 and 180 months at 8% it yielded ₹91,473.02 and ₹1,73,019.11. Twelve months at −12% yielded ₹5,680.76. Zero yielded ₹6,000. Checked lump ₹1,079.46, price ₹1,628.89, purchasing power ₹613.91 and mixed return −5%.
- A skip-purchase explanation used the post-purchase goal when a funded goal would be drawn down. Switched to the untouched alternative and verified it at a ₹1,000 price. Exercised all four milestone variants, a repeated crossing, all four contextual explanations and ₹600 versus ₹400 week comparison before and after midnight.
- Inspected captured Home, Activity, Plan, Insights, Quick Add, Before You Buy, What-if, Grow and Settings. Compared purchase hierarchy to v1.3, checked adjacent chart colours and keyboard use. Populated routes at six widths, Light/Dark/System checks, long labels and 200% CSS zoom passed. CSS zoom is a reflow approximation. No screen reader session or hardware test is claimed.
- Reviewed storage failure and demo isolation tests, source network call sites, tracked files and dist inventory. Route tests observed only local GET requests. The build contains the application, imported styles, split bundles and matching third-party notices. No prototype HTML, contact details of the participant, private financial records, keys or environment files found in those assets. Attribution in third-party notices belongs to upstream authors.
- M5 initial JS 501.00 kB (159.60 gzip) became 490.25 kB (156.77 gzip) after splitting Before You Buy and final adjustments. No dependency upgrades. See the candidate report for lazy sizes. Physical and student checks remain [pending](MANUAL_QA_CHECKLIST.md).

## M3.1 · 13 December 2026 IST · Review build

**Automated checks passed. Gate B remains open.** M2 preflight reproduced typecheck, lint, 93/93 Vitest cases, production build and 36/36 Playwright cases before the local baseline commit `da925ec4ad3333208575f2eb7c61eabf5632bb7f`. M3.1 is the working tree on that commit. No changes to the approved reference, dependencies or financial engine.

### Results

| Check | Evidence |
|---|---|
| P1-16 · Safe-to-Spend | [Planner tests](../src/tests/planner.test.ts) and the 320px browser journey passed. Manual period, missing and invalid days, estimated costs, shortage, edit, reload and confirmed removal. Zero invented income or allowance. P2-31 remains a limited dependency. |
| P1-15 · Before You Buy | [Purchase tests](../src/tests/purchase.test.ts) and [projections](../src/tests/projections.test.ts) passed. User interface verified through preview, optional fields, cancel, log and release. Partially verified pending Grow in M3.2, category budget impact in M4 and wishlist in M5. |
| P1-17 · Quick Add | [Suggestions](../src/tests/entryChoices.test.ts) and automated journeys passed. Most recent two distinct active categories by type, amount focus, today, optional details collapsed, failed writes and single explicit save covered. Five-second student target unmeasured. |
| P1-22 · Demo | [Integrity tests](../src/tests/integrity.test.ts) and browser journeys passed. Fictional records are editable. Initial creation failure disabled saves. Tested refresh, preview, confirmed expense, cancelled reset, confirmed reset and exit. Normal snapshot remained byte-identical. Reset rejected in normal mode, on stale revision and on write failure. |

### Independent worked examples

Fixed local date 13 December 2026, goal due 2 January 2027. Five fictional entries give ₹1,500 income and ₹600 expenses. The ₹900 balance includes ₹400 reserved. Remaining essentials of ₹150 leave ₹350 flexible, or ₹50/day for seven days ending 19 December. The separate ₹2,000 goal needs ₹80/day over 20 days.

| Price | Balance after | Flexible | Essentials uncovered | Release | Reserved | Goal | Daily goal |
|---|---:|---:|---:|---:|---:|---:|---:|
| ₹0 | ₹900 | ₹350 | ₹0 | ₹0 | ₹400 | 20% | ₹80 |
| ₹250 | ₹650 | ₹100 | ₹0 | ₹0 | ₹400 | 20% | ₹80 |
| ₹400 | ₹500 | ₹0 | ₹50 | ₹0 | ₹400 | 20% | ₹80 |
| ₹600 | ₹300 | ₹0 | ₹150 | ₹100 | ₹300 | 15% | ₹85 |
| ₹1,000 | −₹100 | ₹0 | ₹150 | ₹400 | ₹0 | 0% | ₹100 |

All matched expected calculations. The last row is **unfunded by ₹100** and describes only a hypothetical recorded expense. The deadline stays fixed. A preview never writes to storage. Keeping ₹250 allows up to ₹250 additional reservation, producing ₹650 reserved, 32.5% progress and ₹67.50/day. A ₹600 price allows only ₹350 extra. With a ₹450 target and ₹400 reserved the alternative caps at ₹50. Already uncovered essentials of ₹100 plus ₹50 new shortage are shown separately.

Additional regressions covered ₹350, ₹500 and ₹900 boundaries, one-paisa crossings, blank and malformed prices, no goal, funded, today, overdue and negative balance. A recorded ₹50 snack produced ₹850 balance, ₹650 spending, 49.2% snacks, ₹300 flexible and ₹42.85/day available. Reserving ₹100 left ₹250 flexible and ₹75/day required. Cutting income by ₹700 required confirmation to release ₹200 and produced ₹90/day required. M1 projection fixtures also ran unchanged. No later-milestone interfaces were added.

### Commands and measurements

- `npm run typecheck`, `npm run lint`, `npm test` and `npm run test:coverage` passed. 100/100 in nine files, including all 93 previous cases and 27 total integrity cases. V8 measured 383/388 branches and 422/424 lines across domain, application, storage and store. Domain branches 99.03%. React components are outside this coverage metric.
- `MONEYWISE_CAPTURE=1 PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --workers=3 --reporter=list` built the production bundle and passed 54/54 in 35.7 seconds, 27 each in Chromium and WebKit. Includes 36 M0–M2 regressions and [18 M3.1 cases](../e2e/m31.spec.ts). Production JS 464.02 kB, 148.54 kB gzip. To regenerate just the M3.1 images add `e2e/m31.spec.ts` after `--` to avoid refreshing archived M2 captures.
- At 320, 390, 768 and 1440 CSS px both engines ran the integrated demo and purchase journey. No horizontal overflow detected on checked screens, uncaught page errors or off-origin requests in those journeys. Verified light and dark appearances, switching with active preview, keyboard entry, Back, Escape and reduced motion. An explicit reduced-motion check confirmed no outcome transform at 320px. The store publishes before feedback. No frame-rate or physical-device claim.
- Returning user at 390px, two entries already present. Three button clicks plus amount input. Node wall time from opening Quick Add to observing saved feedback for three ₹20 Travel entries was 301, 301 and 299 ms in Chromium and 334, 351 and 369 ms in WebKit. Playwright filled the amount automatically. These timings cannot establish student speed.

### Rendered comparison with prototype v1.3

The dedicated scene retains one centered price, verdict, goal bar, fixed date, pace change, alternative and collapsed numbers in the reference order. The production shell keeps four primary destinations. It adds a persistent demo indicator, reset and exit, optional category and description, and explicit release confirmation. The preview starts blank. No inactive links for deferred tools. Visual review prompted a whole-field focus ring, two-digit fractional paise display and an explanation when the reservation limit exceeds flexible funds.

| Production Chromium capture | Desktop light | Mobile dark |
|---|---|---|
| ₹250 preview | [1440px](qa/m31-purchase-1440.png) | [390px](qa/m31-purchase-390.png) |
| ₹600 release | [1440px](qa/m31-release-1440.png) | [390px](qa/m31-release-390.png) |
| Safe-to-Spend | [1440px](qa/m31-planner-1440.png) | [390px](qa/m31-planner-390.png) |
| Demo Home | [1440px](qa/m31-demo-1440.png) | [390px](qa/m31-demo-390.png) |

Full-page capture height expands to show all content. The 390px journey uses 844px height outside capture. Physical phone, on-screen keyboard, native Safari, screen reader and participant usability remain unverified. Browser data is local and can be cleared. One active writer per workspace is supported. Storage revision checks cannot make concurrent writes atomic.

## M2 mandatory tracker · 13 December 2026 IST

**Browser checks PASS. Participant and physical phone review pending.** The authorized preflight reproduced the M1 typecheck, lint, 89 tests, coverage, build and 12 shell checks before local commit `ec38c3d`. Reviewed the three uncovered branches and concurrent write limitation. M2 is the uncommitted working tree on this baseline. All 14 P0 workflows passed the browser matrix. The tracker closes 13 and leaves P0-14 open for phone evidence.

### Mandatory acceptance

| Brief | Browser result | Evidence |
|---|---|---|
| F1 · Entry | PASS | Recorded income and expenses through Quick Add. Positive decimals and backdating work. Blank, zero, negative, excess precision, exponent, above-limit, missing category and invalid dates rejected. Note and category survive correction. |
| F2 · History | PASS | Newest first, five records before deletion, four afterward. Reload and separate profile restart checks below. |
| F3 · Corrections | PASS | Changed snack amount and income category. Confirmed removal, reserve release, cancellation and guarded undo. Chart, history, balance and messages changed together. |
| F4 · Filters | PASS | Case-insensitive note and category search, category, type and inclusive dates combine. Reversed range, no matches and reset tested. Lifetime totals stay unchanged. |
| F5 · Goal and dashboard | PASS | Received, spent, signed balance, spending SVG with text list, goal creation, target change, progress, insufficient funds, completion and deletion checked. Empty states have no invented totals or proportions. |
| F6 · Smart alerts | PASS | Spending share changed twice. Required savings changed with reserves. Local midnight moved a goal from one day left to due today and then overdue. |

### Worked scenario through the production interface

Playwright set the clock to 13 December 2026 noon in Asia/Kolkata. Entered ₹1,500 pocket money and expenses of ₹270 snacks, ₹150 travel, ₹120 entertainment and ₹60 books. Created a ₹2,000 headphones goal due 2 January 2027, then explicitly reserved ₹400. The expected and observed results matched at each width and in both engines.

| Stage | Income | Expenses | Balance | Snacks | Reserved | Progress | Needed daily |
|---|---:|---:|---:|---:|---:|---:|---:|
| After reservation and reload | ₹1,500 | ₹600 | ₹900 | 45% | ₹400 | 20% | ₹80 |
| Edit snacks to ₹220 | ₹1,500 | ₹550 | ₹950 | 40% | ₹400 | 20% | ₹80 |
| Delete ₹60 books | ₹1,500 | ₹490 | ₹1,010 | 44.9% | ₹400 | 20% | ₹80 |

The reserve stays inside the balance. With no planned essentials in this scenario, ₹900 less ₹400 leaves ₹500 flexible. The separate M1 fixture includes ₹150 essentials. The remaining goal gap is ₹1,600 over 20 calendar days. In a separate test a ₹600 expense against ₹900 with ₹400 reserved requested a ₹100 release. Cancel kept ₹400 reserved. Confirm left ₹300 reserved and raised the daily requirement to ₹85.

### Test evidence

- Local macOS arm64, Node 26.14.0, npm 11.21.3. `npm --cache /tmp/moneywise-npm-cache ci --offline --ignore-scripts --strict-peer-deps --engine-strict --no-fund` passed. `npm ls --depth=0` resolved 21 direct packages. `npm run typecheck` and `npm run lint` exited 0.
- `npm test` and `npm run test:coverage` passed 93/93 across six files. 67 appearance, navigation, domain, projection and overview cases plus 26 integrity cases spanning commands, validation, storage and store integration. Retained all 89 prior cases. V8 coverage of domain, application, storage and store reached 339/342 branches and 396/398 lines. Domain alone reached 99.03% branches and 99.18% lines. Residual paths cover domain workspace exception translation and the watcher’s unexpected error rethrow. React coverage is outside these percentages.
- `MONEYWISE_CAPTURE=1 PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --workers=3 --reporter=list` ran `npm run build` then 36/36 passed in 28.6 seconds. JS 448.37 kB, 143.92 kB gzip. Chromium 160.0.8195.19 and WebKit 27.2 each ran six shell regressions and twelve tracker cases. See [shell](../e2e/m0-shell.spec.ts) and [tracker](../e2e/m2-tracker.spec.ts).
- Full journey at 320×640, 390×844, 768×1000 and 1440×1000. No page errors or non-preview requests in these journeys. No login, backend or financial API. Keyboard, focus return, Back, draft discard, reduced motion, Light/Dark/System and compact touch input covered separately. Checked a 320×568 touch context resized to 320×320 for Save visibility.
- Initial tests exposed ambiguous locators and equivalent zero-duration CSS units. Narrowed assertions. Short viewport review prompted focus, spacing and footer changes. A subsequent 320px regression in both engines showed that amount validation on blur shifted the category under the pointer. Moved validation to typing and asserted selection survives corrections. The full final suite passed.
- Separate Playwright check on Vite preview port 4177 used a fresh temporary persistent profile per engine. Closed and relaunched each browser against its own profile without injecting saved state. Both restored ₹1,500, the ₹2,000 goal and Dark appearance. Changed Pocket money to Gifts and reloaded to verify the edit in both.
- Injected quota failure left the draft available and storage unchanged before retry. Denied reads blocked writes. Malformed and future-version text survived retries. A second tab triggered a stale warning, disabled the old save and allowed reloading the current record. Keep one editing tab because localStorage has a race between the final check and write.

### Review evidence and limits

Chromium full-page captures after reload, before editing. The capture height expands to show the entire page including sticky navigation. [Desktop light](qa/m2-1440-light.png) · [Desktop dark](qa/m2-1440-dark.png) · [Mobile light](qa/m2-390-light.png) · [Mobile dark](qa/m2-390-dark.png).

Physical phone, real on-screen keyboard, native Safari, screen reader and student usability checks remain open. No measured Quick Add speed or competition score. Browser interaction tests use Playwright. No additional component testing library was installed. The participant should demonstrate the example in [project state](PROJECT_STATE.md) before authorizing the next milestone.

## M1 financial engine and data integrity

**13 December 2026 IST · Technical gate PASS · Participant review pending.** Baseline `fa8712b` contains 44 reviewed M0 files. M1 was tested in the working tree on macOS arm64. The preflight reran 17 M0 tests and compared the supplied references. The product acceptance count remains 0/50.

| Check | Command or method | Observed |
|---|---|---|
| Dependency verification | `npm --cache /tmp/moneywise-npm-cache install --strict-peer-deps --engine-strict --ignore-scripts --no-fund` | 9 packages added, 204 audited, zero vulnerabilities reported. |
| Clean install | `npm --cache /tmp/moneywise-npm-cache ci --ignore-scripts --strict-peer-deps --engine-strict --offline --no-fund` | 197 added from cache, exit 0. `npm ls --depth=0` resolved 20 direct packages. |
| Runtime | Checked lockfile engine ranges using semver and the installed Node binaries | All 162 M0 and 167 M1 ranges accepted Node 24.19.0 and 26.14.0. |
| Static checks | `npm run typecheck` and `npm run lint` | Both exit 0. The initial Intl decimal-string typing error was corrected and retested at the maximum safe paisa amount. |
| Unit and integration | `npm test` on Node 26, `node node_modules/vitest/vitest.mjs run` on Node 24, and a Node 26 repeat with `TZ=America/New_York` | 89/89 in 5 files on each run, including 17 M0 tests. |
| Coverage | `npm run test:coverage` | Domain 99.03% branches, 99.18% lines. Across domain, application, storage and store, 321/324 branches and 376/378 lines. Detailed HTML under ignored `coverage/`. |
| Node 24 build | `node node_modules/vite/bin/vite.js build --outDir /tmp/moneywise-m1-node24-build` | Exit 0 with separate temporary output. |
| Production build and shell regression | `PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --reporter=line --workers=2` | Node 26 production build succeeded. 12/12 passed in 3.2s, six each on Chromium 160.0.8195.19 and WebKit 27.2. JS 72.63 kB gzip. |
| Real storage, separate from shell regression | One-off Node Playwright check with a Vite development server on 127.0.0.1 port 5174. Imported repository and store modules directly in two isolated-context pages per engine. | Both engines passed. Two drafts started at revision 0. A saved 10,001 paise, B received a stale event and its save failed. Opening demo created five fictional records. A reload recovered exactly one normal entry at revision 1 and two distinct keys. |

### Independent results

All table values are rupees. Expected values came from FINANCIAL_ENGINE and PRODUCT_SPEC. The fixed date is 13 December 2026, with a 2 January 2027 deadline. The baseline produced ₹1,500 income, ₹600 spent, ₹900 balance, ₹400 reserved, ₹150 essentials, ₹350 flexible, ₹50/day allowance and 45% snacks. The goal gap of ₹1,600 over 20 days requires ₹80/day.

| Preview | Balance | Reserve | Flexible | Uncovered essentials | Release | Progress | Daily goal |
|---|---:|---:|---:|---:|---:|---:|---:|
| ₹250 | 650 | 400 | 100 | 0 | 0 | 20% | 80 |
| ₹400 | 500 | 400 | 0 | 50 | 0 | 20% | 80 |
| ₹600 | 300 | 300 | 0 | 150 | 100 | 15% | 85 |
| ₹1,000 | −100 | 0 | 0 | 150 | 400 | 0% | 100 |

The last preview is unfunded by ₹100. All previews preserved their input snapshots. Keeping ₹250 allowed a hypothetical reserve of ₹650, 32.5% progress and ₹67.50/day. Additional cases checked ₹0, ₹350, ₹500 and ₹900, prior shortfalls, budget impact, growth caps and conservation over 536 price/commitment combinations.

- An actual ₹50 snack resulted in ₹850 balance, ₹650 spent, 49.2% snacks, ₹300 flexible, ₹42.85/day allowance and ₹80/day goal pace.
- Reserving ₹100 yielded ₹500 reserved, ₹250 flexible, 25% and ₹75/day. Cutting income by ₹700 required confirmation to release ₹200, leaving ₹200 reserved, ₹150 shortfall and ₹90/day. Cancellation preserved the prior snapshot.
- Saving an extra ₹20 for 20 days projected ₹800 reserved, 40% and ₹1,200 remaining. Only explicit net assumptions triggered feasibility estimates.
- ₹500 per month at 8% produced ₹91,473.02 after 120 months and ₹1,73,019.11 after 180. The difference was ₹81,546.09. At 12 months, 0% returned ₹6,000 and −12% returned ₹5,680.76. A separate Python Decimal loop credited interest then added ₹500 each month to verify these figures.
- The annual lump example gave ₹1,079.46. Inflation gave ₹1,628.89 future price and ₹613.91 purchasing power. Equal weights at −20% and +10% yielded −5%. The both-falling example also lost value.

### Boundaries and remaining work

The three uncovered branches are the arithmetic-error handling paths in domain/workspace.ts and the unexpected-error rethrow in the store watcher. Arithmetic operators themselves have unsafe-value tests. V8 coverage excludes the shell and demo seed file. The demo seed was exercised through the isolation tests.

Failure injection covered quota, general write errors, unavailable reads, malformed data, unsupported schema, invalid references, revision exhaustion, stale revisions, same-revision replacement, delete undo and cancellation. Existing future entries after a clock rollback are flagged. Storage checks guard against observed changes. A simultaneous writer can still intervene between the final comparison and setItem. Use one active editing tab.

Browser regression covers the production M0 shell. Financial entry screens, recovery controls, real phone testing, Safari, usability, and Gates A–D remain pending. M1 data APIs are exercised by tests and are ready for later UI integration.

## M0 production evidence

**13 December 2026, IST. M0 technical gate PASS.** macOS 27.2.1 (26B131), Apple Silicon arm64, Node v26.14.0, npm 11.21.3. Tests ran against the local workspace before any commit.

| Check | Command or procedure | Observed | Status |
|---|---|---|---|
| Install and create lockfile | `npm install --ignore-scripts --strict-peer-deps --engine-strict` using a temporary npm cache | 188 packages added, 195 audited, zero advisories reported. | PASS |
| Clean lockfile install | `npm ci --ignore-scripts --strict-peer-deps --engine-strict --offline` using that cache | 188 packages added, 195 audited, exit 0. | PASS |
| Direct dependency resolution | `npm ls --depth=0` | All 17 direct dependencies resolved to their exact declared versions, exit 0. | PASS |
| Advisory check | `npm audit --json` against official npm | Zero advisories at all severities at check time. | PASS |
| Strict TypeScript | `npm run typecheck` | `tsc --noEmit` completed with exit 0. | PASS |
| ESLint | `npm run lint` | Zero errors and warnings, exit 0. | PASS |
| Unit tests | `npm test` | 17 tests passed across two files. Coverage here is the shell route mapping and appearance preference. | PASS |
| Production build | `npm run build` | Vite 8.4.2 produced static HTML, 13.93 kB CSS (3.92 kB gzip) and 230.38 kB JS (72.63 kB gzip). Only the application assets were present in `dist/`. | PASS |
| Development entry point | `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort` | Chromium opened Home, changed Settings to Dark, and restored it after reload. | PASS |
| Production preview | `PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --reporter=line --workers=2` | 12 tests passed, six each in Chromium 160.0.8195.19 and WebKit 27.2. Preview bound to loopback. | PASS |
| Visual inspection | Rendered Chromium screenshots at 1440px light Home and 320px dark Home/Settings | Desktop rail and bottom navigation were readable. Empty states rendered and appearance controls reflowed at 320px. | PASS |
| Design reference | `diff -qr` against the supplied `reference/` | All four references matched byte-for-byte. | PASS |

The smoke suite checks empty-state honesty, disabled Quick Add, four navigation links, direct Settings and unknown routes, browser history, keyboard skip and route focus, no external app resource requests on the navigation journey, and layout widths 320, 375, 768, 1024 and 1440 CSS px. Appearance is checked with OS changes, refresh, a blocked app bundle during boot, invalid preferences, denied storage and retained focus. Navigation writes no browser entries. The appearance flow writes only `moneywise:device:v1`.

The default sandbox blocked npm DNS and the local preview port. Both succeeded using approved tool calls. The first browser run passed 11 of 12 cases. WebKit on macOS needed the keyboard shortcut that visits links. Using Option+Tab made the full rerun pass without an app behavior change. [Apple’s Safari keyboard shortcuts](https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac)

**Acceptance status.** M0 uses desktop browser engines and emulated viewport widths. Full feature acceptance, actual Safari and phone interaction, assistive technology and student usability remain pending. Gate A, B, C and D are NOT RUN. P0-14 and P3-39 contain partial M0 evidence. Zero product IDs have passed acceptance.

## M3.2 · Financial planning and growth

M3.1 recovered and reverified 100 Vitest and 54 browser cases. M3.2 ran npm run typecheck, npm run lint, npm test, npm run test:coverage and MW_SHOTS=1 PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --workers=4 --reporter=list. Production build, 102 Vitest and 60 browser cases passed. Branches 422/432 and lines 453/455 outside React. M3.1 journeys retained, including fixed deadlines and reversible release. Checked P1-15–22 and INV-01–02. Quick Add student time, budget and wishlist integrations remain open.

What-if added ₹400 over 20 days to ₹400 reserved, yielding ₹800, 40% and ₹1,200 remaining. ₹500 per month for 120 months at 8% returned ₹91,473.02 on ₹60,000 contributed. Negative and flat rates passed. Receipt assumptions never change income. The ₹600 purchase proposes at most ₹350 for Grow. Both engines compared raw records before and after simulation. Corrected label selectors and the dashed contributions line, then retested. [Desktop](qa/m32-grow-1440.png) and [mobile](qa/m32-grow-390.png).

## M4 · Financial intelligence

Full M3.2 command sequence repeated. 105 Vitest cases, 66 production Playwright cases across Chromium and WebKit. Branches 447/462, lines 490/493. Retained mandatory F1–F6 and demo isolation. First run found older tests selecting every disclosure or projection across pages. Scoped them to Quick Add and the active simulator panel. No expected outcome changes. Corrected capture timing to wait for toast dismissal.

Fixture travel spending ₹150 against ₹200 rose to ₹160, ₹200 and ₹201. Verified approaching, reached, exceeded, budget edit and January reset. The purchase preview honored a selected category. Label editing produced ₹1 needs. Reducing the essential estimate by the ₹51 paid restored ₹350 flexible. Weekly change from zero shows no percentage. Confirmed four threshold crossings, no duplicate awards after release and repeat, and persistence at 25%. Start months January 2027 and January 2032 through December 2041 gave 180 and 120 monthly payments. Compared gains, zero and losses. Inflation at 5% for ten years gave ₹1,628.89 future price and ₹613.91 present purchasing power for ₹1,000. [Desktop](qa/m4-review-1440.png) and [mobile](qa/m4-review-390.png).

## M5 · Personalization, motion and portability

13 December 2026. Typecheck, ESLint, npm test and test:coverage passed. 111 tests, 544/591 branches and 566/585 lines across configured logic. Production test:e2e with four workers passed 78/78 in 42.3s. The first run counted an extra portal link from another lesson. Checked each destination by accessible name and URL. Corrected a truncated calendar month found in the 320px capture, cleared day selection on filter reset and stale wishlist prefill on navigation. Reviewed [calendar](qa/m5-calendar-320.png), [dark settings](qa/m5-settings-390.png) and [desktop review](qa/m5-insights-1440.png).

Chromium against Vite dev with React StrictMode recorded onboarding and two rapid saves as three revisions, two transactions and one badge. No replay on reload or console/page errors. Production Quick Add automation reported 309–362 ms per recorded expense over six runs with a controlled clock. This measures the test journey, not student speed. Real hardware, keyboard and participant checks pending.

Main JS 501.00 kB (159.60 gzip) warrants M6 splitting. Separate lazy timeline 27.81 kB gzip shared by Feedback (1.36) and Grow (3.75), Transfer 1.29. SVG timelines run after successful writes. Motion handles the surrounding UI. Reduced motion substitutes static confirmation.

## M7 baseline · 14 December 2026

Verified main at 24111364fdb3f42ef8422c0b3b7ed00a6b89200b. Created codex/phase-2 from that exact commit. No tracked changes. The three older untracked documents ending in “ 2.md” remain excluded. M6 reran npm run typecheck, npm run lint, npm test, npm run test:coverage and PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --workers=4 --reporter=list. Passed 112 logic and 96 production browser cases. Main JS 490.25 kB, 156.77 gzip. M7 stage gates use the same commands with Vitest running once under coverage, six workers and fully parallel isolated browser contexts unless specified otherwise. M6 physical evidence remains open.

## M7-A · 14 December 2026

Migration and backup v1 cases passed in migration.test, integrity and transfer. Tested General fallback, successful persistence, quota-like failure, idempotence, strict envelope and missing or invalid records. Unsupported fixtures now use v3, with incomplete v2 tested as malformed. No automated failures.

Typecheck, ESLint, Vitest with V8, production build and two-engine Playwright passed. Tests 115 passed (115) · Branches : 88.19% ( 553/627 ) · Lines : 94.94% ( 601/633 ) · dist/assets/index-CQbWjbZn.js 493.12 kB │ gzip: 157.77 kB ·  96 passed (41.9s)

## M7-B · 14 December 2026

P4-43–46. Tested priority and both goal releases, transfers, mixed debt and ordinary entries, schedule consent and history in advanced.test and m7b. Corrected reversed wallet-free goal test selections and reran. Financial fixtures and presenter steps updated. No automated failures.

Typecheck, ESLint, Vitest with V8, production build and two-engine Playwright passed. Tests 119 passed (119) · Branches : 91.42% ( 693/758 ) · Lines : 97.11% ( 708/729 ) · dist/assets/index-Xd_1aPOi.js 501.48 kB │ gzip: 160.47 kB ·  102 passed (44.5s)

## M7-C · 14 December 2026

P4-49 and INV-09. Forecast and practice tests cover receipts, schedules, principal, priorities and signed outcomes. Both browser engines preserved ledger bytes after practice save, reset and forecast. Lazy forecast 2.98 kB and practice 1.51 kB gzip. No automated failures.

Typecheck, ESLint, Vitest with V8, production build and two-engine Playwright passed. Tests 122 passed (122) · Branches : 91.48% ( 731/799 ) · Lines : 96.56% ( 760/787 ) · dist/assets/index-CzWNgBSr.js 501.89 kB │ gzip: 160.56 kB ·  104 passed (46.4s)

## M7-D · 14 December 2026

HP · Fixed-key learning, Monday review, level-up with zero cash, static feedback, demo isolation, quota and stale replay, old-backup and undo checks passed. First run failed at the test label including a currency glyph. Used the actual accessible textbox name and reran the complete suite. No financial effect.

Typecheck, ESLint, Vitest with V8, production build and two-engine Playwright passed. Tests 125 passed (125) · Branches : 91.61% ( 754/823 ) · Lines : 96.91% ( 785/810 ) · dist/assets/index-D2wxJmgQ.js 504.21 kB │ gzip: 161.38 kB ·  108 passed (47.8s)

## M7-E · 14 December 2026

P4-48 · PWA and Offline Functionality. Both browsers read 701,799 bytes in 19 cached files. Initial focused run exposed an offline reload miss on #/home. Normalizing route fragments fixed both engines. Reopening, offline entry, edit, goal, reserve, lazy Grow and forecast, reconnection and update verified. A missing icon rejected a broken update. A changed worker waited for an open v1 draft, preserved its v2 save and unrelated cache, and retired the previous version. Physical install pending.

Typecheck, ESLint, Vitest with V8, production build and two-engine Playwright passed. Tests 125 passed (125) · Branches : 91.61% ( 754/823 ) · Lines : 96.91% ( 785/810 ) · dist/assets/index-Dqwa3nrL.js 506.12 kB │ gzip: 162.09 kB ·  112 passed (51.4s)

## Integrated acceptance details · 14 December 2026

With Node 26.14.0 and npm 11.21.3, ran offline npm ci with ignore-scripts, strict-peer-deps and engine-strict from the existing cache. Installed 203 packages with no lockfile changes. Typecheck, ESLint, Vitest and V8 passed. The separate coverage pass repeats the same 128 cases. Production Vite build plus Playwright on loopback preview passed with six workers, fully parallel and MW_SHOTS=m7. Each engine passed 65 cases, including offline and update checks. See [M7 report](PHASE_2_COMPLETION_REPORT.md) and [feature evidence](FEATURE_STATUS.csv). No assertion was dropped to pass this gate.

Integrated review found the isolated borrowing case. A ₹100 loan with no other cash cannot safely cover a ₹25 purchase. The new test checks the ₹25 exposure, ₹75 cash, zero flexible and unchanged source. Added combined restore, weekly and priority, invalid schedule, invalid wallet and debt checks. At 320, 375, 390, 768, 1024 and 1440px checked advanced disclosures with Enter, labels, control positions, document width, console page errors, view-only isolation and light/dark or reduced-motion cases. M6 keyboard, theme and CSS zoom regression reran. Rechecked the production captures after increasing the capture height to avoid a fixed navigation overlay in the mobile portfolio image. These are browser viewport results. Physical testing remains pending.

## M7-F · 14 December 2026

All 58 active IDs audited in PHASE_2_COMPLETION_REPORT and FEATURE_STATUS. 54 local PASS and four PARTIAL (P0-14, P1-17, P3-40, P4-48). F1–F6 browser gate passed. Domain 388/388 lines and 328/334 branches. Matrix counts, screenshot and evidence paths checked. No automated blocker.

Typecheck, ESLint, Vitest with V8, production build and two-engine Playwright passed. Tests 128 passed (128) ·  Tests 128 passed (128) · Branches : 92.92% ( 775/834 ) · Lines : 97.17% ( 790/813 ) · dist/assets/index-BOPOqwTY.js 498.73 kB │ gzip: 160.21 kB ·  130 passed (1.1m)

## M8.1 · 18 December 2026 · Mobile save and HTTPS preview

Baseline `95f3d48`. Clean production build, `npm run typecheck`, `npm run lint` and `npm run test:coverage` passed. Vitest 137/137 across 22 files. `PLAYWRIGHT_BROWSERS_PATH=/tmp/moneywise-playwright npm run test:e2e -- --workers=6 --fully-parallel --reporter=list` passed 162/162 across Chromium and WebKit. Total 299 local checks, including all 295 baseline cases. The two new journeys ran in both engines. On the original Chromium build the LAN-style HTTP case reported a save error before persistence. The repaired build saved exact paise on HTTP in both engines.

With `MONEYWISE_PREVIEW_URL` set to the participant URL, ran `npx playwright test e2e/m81.spec.ts e2e/m7e.spec.ts -g 'mobile touch money|complete shell reopens' --workers=2` with the same browsers. Four passes, two per engine, using Pixel 7 and iPhone 13 emulation. Steps covered validated touch entry, edits, deletion, dashboard calculations, goal reservation and completion, refresh, tab reopening, manifest and offline navigation and writes. Verified 32 files in the offline cache in each engine. Separate temporary persistent profiles retained ₹5 after browser process restart in Chromium and WebKit. All 33 public payload files matched the local staging build over unauthenticated HTTPS. Actual device testing and installation remain open. See [M8.1 preview and participant checklist](M81_PREVIEW_REPORT.md).
