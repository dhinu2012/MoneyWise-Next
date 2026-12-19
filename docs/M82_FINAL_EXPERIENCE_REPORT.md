# MoneyWise — M8.2 Final Experience Report (Phases 1–8)

**Date:** 19 December 2026  
**Branch:** `experimental` (checkpoint `b01d739` preserved; final commit recorded below in Git history)  
**Scope:** Complete M8.2 Design Intelligence Refinement across Phases 1–8 (Foundations, Home, Quick Add, Before You Buy, Plan & Spending Plan, Review, Grow & Forecast, History, My goals, My progress, Settings).  
**Repository protection:** Worked exclusively inside `the isolated experimental workspace`. `main`, `origin/main`, `reference/`, and the Vercel preview deployment were **not** modified. No push, merge, publish, or deploy performed.

---

## 1. Executive Summary

MoneyWise was refined from a technically complete but visually noisy, box-heavy tracker into a calm, student-first financial companion while keeping **all 58 active capabilities**, **mandatory requirements F1–F6**, **integer-paise financial logic**, **explicit savings reservations**, **offline PWA support**, and **demo isolation** 100% intact.

### Headline Improvements (Measured)
- **Hardcoded hex colors outside `src/styles/tokens.css`:** **`17 → 0`** (WCAG AA verified text & fill pairs across Light & Dark).
- **Quick Add bordered boxes (`390px`):** **`24 → 5` (−79%)**; duplicate `₹0` readout removed.
- **Before You Buy bordered boxes (`390px`):** **`18 → 7` (−61%)**; collapsible keypad + `₹50–₹500` quick presets + `Available ₹350 → ₹100` pill.
- **Empty Home (`320px`):** Words **`64 → 52` (−19%)**, `₹` figures **`4 → 1` (−75%)**, single calm Midnight hero + 1 Lime CTA; `Skip` target fixed to `≥44×44px`.
- **Tablet `768px` Home:** Eliminated blank right-hand column; Balance hero and Savings goal sit balanced side-by-side.
- **Debt-bearing Home balance (`fictional-m71.json`):** Inline **`incl. +₹60 loans`** note clearly explains `Received − Spent` vs `Total money ₹885` ([after-debt-home-390-light.png](qa/m82/after-debt-home-390-light.png)).
- **Keyboard route focus:** Full-viewport blue `<main>` outline replaced with a crisp `3px` inset top edge accent.
- **Horizontal overflow:** **`0`** across all final captures (`320`, `390`, `768`, `1440px`, Light & Dark, empty, demo, debt-bearing).
- **Runtime dependencies added:** **`0`**. (Pure CSS GPU-accelerated sliding indicator pills avoided pulling Motion's `domMax`.)

---

## 2. Screen-by-Screen Final State

| Screen | Key M8.2 transformation | Visual evidence |
|---|---|---|
| **Home (Empty)** | Unified single Midnight hero (`Where does your pocket money go?`, `₹0`, `Start tracking`, `Record expense`, `Skip ≥44px`). | [gallery](qa/m82/index.html#empty-home) |
| **Home (Populated & Debt)** | One dominant Lime figure (`Available to spend`), inline `incl. +/−₹X loans` note when debts exist, calm neutral `Demo` pill, `GoalEmblem` ring with `role="progressbar"` (no duplicate bar), balanced `768px` 2-col grid. | [gallery](qa/m82/index.html#home-390) · [debt](qa/m82/after-debt-home-390-light.png) |
| **Quick Add** | Borderless amount-first hero, single `₹0`, `Spent \| Received` sliding pill (`M03`), tonal borderless category chips (`≥44px`) & keypad keys, `Name`/`Wallet`/`Date` neatly grouped below the keypad thumb zone, `htmlFor` exact label association, Save pinned above keypad/IME. | [gallery](qa/m82/index.html#quick-add) |
| **Before You Buy** | Collapsible keypad (`Done`, `Enter`, preset chip, tap outcome), quick presets (`₹50`, `₹100`, `₹250`, `₹500`), compact `Available ₹350 → ₹100` pill, dropped stiff heading period, preserved all warnings & zero-mutation rule. | [gallery](qa/m82/index.html#before-you-buy) |
| **Plan & Spending plan** | Student-intent groups (`Active goal`, `Before you buy`, 2-col `Grow` & `Things I want` cards, `Your spending`, quiet `Money records` hiding empty `₹0 / ₹0` & `0` hints); `Spending plan` upgraded from 3 separate bars to **1 proportional stacked split bar** + crisp dot legend. | [gallery](qa/m82/index.html#plan) · [spending](qa/m82/after-spending-390-light.png) |
| **Review & Limits** | Personal spending story headline (`₹600 spent` + top category sentence), soft comparison card, stacked `Needs / Wants / Not labelled` bar with semantic `<dl className="facts">`, highlighted `Suggested next step` card; raw `<meter>` replaced with semantic colored `.track` bar on Monthly spending limits. | [gallery](qa/m82/index.html#review) · [dark](qa/m82/after-insights-1440-dark.png) |
| **Grow & Forecast** | Solid compounding curve with **clearProps**, **shaded translucent gain/loss gap polygon** (green gain vs red loss), faint axis ticks + `Start` / `End · X`, endpoint & interactive cursor dots, custom styled range slider, `Monthly \| Once` & `7/30/90 days` sliding pills, semantic Loss/Flat/Gain scenario buttons, 2-col topic tile cards with `aria-describedby`. | [gallery](qa/m82/index.html#grow) · [forecast](qa/m82/after-forecast-390-light.png) |
| **History** | Omitted repetitive `"Expense · No wallet"` defaults from ordinary rows (kept `No wallet` inside `Wallets` reconciliation); added circular icon badges & chevrons to debt/transfer movements so they match the timeline. | [gallery](qa/m82/index.html#history) |
| **My goals** | Replaced raw neon-green browser `<progress>` bar with `GoalEmblem` ring + rounded themed `.track` progress bar (`role="progressbar"`). | [gallery](qa/m82/index.html#goals) |
| **My progress** | Replaced dashed wireframe achievement boxes with soft tonal collectible tiles (earned accent ring vs locked muted tile), left-aligned `← Review`, clarified HP source directly inside the Level card. | [gallery](qa/m82/index.html#progress) |
| **Settings** | Modern `System \| Light \| Dark` segmented radio control, Sun ↔ Moon morph toggle (`M11`), layout-stable `RoutePlaceholder` skeletons for lazy chunks. | [gallery](qa/m82/index.html#settings) |

---

## 3. Performance & Bundle Summary

| Metric | M8.1 baseline (`23c7c70`) | M8.2 Phases 1–4 (`b01d739`) | M8.2 Final (Phases 1–8) | Delta vs baseline |
|---|---:|---:|---:|---:|
| Initial JS | `485.82 kB` (`157.09 kB` gz) | `488.90 kB` (`157.84 kB` gz) | **`489.12 kB` (`157.96 kB` gz)** | **`+0.87 kB` gz (+0.55%)** |
| Initial CSS | `49.55 kB` (`11.52 kB` gz) | `57.38 kB` (`13.04 kB` gz) | **`64.65 kB` (`14.21 kB` gz)** | **`+2.69 kB` gz** |
| Lazy GSAP chunk | `70.79 kB` (`27.81 kB` gz) | `70.79 kB` (`27.81 kB` gz) | **`70.79 kB` (`27.81 kB` gz)** | `0` |
| Production build | `333 ms` | `264 ms` | **`214 ms`** | Faster |
| New npm deps | — | `0` | **`0`** | None |

---

## 4. Honest 100-Point Handbook Audit (`DESIGN_HANDBOOK.md` §11.3)

Only assessed evidence is scored; unrun physical/human checks are disclosed explicitly rather than invented.

| Domain | Weight | Status | Notes & Evidence |
|---|---:|---|---|
| Core-flow clarity & task efficiency | 15 | Assessed (automated only) | Clear single hero, presets, intent Plan, collapsible keypad; **human student timing NOT RUN** |
| Accessibility, keyboard & touch | 15 | Assessed (automated only) | Fixed `Paths`/`TopicTile` `aria-describedby`, `htmlFor`, `<main>` focus, `≥44px` targets, WCAG AA token math; **live VoiceOver/TalkBack NOT RUN** |
| Responsive / adaptive behavior | 10 | **PASS (emulated)** | 0 overflows across `320/390/768/1440px`, fixed `768px` tablet grid, 2× CSS zoom passed in Chromium & WebKit; **physical notch/IME NOT RUN** |
| Error / recovery / state resilience | 10 | **PASS** | Post-persistence commits, quota/stale/unsupported guards, undo, Escape draft preservation, offline SW all passed |
| Performance & perceived speed | 10 | **PASS (lab)** | `+0.87 kB` gz JS, `214 ms` build, WebKit post-save `maxGap: 26ms`, 0 idle loops; **field p75 / low-power phone NOT RUN** |
| Visual hierarchy & composition | 10 | **PASS (review)** | Lime Budget Rule, lifted dark hero, 79% fewer Quick Add boxes, 61% fewer Buy boxes |
| Typography & spacing | 8 | **PASS (review)** | Fluid `clamp()` hero/title, tabular figures, concentric radii (`20/12/999`), clean spacing rhythm |
| Component / state consistency | 7 | **PASS** | 0 hardcoded hexes, 0 raw `<progress>`/`<meter>`, unified `Segmented` + `.track` + `back-link` |
| Motion purpose & quality | 5 | **PASS (emulated)** | Tokenized durations, GPU CSS sliding pills, solid Grow curve fix, `prefers-reduced-motion` verified in Chromium & WebKit |
| Navigation / context preservation | 4 | **PASS** | Drafts preserved across routes/Back, 4 stable primary destinations, scroll restore |
| Originality / brand fit | 3 | **PASS (subjective)** | Distinct calm Midnight & Lime student identity without SaaS gradients or bank-card mimicry |
| Maintainability / dependency discipline | 3 | **PASS** | 0 new deps, clean `tokens.css` & `m82-pages.css` separation, `reference/` untouched |

*Per `DESIGN_HANDBOOK.md` §11.3, no single fabricated total `/100` score is published while physical-device, live screen-reader, and unassisted student tests remain `NOT RUN`.*

---

## 5. Remaining Limitations & Manual Acceptance Checklist

### Not Run in This Automated Environment
- [ ] Real iPhone (iOS Safari) & Android phone (Chrome) touch ergonomics, soft keyboard avoidance, safe-area insets, and standalone PWA installation.
- [ ] Live VoiceOver / TalkBack screen-reader walkthrough of Home, Quick Add, Before You Buy, Plan, Review, Grow, and History.
- [ ] Unassisted student usability test (comprehension of `Available` vs `Total` vs `Saved`, `<5s` typical Quick Add speed, understanding `Grow` compounding & risk).
- [ ] Low-power mobile hardware animation & thermal check.

### Optional Future Polish (Out of Current Scope)
- Split `index-*.js` slightly further by moving `zod` / validation schemas out of initial boot if future bundle budgets tighten.
- Consider an optional interactive **inline `Buy` origin label** (`← Home` vs `← Plan`) if student testing shows disorientation when jumping from Home (`m31.spec.ts:118` currently expects `Back to Plan`).
