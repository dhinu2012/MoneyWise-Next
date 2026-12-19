# MoneyWise — M8.2 Baseline Experience Audit

**Date:** 19 December 2026  
**Scope:** Read-only audit of repository state (`23c7c70`, branch `experimental`), local production build (`dist/`), existing M7.2 evidence (`docs/qa/m72/`), and 82 fresh live Chrome captures across `320×740`, `390×844`, `768×1024`, and `1440×900` (Light & Dark, empty & demo states).  
**Code modified during audit:** None.  
**Reference handbook:** `DESIGN_HANDBOOK.md (external reference)` (v1.0, 89 entries, read completely).  
**Additional research context:** `docs/DESIGN_RESEARCH.md` (V1 desk review) and `docs/M72_DESIGN_RESEARCH.md`.  
**Standalone V1/V2 exports:** Not present in this repository; `DESIGN_HANDBOOK.md` §14 provenance note applies.

> **Disclaimer on testing scope:** All live browser captures ran in headless Google Chrome (desktop engine, viewport emulation) on macOS. **Physical phones, native iOS Safari, Android Chrome soft keyboard, live VoiceOver/TalkBack screen-reader sessions, and unassisted student usability testing were NOT RUN in this audit.**

---

## 1. Repository & Capability Verification

Verified against `package.json`, `src/`, and `docs/FEATURE_STATUS.csv`:

| Aspect | Verified state |
|---|---|
| Active capabilities | **58** (P0: 14, P1: 8, P2: 10, P3: 10, INV-01–08: 8, P4/Phase 2: 8 including P4-43..46, P4-48..49, INV-09, HP). `P4-47` (Multilingual Support) was removed 14 Dec 2026. |
| Tracked partial IDs | **4** (`P0-14` Responsive UX, `P1-17` Quick Add, `P3-40` Micro-interactions, `P4-48` PWA) — all pending physical-device / human verification. |
| Primary routes | 4 (`#/home`, `#/activity`, `#/plan`, `#/insights`) + global Quick Add modal + `#/settings` + 14 secondary hash routes. |
| Runtime dependencies | `react` 19.3.1, `react-dom` 19.3.1, `lucide-react` 1.91.0, `motion` 15.0.2, `gsap` 3.15.1, `@gsap/react` 2.1.2, `zod` 4.6.7, `zustand` 5.1.0. **No Recharts, shadcn/ui, Magic UI, or extra icon libraries installed.** |
| Production build size | Initial JS `485.82 kB` (`157.09 kB` gzip); initial CSS `49.55 kB` (`11.52 kB` gzip); lazy GSAP chunk `timeline-*.js` `70.79 kB` (`27.81 kB` gzip); 24 chunks total; builds in `333 ms`. |
| CSS architecture | 5 stylesheets (`app.css`, `tracker.css`, `decision.css`, `tools.css`, `student.css`) + `reference/design-tokens.css` + Tailwind v4 (`@import "tailwindcss" source(none)` barely used — mostly bespoke CSS). |
| Hardcoded hex colors | **17 occurrences** outside `design-tokens.css`: 6 in `src/app/Feedback.tsx`, 3 in `src/styles/student.css`, 8 in `src/styles/tracker.css`. |
| Mobile save defect (M8.1) | Previously fixed `crypto.randomUUID()` missing on plain HTTP origins (`docs/M81_PREVIEW_REPORT.md`) using `crypto.getRandomValues()` fallback. Physical-device confirmation remains open. |
| Public preview URL | `https://moneywise-m81-preview-ax7mqy03j-marc-cbed.vercel.app` (not modified; live audit ran against identical local build from `23c7c70`). |

---

## 2. Quantitative Baseline Metrics (Live Chrome, 390×844 Light)

Collected from headless Chrome DOM inspection of the local production build (`scratch/baseline/audit-metrics.json`):

| Screen (state) | Words | `₹` values | Panels | Nested panels | Bordered boxes | Buttons | Links | Targets <44px | Fonts <13px | Scroll H (px) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `empty:home` | 64 | 4 | 2 | 0 | 3 | 6 | 1 | 0 | 0 | 1,179 |
| `demo:home` | 137 | 16 | 2 | 0 | 3 | 7 | 6 | 0 | 1 | 1,946 |
| `demo:plan` | 93 | 9 | 4 | 0 | 5 | 5 | 12 | 0 | 5 | 1,602 |
| `demo:insights` | 115 | 15 | 2 | 0 | 2 | 2 | 6 | 1 | 2 | 1,566 |
| `demo:activity` | 78 | 5 | 1 | 0 | 2 | 10 | 1 | 0 | 0 | 1,025 |
| `demo:buy` (empty) | 36 | 0 | 1 | 0 | 3 | 2 | 1 | 0 | 0 | 844 |
| `demo:buy-250` (pad open) | 112 | 9 | 1 | 0 | 18 | 22 | 2 | 1 | 0 | 1,533 |
| `demo:grow` | 115 | 3 | 3 | 1 | 9 | 14 | 1 | 0 | 0 | 1,590 |
| `demo:quick-add` | 46 | 1 | 0 | 0 | **24** | **25** | 0 | 1 | 1 | 1,946 (bg) |
| `demo:spending` | 51 | 7 | 1 | 0 | 1 | 3 | 2 | 0 | 1 | 844 |
| `demo:goals` | 62 | 5 | 2 | 1 | 2 | 6 | 1 | 1 | 0 | 844 |
| `demo:settings` (at 250ms) | 43 | 0 | 0 | 0 | 4 | 2 | 0 | 3* | 0 | 844 |

*\*Settings radio inputs are `16×13px` inside `≥44px` `<label class="appearance-option">` hit targets. Secondary routes (`wallets`, `debts`, `regular`, `goals`) had `← Back to Plan` at `108×18px`. `insights` had `All-time spending →` at `133×39px`. `quick-add`/`buy-250` had `Done` at `43×44px`.*

**Horizontal overflow check:** **0 overflows** across all 82 captures (`320px`, `390px`, `768px`, `1440px`, Light & Dark, empty & demo).

---

## 3. Categorized Findings

Findings are separated strictly into:
1. **Observed Defects** (reproduced in code, DOM metrics, or screenshots)
2. **Usability Hypotheses** (plausible student friction requiring user testing to confirm)
3. **Subjective Design Recommendations** (craft and art-direction judgments)
4. **Existing Strengths** (working well — preserve!)

### 3.1 Observed Defects (Confirmed)

| ID | Severity | Area | Finding & Evidence | Handbook ID |
|---|---|---|---|---|
| **D-01** | **P0** | Navigation / Focus | Full-screen blue focus ring outlines `<main id="main-content">` after keyboard route navigation (`src/app/AppShell.tsx:141`, `src/styles/app.css:130-133`; visible in `docs/qa/m72/after/plan-default-390-light-view.png`, `insights`, `grow`, `activity`, `progress`). | Q06, V02 |
| **D-02** | **P0** | Tablet Layout (768px) | Giant empty right-hand column on `Home` at `768px` width (`demo-home-768-dark.png`). `.home-layout` switches to 2 columns at `768px` (`tracker.css:268`), while `.goal` only moves into column 2 row 1 at `860px` (`student.css:27-29`), leaving Balance and Goal stacked on the left half with a blank column beside them. | Q02, V08 |
| **D-03** | **P0** | Before You Buy (390px) | Keypad stays open after typing a price (`250`), consuming ~55% of mobile height and cutting off the goal impact, daily savings pace, "Save it instead", and "Record purchase" CTA (`docs/qa/m72/after/buy-price-250-390-light-view.png`). Closing the pad reveals the clean verdict immediately (`demo-buy250-closedpad-390-light.png`). | Q04, E05, P01 |
| **D-04** | **P0** | Quick Add | Duplicate amount readout (`0.00` input box + `₹0` above keypad) and **24 bordered boxes / 25 buttons** inside a single mobile sheet (`quick-add-default-390-light-view.png`, `MoneyKeys.tsx:40`). `Name (optional)` separates categories from keypad; `Wallet` and `Date` permanently occupy a full row. | X01, V08, E04 |
| **D-05** | **P0** | Balance Card Math Clarity | When borrowing/lending exists (seen in M7.2 profile `home-default-390-light-view.png`: `Received ₹1,500 − Spent ₹675 = ₹825`, yet `Total money` shows `₹885`), the card offers **no inline indicator** of principal movements (`debtIn`/`debtOut`). | E05, X06 |
| **D-06** | **P0** | Accessibility (`Paths.tsx`) | `aria-label={label}` on `<a className="path">` (`src/app/Paths.tsx:4`) **suppresses the `{hint}` text** (e.g., `₹20.71/day`, `₹885`, `₹60 / ₹30`, `Habit Points`) from screen readers on Plan, Review, and Grow directory links. | Q01, V10 |
| **D-07** | **P0** | Touch Targets | `← Back to Plan` (`AppShell.tsx:273`, `Hub.tsx:50`, `Forecast.tsx:78`, `Planning.tsx:57`) measures `108×18px`; `All-time spending →` on Review measures `133×39px`; keypad `Done` measures `43×44px`. All below project's `44×44px` target. | Q03 |
| **D-08** | **P0** | Empty Home | Stacked competing onboarding blocks: `Welcome` banner (`Start tracking` + `Skip`) sits directly above a full `₹0` Balance card (`Total ₹0`, `Received ₹0`, `Spent ₹0`, `Add money`, `Record expense`), `Before you buy`, and `No savings goal` (`empty-home-320-dark.png`, `empty-home-390-light-view.png`). **Four `₹0` figures and four lime blocks** at 320px dark. | E01, E02, X01 |
| **D-09** | **P1** | Dark Mode Surface Separation | `--mw-hero` (`#202822`) equals `--mw-surface` (`#202822`) (**1.00:1 contrast**), stripping the Balance card of elevation/distinction in Dark mode (`home-default-1440-dark-view.png`, `demo-home-768-dark.png`). | V04, V11 |
| **D-10** | **P1** | Color Token Discipline | Lime (`#D5ED85`) is used simultaneously for brand logo, active nav tab, `Quick Add` (dark mode), `Before you buy` full-width bar, `Demo` bar, goal emblem fill, hero balance value, and `My money breakdown` link — up to **4 competing lime slabs** per viewport (`demo-home-320-light.png`, `home-default-1440-dark-view.png`). | V02, V03, X01 |
| **D-11** | **P1** | Hardcoded Colors | **17 hardcoded hex literals** in `Feedback.tsx`, `student.css`, and `tracker.css` bypass semantic tokens; `.total-money` border `#57635b` on `#202822` is only `2.41:1`. | D01, V04 |
| **D-12** | **P1** | Lazy Chunk Pop-in (`Settings`) | `Suspense fallback={null}` on `Categories` and `Transfer` (`AppShell.tsx:278-281`) caused both sections to be absent at 250ms in `demo-settings-390-light.png`, producing sudden vertical shift when chunks resolve. Same pattern on `Hub`, `Budgets`, `Wishlist`, `Habits`, `WhatIf`. | I09, I10, Q08 |
| **D-13** | **P1** | Native `<progress>` Styling | `FinanceTools.tsx:74` uses unstyled `<progress>`, rendering jarring bright `#008000` neon green on gray rectangle in Chromium (`demo-goals-390-light.png`). | D02, V01 |
| **D-14** | **P1** | Terminology & Localization | `overview.ts:34` says `"reserved"` while M7.2 shifted to `"saved"`/`"protected"`. `Dashboard.tsx:24` uses `displayDate(end).slice(0,-5)` (fragile string slicing). `Activity.tsx` repeats `Expense · No wallet` on every legacy row (`activity-default-390-light-view.png`). `BeforeYouBuy.tsx:152` puts a trailing period on `Before you buy.` (`← Back to Plan` even when entered from Home). | P05, P10 |
| **D-15** | **P2** | CSS Focus vs Radius Mismatch | Native blue `#315DA8` focus ring creates a sharp double-border around rounded Quick Add/Before You Buy inputs (`quick-add-default-390-light-view.png`, `buy-price-250-390-light-view.png`). | V06, Q06 |
| **D-16** | **P2** | Alignment Inconsistency | Centered `← Review` on `My progress` (`Hub.tsx:86` inside grid) vs left-aligned `← Back to Plan` on sibling pages (`progress-default-390-light-view.png`). | V08, D04 |

### 3.2 Usability Hypotheses (Require Student Testing)

| ID | Hypothesis | Screen | How to verify |
|---|---|---|---|
| **H-01** | Students do not immediately understand the difference between `Available to spend` (₹350), `Total money` (₹900), and `Saved for goals` (₹400) when 5 numbers sit together in one Balance card. | Home | Unassisted comprehension task with 3–5 students using demo workspace. |
| **H-02** | On `Plan`, 12 rows split across `Plan my spending`, `My money`, and `Explore`—with `My goals`, `Can I reach my goal?`, and `What if I save more?` as 3 separate pages—causes hunting and decision fatigue. | Plan | Card-sort / find-feature task ("Where would you check if you can buy headphones next month?"). |
| **H-03** | On `Home`, the `Headphones` card shows two progress indicators (circular ring + linear bar) and 4 numbers (`₹1,600 to go`, `₹400`, `₹2,000`, `20%`), which may slow scanning compared to one ring/bar + goal gap. | Home / Plan | First-glance recall test. |
| **H-04** | On `Review`, `Previous 7 days` / `Last 7 days` shows `No previous spending` and repeats ₹675/categories across bar chart, text line, and link (`All-time spending`), feeling like a financial report rather than a story. | Review | Ask student "What is one thing you noticed about your spending this week?" |
| **H-05** | On `Grow`, students may not realize the dashed line vs solid line shows compounding *gain* over time because there are no axis labels, shaded gap area, or endpoint markers. | Grow | Ask student what the gap between the two lines means. |
| **H-06** | On `My progress`, seeing `10 HP` while `First record` says `Not earned yet` (earned via quiz/reflection first) may briefly confuse students unless points source is clearer. | Progress | Walkthrough test on profile with learning HP only. |
| **H-07** | Students entering `Before you buy` from `Home` may be disoriented by the `← Back to Plan` link. | Before You Buy | Cross-route navigation test from Home. |

### 3.3 Subjective Design Recommendations

- **Surface feel:** Current `#F5F5F0` / `#ECEFE7` / `#DDE0D7` carries a slight olive/khaki tint that feels muted and utilitarian rather than crisp and inviting. A cleaner neutral canvas (`#F7F8F5`) paired with crisp white surfaces (`#FFFFFF`) and restrained Midnight & Lime accents feels fresher and more student-friendly.
- **Card borders & repetition:** `Quick Add` (24 bordered boxes), `Plan` (4 stacked bordered cards), `My goals` (nested tinted box inside bordered card), and `Progress` (dashed wireframe-like achievement boxes) overuse outlines. Grouping with subtle tonal fills and generous spacing (`V07`, `V11`, `X01`) creates calmer visual rhythm.
- **Brand personality:** Adding **one distinctive focal visual** on Home (e.g., cleaner hero card + sharper goal emblem + contextual Before You Buy signature pill) and **one rich interactive chart language** on Review/Grow gives MoneyWise unmistakable character without cartoonish mascots or SaaS gradients.
- **Emotion & tone:** Earned/unearned badges on `My progress` look like empty drop zones with `border: 1px dashed`. Soft tonal silhouettes with crisp progress checkmarks feel like a curated collection students *want* to unlock.
- **Settings `<fieldset>` legend:** `Appearance` breaking the top border feels dated; a flat section heading + animated 3-option segmented control (`System | Light | Dark`) matches the rest of the app cleanly.
- **Demo bar prominence:** Full-width bright lime `Demo` bar pushes `Home` heading down and competes with the hero and nav. A subtle top-edge pill or tinted neutral bar preserves persistent visibility (`UX-12`) without stealing the primary accent.

### 3.4 Existing Features That Already Work Well (Preserve!)

- **Zero horizontal overflow** across 320px, 390px, 768px, and 1440px in both Light and Dark modes (82/82 captures clean).
- **Single integer-paise financial engine** with independent fixture tests, explicit savings reservation protection, confirmation flows, and zero simulated writes.
- **Mobile `Before you buy` outcome layout (when keypad is collapsed)** (`demo-buy250-closedpad-390-light.png`) is genuinely strong: single verdict headline, icon badge, goal bar, days left, daily pace, "Save it instead" card, and Record purchase button.
- **Post-persistence feedback architecture:** Zustand state commits only after `localStorage` succeeds; celebrations (`Celebration.tsx`) and feedback SVG (`Feedback.tsx`) fire strictly after confirmed writes and respect `prefers-reduced-motion`.
- **Route code-splitting:** GSAP (`70.79 kB`) and secondary views are already lazy-loaded.
- **No-flash theme boot script** in `index.html` resolves persisted theme before first paint.
- **Keyboard Escape isolation** inside nested `Choice` sheets (M7.2 fix) preserves transaction drafts cleanly.
- **Demo isolation, backup/restore preview, CSV formula escaping, and offline SW support** are cleanly architected.

---

## 4. Screen-by-Screen First-Impression Summary (Student Perspective)

| Screen | Student's likely first thought | Top friction to fix |
|---|---|---|
| **Home (Empty)** | *"Why are there two 'Start' sections and four ₹0s?"* | Merge Welcome + Balance into one calm, friendly first-money moment. |
| **Home (Populated)** | *"Cool black card — wait, why are there 5 rupee numbers and 4 lime boxes? Where do I tap to save?"* | One dominant metric, clarify debt/total mismatch, remove duplicate goal bar, pull primary action higher, calm lime usage, fix 768px empty column. |
| **Quick Add** | *"Whoa, lots of boxes. Why does it say ₹0 twice?"* | Amount-first header (no duplicate readout), borderless tonal keypad, smart order (`Type → Amount → Categories → Keypad → Save`), move `Name/Wallet/Date` to compact optional pills. |
| **Before You Buy** | *"The keypad covers the answer!"* | Collapse keypad automatically on tap outside / "Check impact" or compact layout so live outcome, goal bar & alternative stay visible while typing; fix `← Back` context & trailing period. |
| **History** | *"Everything says 'Expense · No wallet' over and over."* | Hide redundant `Expense` label (sign + icon suffice) and hide `No wallet` default; unify debt/transfer rows with icons; keep compact filter bar. |
| **Plan** | *"This looks like a settings menu with 12 links."* | Group into 3–4 clear student intentions (My goal, My spending, Try & learn, Money records); hide empty `₹0 / ₹0` hints; merge redundant links. |
| **Review** | *"Looks like a school spreadsheet report."* | Lead with one personal takeaway headline + clean comparison chart; avoid repeating same figure 3×; soften `Needs/Wants/Not labelled` breakdown into a visual bar. |
| **Grow** | *"What does the dashed line mean? Is that money I earn?"* | Add axis labels, shaded gain/loss zone between lines, hover/tap dot marker, and interactive comparison cards for the 7 learning topics. |
| **My progress** | *"Why are my badges dashed boxes? How do I have 10 HP with no First record?"* | Replace dashed wireframe boxes with crisp tonal badge tiles; explain earned HP source cleanly; left-align back link. |
| **Settings** | *"Why did things pop in late? That radio box looks old."* | Instant skeleton/placeholder for lazy sections; modern segmented `System | Light | Dark` control; clean flat grouping. |

---

## 5. Readiness Note & Pre-Implementation Gate

Per M8.2 §11, **no application code has been modified**. Review this baseline alongside:
- [M82_PATTERN_OPPORTUNITY_MATRIX.md](M82_PATTERN_OPPORTUNITY_MATRIX.md)
- [M82_DESIGN_DIRECTION.md](M82_DESIGN_DIRECTION.md)
- [M82_IMPLEMENTATION_PLAN.md](M82_IMPLEMENTATION_PLAN.md)
