# MoneyWise-Next (`v2.0.0`)

A browser-based pocket money and savings companion for students. A balance alone cannot answer “Can I buy this and still cover my plans?” **MoneyWise-Next** separates money received, spending, savings deliberately set aside, and upcoming costs — now redesigned with the M8.2 neutral Midnight & Lime system and M8.3 *“Quiet Craft, Living Numbers”* visual, interaction, and educational SVG upgrades.

> **Educational, local-first & fictional data only.** MoneyWise-Next has no accounts, backend, payments, analytics, advertising, or financial advice. All investment scenarios are hypothetical and can show losses. The original competition submission repository (`MoneyWise`) remains separate and unmodified.

![MoneyWise-Next desktop Home in Dark mode using fictional demo data](docs/qa/m83/after-home-1440-dark.png)

## What's New in `v2.0.0` (M8.2 + M8.3)

- **Signature Midnight & Lime Hero:** Subtle ambient lime radial lighting, split-weight `₹` currency formatting (preserving exact single-string accessibility), inline loans note when borrowing/lending exists, and a live **Money Split Ribbon** (`Saved / Upcoming / To repay / Free`).
- **Interactive Spending Donut:** Click or hover a category slice or legend item to lock/highlight its share, amount, and contextual tip.
- **Before You Buy Visual Impact Bar:** Instant proportional allocation bar showing `Left` / `From free` / `From savings` / `Short` right inside the verdict, with sample price presets (`₹50`, `₹100`, `₹250`, `₹500`) and collapsible mobile keypad.
- **Quick Add Craft:** Amount-first entry sheet with tactile borderless tonal keypad, collapsed optional controls, spring entrance, bottom grabber bar, and post-persistence confirmation feedback.
- **Student-Intent Plan & Spending Story Review:** Plan grouped by student goals rather than settings menus, bespoke geometric motifs on *Grow* and *Things I want*, Review weekly spending story with directional **Week-over-Week Delta Pill**, and one contextual next step.
- **Interactive Educational Playgrounds (Grow & Forecast):**
  - Gradient-filled compounding and forecast area charts with unclipped endpoint halos and keyboard inspection (`←` / `→`).
  - **Prices rise over time:** Side-by-side purchasing-power bars (`100%` Today vs **`61%`** in 10 yrs at 5% inflation).
  - **Spread your money:** Reactive tilting two-asset **Balance Scale SVG** showing weighted outcomes.
  - **Spot a scam:** Numbered AA-contrast **Red-Flag Scenario Cards** with SEBI educational links and quiz.
- **Collectible Progress & Goals:** Concentric quarter-tick `GoalEmblem`, beveled hexagonal Habit crest, etched earned/locked badges, and `Monitor`/`Sun`/`Moon` Appearance radios (`System` default, `Light`, `Dark`).
- **Before/After Gallery & Motion Clips:** Open [docs/qa/m83/index.html](docs/qa/m83/index.html) locally to view 14 before/after screenshot pairs, 3 Grow playground captures, and 3 `.webm` motion recordings.

## Try a Decision (Fictional Demo)

Select **Explore demo** from Home. In a fresh demo, ₹1,500 received minus ₹600 spent leaves ₹900. With ₹400 reserved for headphones and ₹150 earmarked for remaining costs, **₹350** is available to spend (about ₹50/day over 7 days). Open **Before you buy**, tap **₹250**, and see the proportional bar split into **₹100 left** and **₹250 from free**. Previewing never writes records; saving a purchase requires explicit action.

## Run Locally

Requires **Node 24 or 26** and **npm 11+**. Tested with Node `26.14.0` and npm `11.21.3`.

```sh
npm ci --ignore-scripts --strict-peer-deps --engine-strict
npm run dev
```

Verify everything locally:

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

For the full Playwright browser suite (Chromium + WebKit):

```sh
npx playwright install chromium webkit
NO_PROXY=127.0.0.1,localhost npx playwright test --reporter=list
```

## Verification Summary (`v2.0.0`)

- `npm run typecheck`: **PASS** (0 errors, `exactOptionalPropertyTypes: true`)
- `npm run lint` (`--max-warnings 0`): **PASS** (0 errors, 0 warnings)
- `npm test` (Vitest): **PASS** (22 files, **137 / 137** passed)
- `npm run build` (Vite 8.4.2): **PASS** (26 chunks; initial JS `497.10 kB` / `160.00 kB` gz; CSS `75.52 kB` / `16.12 kB` gz; lazy GSAP `70.79 kB` / `27.81 kB` gz)
- Playwright (Chromium & WebKit): **PASS** (**174 / 174** passed, including offline PWA, HTTP save without `randomUUID`, M8.2 & M8.3 checks, and 0 horizontal overflows at `320px`, `390px`, `768px`, and `1440px`)
- **Total automated checks:** **311 / 311 PASS**
- Physical phone testing, live VoiceOver/TalkBack, and unassisted student usability testing are **NOT RUN**.

See [docs/M83_REGRESSION_REPORT.md](docs/M83_REGRESSION_REPORT.md), [docs/M83_QUALITY_ASSESSMENT.md](docs/M83_QUALITY_ASSESSMENT.md), [docs/M83_IMPLEMENTATION_REPORT.md](docs/M83_IMPLEMENTATION_REPORT.md), and [docs/FEATURE_STATUS.csv](docs/FEATURE_STATUS.csv).

## Architecture, Data & Privacy

- Static React 19 + TypeScript + Vite SPA with four primary routes (`Home`, `History`, `Plan`, `Review`), global `Quick Add`, and offline-capable service worker.
- All actual money calculations live in [src/domain/](src/domain/) using safe **integer paise**. Simulations use floating-point math and never write to the ledger.
- Commands validate proposals before committing to versioned `localStorage` (`normal` and `demo` isolated). Backups and CSV exports are plain text — keep them private.
- Only user-opened SEBI investor-education links leave the app. Zero external runtime APIs, fonts, trackers, or CDNs.

## AI Assistance & Disclosures

This project is an individual student buildathon evolution. The participant directed scope, design feedback, review, and publication decisions. The following AI assistants contributed during development:

- **ChatGPT:** planning, design handoff, and prototype guidance.
- **OpenAI Codex:** earlier implementation milestones (M0–M8.1), tests, SVG feedback graphics, browser automation, and documentation.
- **Antigravity (Google DeepMind / Gemini):** M8.2 UI/UX audit & refinement, M8.3 creative research & visual/motion implementation, original inline SVG diagrams, Playwright screenshot/motion capture, sanitization audit, and publication verification.

All fictional examples use synthetic data only.

## Dependencies, Assets & Licenses

**Zero new runtime dependencies** were added in M8.2 or M8.3. All M8.3 visual art (`EmptyWalletArt`, `ExploreMotif`, `ScaleDiagram`, `PowerBars`, enhanced `GoalEmblem`, hexagonal Habit crest, etched badge medallions) are original inline SVGs using semantic CSS tokens.

- **Runtime:** `react` / `react-dom` 19.3.1 (MIT), `zustand` 5.1.0 (MIT), `zod` 4.6.7 (MIT), `lucide-react` 1.91.0 (ISC), `motion` 15.0.2 (MIT), `gsap` 3.15.1 & `@gsap/react` 2.1.2 (GSAP Standard "no charge" license).
- **Development:** Vite 8.4.2, TypeScript 6.0.3, Vitest 5.1.2, ESLint 10.17.0, Playwright 1.66.0, Tailwind CSS 4.3.5.
- **External references consulted (not copied):** 32 design/engineering references documented in [docs/M83_REFERENCE_LIBRARY.md](docs/M83_REFERENCE_LIBRARY.md). Educational copy informed by [SEBI Investor](https://investor.sebi.gov.in/) and its [fraud guide](https://investor.sebi.gov.in/beware-of-investment.html).
- Full notices: [public/THIRD_PARTY_NOTICES.txt](public/THIRD_PARTY_NOTICES.txt), [docs/M83_ASSET_AND_LICENSE_REGISTER.md](docs/M83_ASSET_AND_LICENSE_REGISTER.md), and [docs/TOOL_AND_LICENSE_REGISTER.md](docs/TOOL_AND_LICENSE_REGISTER.md).
