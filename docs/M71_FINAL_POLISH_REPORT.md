# MoneyWise · M7.1 final student polish

15 December 2026 · Local production build · `codex/phase-2` · Baseline `52942a53fb5061aad60f07e729f4a833062c7300`

**Automated checks passed.** All 58 active destinations remain implemented. The [feature record](M71_FEATURE_DISCOVERABILITY.csv) has 54 passes and four partials awaiting human or device evidence. All six competition journeys passed in both browser engines. This is a local review candidate. M7.2 has not started.

[Open the paired gallery](qa/m71-polish/index.html) · [Measurements](qa/m71-polish/comparison.csv) · [Contrast](qa/m71-polish/contrast.csv) · [270 results](qa/m71-polish/regression.csv) · [Terminology](M71_TERMINOLOGY.md) · [Participant checks](M71_PARTICIPANT_CHECKLIST.md)

## What the student sees

| Task | Observed result | Before | After |
|---|---|---|---|
| Check today’s allowance | Home keeps ₹145 available above ₹885 total. “About ₹20.71 a day through 19 Dec” includes the final day. | [Home](qa/m71/after/home-default-390-light-view.png) | [Home](qa/m71-polish/after/home-default-390-light-view.png) |
| Explain the difference | The sheet title and close icon now use the sheet’s foreground. | [Faint heading](qa/m71/after/money-390-light-view.png) | [My money breakdown](qa/m71-polish/after/money-390-light-view.png) |
| Add a snack | Larger focused amount, six built-in icon choices, date, wallet and explicit Save ₹30. | [Entry](qa/m71-polish/before/quick-add-food-390-light-view.png) | [Entry](qa/m71-polish/after/quick-add-food-390-light-view.png) |
| Preview a purchase | Conditional sentences separate the shortfall, protected money, deadline and saving alternative. | [₹250](qa/m71/after/buy-price-250-390-light-full.png) | [₹250](qa/m71-polish/after/buy-price-250-390-light-full.png) |
| Explore time and returns | One slider adjusts the chart horizon. Exact duration and rate share an optional disclosure. | [Grow](qa/m71/after/grow-default-390-dark-full.png) | [Grow](qa/m71-polish/after/grow-default-390-dark-full.png) |
| Practise investing | The loaded portfolio shows ₹9,500 after a ₹500 fictional loss. | [Loaded lesson](qa/m71-polish/before/sandbox-1440-dark-view.png) | [Loaded lesson](qa/m71-polish/after/sandbox-1440-dark-view.png) |
| Check an achievement | Level, points remaining and four original SVG badges. The earned date, unearned actions, learning and points history are explicit. | [After one entry](qa/m71-polish/before/progress-earned-390-dark-full.png) | [After one entry](qa/m71-polish/after/progress-earned-390-dark-full.png) |

History, Plan, Review, wallet transfer, repayment, regular payments, spending limits and Settings retain their existing paths. The gallery includes those states. The badge collection adds detail. My progress grew from 62 to 74 default words and from 844 to 1,018 px on mobile. Its desktop page still fits 900 px. Reward criteria, deduplication, GSAP feedback and reduced-motion alternatives remain intact.

## Measured interaction cost

**Quick Add** starts at the global Add control with an ordinary, funded transaction, default date and wallet. Count each button activation once, and count typing separately. Exclude optional changes and safety confirmations. These are action counts, independent of typing speed.

| Journey | Before | After | Actions in the final build |
|---|---|---|---|
| Spent | 3 taps + amount | 3 taps + amount | Add → type 30 → Food → Save ₹30 |
| Received | 4 taps + amount | 4 taps + amount | Add → Received → type amount → Pocket money → Save |
| Default mobile sheet | 31 words, 11 buttons | 28 words, 11 buttons | Repeat and Note & label stay optional. |

The amount receives focus with decimal input mode. The editor sizes itself against the visual viewport. At 375 × 370 the entire Save button remained visible and worked in both engines. The main body can scroll. A physical keyboard overlay and the five-second student target remain unverified. Both engines also saved Food at 3,000 paise as expense-0 and restored it after refresh. A separate 320 px check created a custom Food, selected it beside Food & snacks, and reloaded the correct custom ID with 3,050 paise. The formatter displays ₹30.50 as ₹30.5.

### Grow defaults

| Measure | 390 × 844 before → after | 1440 × 900 before → after |
|---|---|---|
| Full rendered words | 121 → 101 | 121 → 101 |
| First viewport words | 59 → 71 | 82 → 99 |
| Buttons | 16 → 12 | 16 → 12 |
| Exposed inputs including slider | 4 → 2 | 4 → 2 |
| Selectable controls | 6 → 6 | 6 → 6 |
| Disclosures | 0 → 1 | 0 → 1 |
| Document height | 1,692 → 1,480 px | 1,184 → 984 px |

The first viewport shows more words because the shorter layout brings the return choices and precise control label into view. The initial page has 16.5% fewer words, 25% fewer buttons and half as many exposed inputs. Seven lesson buttons remain visible in the page. The slider changes the simulated end date and recalculates the result. Monthly steps run from 1 to 360 months and Once runs from 1 to 30 years. Each mode retains its own draft duration. The precise disclosure accepts a custom yearly change from −50% through 30%. Month-end timing, compounding, loss risk and excluded fees, taxes and inflation remain visible.

The [measurement script](../scripts/audit-polish.mjs) uses the original main or active dialog scope. Full words use whitespace tokens in rendered innerText. First-view words use text-node rectangles within the viewport, excluding select options, SVG and screen-reader-only content. Separate text nodes and clipping can affect counts. Control counts cover rendered elements throughout the default page and overlap, e.g. a pressed-state button also counts as selectable. Height is the document height, including the underlying page for dialogs. These figures measure layout and cannot establish student comprehension.

## Contrast audit

The white native dialog was a descendant of the dark balance card. Its heading matched `.balance-card h2` and the close glyph matched `.balance-card svg`. The card also supplied a local focus colour. Showing the dialog in the top layer did not break CSS inheritance. Moving the sheet beside the card and using `--mw-ink` for its heading and close button restored the intended colours. Selected category and return buttons also gained visible dark-mode edges. Chart keys mirror the solid and dashed strokes.

| Sample | Before | After |
|---|---|---|
| Light heading | 1.288∶1 | 15.129∶1 |
| Light close icon | 1.290∶1 | 15.129∶1 |
| Dark heading | 10.284∶1 | 12.112∶1 |
| Dark close icon | 10.270∶1 | 12.112∶1 |

On both widths the original colours were #DDE5DB and #D5ED85. Light now uses #202822 on white and Dark uses #F5F5F0 on #29322B. Both engines checked that the dialog, heading and close glyph agree. The [computed colour scan](qa/m71-polish/contrast.csv) checked 9,052 pairs across 56 states × two sizes × two themes in Chromium. Zero sampled failures. Text minimum 4.871∶1 and placeholder minimum 5.662∶1 against 4.5∶1. Against 3∶1, minima were 3.298 for control edges, 4.906 for icons and plots, 4.620 for progress bars and 5.370 for allocation fills.

The scan used relative luminance against the nearest opaque background on default routes, each sheet family, all seven Grow topics, validation, purchase warnings, repayment and savings release, discard and save feedback. It excludes disabled and hidden elements, browser-owned controls, translucent compositing and decorative artwork. It cannot certify every focus state, assistive technology or device display. Keyboard, Escape and zoom checks are separate.

## Financial checks and protections

- In the fictional profile, ₹1,500 received minus ₹675 spent plus ₹120 debt inflows minus ₹60 outflows gives ₹885. Subtract ₹500 saved, ₹90 to repay and ₹150 upcoming costs to get ₹145. Seven days rounded down gives ₹20.71 per day.
- A ₹100 purchase leaves ₹45 available. At ₹250 the student would be ₹105 short for costs. Saving the available ₹145 instead would bring the primary goal to ₹545, or 27.3%, requiring ₹72.75 per day. A selected Food limit would be exceeded by ₹215 for that purchase.
- At ₹400 the preview uses ₹105 of savings across two goals. ₹395 remains on the primary goal, ₹150 of costs are uncovered and the deadline stays fixed. Recording a release requires confirmation. At ₹1,000 the total shortfall of ₹115 comes first, with a separate ₹90 repayment warning. Record purchase is absent. Previews leave the ledger unchanged.
- Grow shows ₹60,000 paid in and ₹91,473.02 for ₹500 at each month-end for 120 months at 8% nominal annual change divided by 12. Thirteen payments at 0% give ₹6,500. One ₹500 payment at −10% for one year gives ₹450. Slider bounds, custom inputs, separate drafts, loaded practice and record immutability passed.
- No changes to domain calculations, application commands, storage, store, workspace schema, dependencies or lockfile. Main remains at `2411136` and the M7 baseline at `87336e8` remains in history.

## Regression and evidence

| Gate | Result |
|---|---|
| TypeScript and ESLint | Passed, zero lint warnings |
| Vitest | 128 passed across 18 files. Coverage rerun excluded from totals. |
| Coverage | Domain 388/388 lines, 328/334 branches. Instrumented total 97.17% lines, 92.92% branches. |
| Production preview | 71 Chromium and 71 WebKit passed with no skips. Two additional cases per engine. |
| Responsive and motion | 320, 375, 390, 768, 1024, 1440 px, 2× CSS zoom, keyboard, theme, normal and reduced motion checks passed. |
| Integrity | Write failure, stale data, demo isolation, wallet transfers, debt, release, milestones, HP, CSV and backup/restore passed. Offline reopen, writes and reconnect passed in both engines. |
| Build | Initial JS 490.83 → 492.10 kB, gzip 158.35 → 158.91 kB. CSS 40.92 → 44.72 kB, gzip 9.90 → 10.59 kB. Offline shell 27 files, 728,299 bytes. |

The first full browser pass exposed four date selector failures. Today changed the accessible name of the date control. An explicit Date name restored the contract and the full suite passed on rerun. Existing journeys retain their financial assertions and use the current action names.

| Competition requirement | Production evidence in both engines |
|---|---|
| F1 | Invalid and valid entries, date, category and persisted amount |
| F2 | Newest-first History and reload |
| F3 | Edit, delete, recalculation and undo |
| F4 | Search, category, date and filter removal |
| F5 | Dashboard, category chart, dated goal, funding and progress |
| F6 | Category share and date-based goal messages including midnight |

See [tracker journeys](../e2e/m2-tracker.spec.ts) at 320, 390, 768 and 1440 px and [polish checks](../e2e/m71.spec.ts). Every active feature row links to at least one executed suite. Shared workflows cover several IDs. The four partials concern real-world acceptance.

### Reproduction and scope

Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:coverage`, `npm run test:e2e -- --workers=5 --fully-parallel --reporter=list` then `node scripts/audit-polish.mjs` with the installed Playwright browsers. The browser suite builds and serves production locally. The evidence script uses the local build and isolated [fictional fixture](../e2e/fictional-m71.json) at noon in India on 13 December 2026. It waits for fonts and the portfolio result. Static captures use reduced motion.

The offline gallery pairs 132 final PNGs over 23 states with 128 distinct originals. 116 came from the [previous production captures](qa/m71/after/). Twelve more were captured from a temporary export of 52942a5 for the loaded sandbox, filled Food entry and earned badge. The prior sandbox loading image was excluded. Four before views already fit one screen and serve both extents. Native first views and metrics use the requested dimensions. Full after views extend viewport height to the document for unobscured reading. Older full captures can show sticky navigation over content. All gallery pairs decoded at the expected widths in Chromium. Pillow verified dimensions and nonblank pixel variation. Representative pairs received visual inspection.

**Stop here.** The [participant checklist](M71_PARTICIPANT_CHECKLIST.md) covers unassisted tasks, real keyboard and native Safari (P0-14), timed Quick Add (P1-17), device motion (P3-40) and actual installation (P4-48). No student results or device tests are claimed. No merge, deployment, publication or submission.
