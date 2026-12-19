# MoneyWise — M8.2 Design Direction, Color System & Wireframes

**Date:** 19 December 2026  
**Identity:** **Midnight & Lime — Calm Student Companion** (preserving *Quiet Intelligence*, four primary destinations, global Quick Add, Light/Dark/System).  
**Core rule:** *Visual understanding first. Fewer borders, fewer competing numbers, calmer accent discipline, natural student language — zero fake bank cards, zero SaaS gradients, zero tutorial walls.*

> **Important repo protection rule:** `AGENTS.md` designates `reference/` as read-only design reference. Implement new tokens in `src/styles/tokens.css` (imported by `src/styles/app.css`) instead of overwriting `reference/design-tokens.css`.

---

## 1. Visual Attributes (Three Words)

1. **Calm** — Neutral airy canvas, minimal outlines, tonal grouping instead of nested bordered cards.
2. **Clear** — One dominant number per card, one obvious primary action per screen, plain everyday wording.
3. **Encouraging** — Warm micro-feedback, collectible-feeling goal emblems and badges, nonjudgmental money guidance.

---

## 2. Accent & Surface Diagnosis (Before vs After)

| Problem in current M7.2/M8.1 | Root cause | M8.2 refinement |
|---|---|---|
| Excessive green/olive cast | Canvas `#F5F5F0`, subtle `#ECEFE7`, borders `#DDE0D7`, dark surfaces `#202822/#29322B/#2B352D` all skew green | Neutralize canvas & borders (`#F7F8F5`, `#F0F1EE`, `#E2E5E0`; dark `#111512`, `#1B201C`, `#242B26`) so Midnight & Lime feels crisp, not muddy |
| Dark hero blends into cards | `--mw-hero` (`#202822`) === `--mw-surface` (`#202822`) (**1.00:1**) | Lift dark hero slightly with crisp green-midnight tone + subtle rim (`#1D251F` with `#3A493E` border vs `#1B201C` cards on `#111512` canvas), **plus** distinct tonal top band |
| Lime overuse (up to 4 slabs/screen) | Used simultaneously on logo, active nav, Quick Add (dark), Demo bar, Before You Buy bar, goal circle, balance number, link text | **Lime Budget Rule — max 1 hero accent + 1 compact active cue per viewport:** keep Lime (`#D4F478`) for the hero Available number (on dark Midnight), subtle active nav indicator pill, and signature `Before you buy` CTA (or subtle icon chip on dark). Convert `Demo` banner to calm neutral pill with dark dot + clear text (`Demo · Fictional`). Convert desktop dark `Quick Add` button to elevated crisp surface or lime *only* when not stacked beside a giant lime bar. |
| Hardcoded hex drift | 17 literal hex values in `Feedback.tsx`, `student.css`, `tracker.css` | Replace 100% with semantic CSS variables |

---

## 3. Coordinated Light & Dark Token System (WCAG AA Verified)

Evaluated mathematically with WCAG 2.2 relative luminance formula. Note why raw candidate prompt colors needed paired **text** vs **bar/fill** tokens:
- Candidate Light `Warning #E4AC50` on `#FFFFFF` = **`2.04:1` [FAIL]** → use `#8A5409` for text (**`6.26:1`**) and `#B87B14` for icons/bars (**`3.57:1`**).
- Candidate Light `Income #32976B` on `#FFFFFF` = **`3.64:1` [UI only]** → use `#1F6E4C` for text (**`6.19:1`**) and `#32976B` for bars/icons (**`3.64:1`**).
- Candidate Light `Critical #D96363` on `#FFFFFF` = **`3.55:1` [UI only]** → use `#B42E2E` for text (**`6.23:1`**) and `#D96363` for bars/icons (**`3.55:1`**).
- Candidate Light `Secondary #7184BE` on `#FFFFFF` = **`3.65:1` [UI only]** → use `#3B5191` for text (**`7.58:1`**) and `#7184BE` for bars/charts (**`3.65:1`**).
- Candidate Dark `#32976B`, `#D96363`, `#7184BE` on `#1E2420` were `4.33–4.45:1` (just under AA text!) → brightened dark-mode text tokens below pass **≥7.0:1**.

### Complete Proposed Tokens

| Token | Light | Dark | Contrast Check (measured) | Usage |
|---|---|---|---|---|
| `--mw-canvas` | `#F7F8F5` | `#111512` | — | Page background |
| `--mw-surface` | `#FFFFFF` | `#1B201C` | — | Cards, panels, rails |
| `--mw-surface-raised` | `#FFFFFF` | `#242B26` | — | Sheets, dialogs, popovers |
| `--mw-surface-subtle` | `#F0F1EE` | `#232A25` | — | Tonal grouping, keypad bg, segmented track |
| `--mw-ink` | `#171A17` | `#F2F4F0` | **16.46:1** L canvas · **17.55:1** L surface · **16.65:1** D canvas · **14.94:1** D surface | Primary text |
| `--mw-muted` | `#59605A` | `#A6B0A7` | **6.07:1** L canvas · **6.47:1** L surface · **8.24:1** D canvas · **7.39:1** D surface · **6.48:1** D raised | Secondary metadata |
| `--mw-hero` | `#141915` | `#1D251F` | **17.80:1** L vs surface · Distinct rim `#3A493E` + subtle inner highlight in Dark | Balance hero, Level card |
| `--mw-on-hero` | `#F7F8F5` | `#F7F8F5` | **16.9:1+** | Hero text |
| `--mw-hero-muted` | `#B8C3BA` | `#B8C3BA` | **9.1:1+** on hero | Hero secondary labels |
| `--mw-hero-divider` | `#344038` | `#3A493E` | Subtle internal rule (decorative) | Replaces hardcoded `#57635b` |
| `--mw-accent` | `#D4F478` | `#D4F478` | **14.22:1** w/ `#171A17` · **14.42:1** on `#141915` · **12.73:1** on `#1D251F` | Signature Lime (**never text on white!**) |
| `--mw-on-accent` | `#171A17` | `#111512` | **14.22:1** L · **14.92:1** D | Text/icon on Lime |
| `--mw-primary` | `#171A17` | `#D4F478` | **17.55:1** L · **14.92:1** D | Primary button fill |
| `--mw-on-primary` | `#FFFFFF` | `#111512` | **17.55:1** L · **14.92:1** D | Primary button text |
| `--mw-border` | `#E2E5E0` | `#2F3831` | Decorative hairline only | Card edge / row divider |
| `--mw-control` | `#767E76` | `#768277` | **4.19:1** L surface · **3.93:1** L canvas · **4.12:1** D surface | Input/control required boundary |
| `--mw-focus` | `#2B4C8C` | `#D4F478` | **7.83:1** L canvas · **14.92:1** D canvas (use 2px outline + 2px offset so dark lime CTA stands clear!) | Keyboard `:focus-visible` |
| `--mw-success` | `#1F6E4C` | `#6FD1A3` | **6.19:1** L surface · **5.51:1** L tint · **8.92:1** D surface · **8.07:1** D tint | Income, safe, earned text |
| `--mw-success-fill` | `#32976B` | `#4EB888` | **3.64:1** L UI/bar | Bars, icons, non-text accents |
| `--mw-success-bg` | `#EAF4EF` | `#162B22` | — | Income/safe pill surface |
| `--mw-warning` | `#8A5409` | `#F0C46B` | **6.26:1** L surface · **5.69:1** L tint · **10.09:1** D surface · **8.90:1** D tint | Caution/shortfall text |
| `--mw-warning-fill` | `#B87B14` | `#E4AC50` | **3.57:1** L UI/bar | Bars, warning icon border |
| `--mw-warning-bg` | `#FDF3DF` | `#332713` | — | Caution surface |
| `--mw-danger` | `#B42E2E` | `#F49797` | **6.23:1** L surface · **5.44:1** L tint · **7.65:1** D surface · **7.08:1** D tint | Errors, shortfall, loss text |
| `--mw-danger-fill` | `#D96363` | `#E57A7A` | **3.55:1** L UI/bar | Bars, critical icons |
| `--mw-danger-bg` | `#FCECEC` | `#3A1D1D` | — | Error/destructive hover surface |
| `--mw-info` | `#3B5191` | `#A4B6EC` | **7.58:1** L surface · **6.70:1** L tint · **8.25:1** D surface · **7.59:1** D tint | Secondary/educational text |
| `--mw-info-fill` | `#7184BE` | `#8CA0D8` | **3.65:1** L UI/bar | Chart series & education accent |
| `--mw-info-bg` | `#EDF1FA` | `#1E253A` | — | Info callout surface |

**Non-color cue rule:** Every financial status pairs semantic color with **both** an icon (e.g., `CircleAlert`, `Check`, `ArrowDownLeft`, `ArrowUpRight`) **and** explicit signed wording (`+₹1,500`, `−₹30`, `₹105 short`, `Approaching limit`).

---

## 4. Typography, Spacing & Radius Refinement

- **Font:** Keep bundled system sans stack (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`) — zero remote font requests, crisp `₹` glyph, tabular figures (`font-variant-numeric: tabular-nums`).
- **Fluid display bounds (`V09`):**
  - Hero available balance: `clamp(2.35rem, 5.5vw, 3.25rem)` / weight `700` / line-height `1.05` / tracking `-0.045em`
  - Page title: `clamp(1.45rem, 2.5vw, 1.85rem)` / weight `700` / line-height `1.18`
  - Body/inputs: `1rem` (`16px`) fixed (prevents iOS zoom!)
  - Metadata minimum: `0.8125rem` (`13px`) — eliminate stray `0.6875rem` / `0.75rem` micro-labels except explicit accessible compact tags.
- **Concentric radius scale (`V06`):**
  - Primary card / dialog: `20px` (`1.25rem`)
  - Inner surface / subtle tile (`padding: 16px` → inner `~10–12px`): `12px` (`0.75rem`)
  - Controls / inputs / keypad keys: `12px` (`0.75rem`)
  - Chips / nav pills / progress tracks: `999px` (pill)
- **Spacing rhythm (`V07`):**
  - Within a group: `6–10px`
  - Between groups inside a card: `16–20px`
  - Between major sections: `24–32px`
- **Elevation (`V11`):** Flat hairline border on light cards (no drop shadow); subtle borderless tonal wells (`--mw-surface-subtle`) *inside* cards instead of double bordered boxes; overlay shadow only on dialogs, sheets, and toast.

---

## 5. Terminology Replacements (Plain Student Language)

| Current wording | Proposed M8.2 wording | Reason |
|---|---|---|
| `Goal reached. Your savings are still reserved.` | `Goal reached! Your money is still saved.` | Matches M7.2 shift from "reserved" to "saved" |
| `Expense · No wallet` (on every legacy History row) | *(omit `Expense` when icon + `−₹` sign already show it; omit `No wallet` default — only show `Cash` / `Digital` badge when assigned!)* | Cuts repetitive noise on every History row |
| `Before you buy.` | `Before you buy` | Drops stiff period |
| `← Back to Plan` (always shown on Buy) | `← Back` (or dynamically `← Home` / `← Plan`) | Matches where student came from |
| `Money details` (on Buy) | `See full breakdown` | Clearer student verb |
| `Explore` → `Try an example` (Grow hint) | `Try compounding & lessons` (or `Learn`) | Sets honest expectation |
| `I owe / Owed to me` · `₹0 / ₹0` | Hide `₹0 / ₹0` when both are zero; show `Borrowed & lent` | Eliminates empty zero clutter |
| `Regular payments & income` · `0` | Hide `0` when empty; label `Regular payments` | Shorter, cleaner scan |
| `Update upcoming costs` | `Edit plan` | Simpler 2-word verb |
| `Not labelled` (Needs/Wants) | `Unlabelled` | Tighter pill/row label |

---

## 6. Screen-by-Screen Wireframes (ASCII Concepts)

### 6.1 Home — Populated (390px Mobile)

```text
+-----------------------------------+
| [MW] moneywise.          (🌙) (⚙) |
+-----------------------------------+
| Home          [Demo · Exit]       |  <- calm neutral pill, not giant lime bar
|                                   |
| +-------------------------------+ |
| | Available to spend       [💼] | |  <- Midnight hero (#141915 / #1D251F)
| | ₹350                          | |  <- ONLY giant Lime figure
| | ~₹50/day · until 25 Dec  ->   | |
| | ----------------------------- | |
| | Total ₹900    +₹1,500  −₹600  | |  <- quiet single line; shows "incl. loans"
| | My money breakdown       ->   | |     note ONLY when debtIn/debtOut > 0
| +-------------------------------+ |
|                                   |
| [ ✦ Before you buy          -> ]  |  <- Signature Lime pill (ONLY big lime CTA)
|                                   |
| +-------------------------------+ |
| | (o Headphones) Headphones     | |  <- Single ring progress (NO dup linear bar!)
| | 20%   ₹1,600 to go · 8 Jan    | |
| | [ Add savings ]  Manage ->    | |  <- Visible ABOVE THE FOLD on 390px!
| +-------------------------------+ |
|                                   |
| ! Food · ₹35 left      Review ->  |  <- Optional 1-line dynamic alert
|                                   |
| Spending          [All-time ->]   |  <- Open section (no outer card box!)
| (donut)  Food      51%   ₹345     |
|          Travel    22%   ₹150     |
|          Fun       18%   ₹120     |
|                                   |
| Recent              [View all ->] |
| (c) Food · Today           −₹30   |
| (b) Travel · Yesterday    −₹150   |
+-----------------------------------+
| [Home] [Hist] [+ Add] [Plan] [Rev]|
+-----------------------------------+
```

**Home — Empty State (390px Mobile):**
```text
+-----------------------------------+
| +-------------------------------+ |
| | Your money starts here        | |  <- ONE unified Midnight hero card
| | ₹0                            | |     (no stacked Welcome + 4x ₹0!)
| | Track pocket money in seconds.| |
| | [ Add pocket money ]  (Lime)  | |  <- One dominant CTA
| | Try fictional demo            | |  <- Quiet text link
| +-------------------------------+ |
| +-------------------------------+ |
| | (o) Set your first goal       | |  <- Calm tonal row, not tall empty box
| | Save for something you want   | |
| +-------------------------------+ |
| [ ✦ Before you buy          -> ]  |  <- Subtle outline/tonal card when ₹0
+-----------------------------------+
```

**Home — 768px Tablet Fix:**
- Single clean balanced 2-column grid starting at `768px`: Left = Hero Balance, Right = Savings Goal (equal top alignment, **zero blank column!**), Row 2 full-width = `Before you buy` pill, Row 3 = Spending (left) + Recent (right).

### 6.2 Quick Add — Amount-First Sheet (390px Mobile)

```text
+-----------------------------------+
| Quick Add                     (×) |
| [  (Spent)  |  Received  ]        |  <- M03 animated pill inside tonal track
|                                   |
|            ₹ 120                  |  <- Single huge borderless amount display
|                                   |     (NO duplicate ₹0 line above keypad!)
| (☕Food) (🚌Travel) (📚School)    |  <- Clean tonal chips (no heavy 1px border!)
| (🎮Fun)  (🛍Shop)   (🏷Other)     |     Selected = Lime fill + Midnight ink
|                                   |
| [Today 📅] [Wallet] [+ Note] [↻]  |  <- Compact optional pill row!
|                                   |     Name/Note/Label expand inline on tap
|   1        2        3             |  <- Borderless tonal keys, crisp press depth
|   4        5        6             |     [Use keyboard] / [Done >=44px] tiny row
|   7        8        9             |
|   .        0       [⌫]            |
|                                   |
| [       Save ₹120  (✓)         ]  |  <- Always pinned & visible above keypad/IME!
+-----------------------------------+
```
*(Drops visible bordered boxes from **24 → ≤3** while keeping 100% of fields — Name, Note, Need/Want, Wallet, Date, Repeat, Keyboard switch — 1 tap away!)*

### 6.3 Before You Buy — Cause & Effect (390px Mobile)

```text
+-----------------------------------+
| ← Back                            |  <- Context-aware (Home or Plan)
| Before you buy                    |  <- No stiff period
| [ ₹  250        ]  [Change price] |  <- Compact price pill after typing / keypad closed
|    +₹50  +₹100  +₹500  (presets)  |  <- Optional 1-tap quick compare
|                                   |
| +-------------------------------+ |
| | (!) Plans would change        | |  <- Calm semantic tint + icon (non-color cue!)
| | ₹105 short for upcoming costs | |  <- One clear verdict headline
| | Left to spend: ₹350 -> ₹0     | |  <- Visual before/after mini pill
| +-------------------------------+ |
|                                   |
| Goal: Headphones            20%   |
| [====....................]        |  <- Live animated bar (shows drop if savings used!)
| ₹400 saved · 20 days · ₹80/day    |
|                                   |
| [🌱 Save it instead             ] |  <- Subtle green tonal well
| +₹145 -> 27.3% · ₹72.75/day       |
| See how ₹145 could grow ->        |
|                                   |
| [ Record purchase ] [Full detail] |
| Save for later (wishlist)         |
+-----------------------------------+
```
*(When keypad opens to type, tapping Done or outside or pressing Enter smoothly reveals the entire impact card with zero scrolling needed!)*

### 6.4 Plan — Student Intent Groups (No Settings-Menu Feel)

```text
Plan
+-----------------------------------+
| 🎯 Saving for: Headphones         |  <- Featured active goal card
| (ring) 20% · ₹1,600 to go · 8 Jan |     (one clean bar/ring!)
| [ Add savings ]   [ Use savings ] |
| My goals (1)                  ->  |
+-----------------------------------+
| [ ✦ Before you buy            -> ]|  <- Signature tool right below goal
+-----------------------------------+
| Your spending                     |  <- Open calm list (3 core rows)
| • Spending plan       ₹50/day  -> |
| • Monthly limits               -> |
| • Money ahead (forecast)       -> |
+-----------------------------------+
| Explore & learn                   |  <- 2 crisp visual cards side-by-side!
| [🌱 Grow & practice] [♡ Wishlist] |
|   Compounding, risk   Saved ideas |
+-----------------------------------+
| Money records                     |  <- Collapsible / quiet secondary group
| • Wallets              ₹900    -> |
| • Borrowed & lent              -> |  <- No noisy "₹0 / ₹0" when empty
| • Regular payments             -> |
+-----------------------------------+
```
*(`Can I reach my goal?` & `What if I save more?` remain direct hash routes `#/feasibility` and `#/what-if`, linked cleanly from inside Goal / Spending Plan / Before You Buy so **zero capabilities are removed**, while Plan drops from **12 flat rows → 6 scannable items + 2 cards**!)*

### 6.5 Review — Personal Spending Story

```text
Review · 7–13 Dec
+-----------------------------------+
| You spent ₹675 this week          |  <- One story headline
| Food made up half (51% · ₹345)    |  <- Dynamic contextual sentence
| [ Last 7 days  |████|  ₹675 ]     |  <- Clean visual bars (hide empty 0 bar text)
| [ Prior 7 days |    |  ₹0   ]     |
|                                   |
| Food & snacks      ₹345 · 51%     |
| [██████████░░░░░░░░░]             |
| Travel             ₹150 · 22%     |
| [████░░░░░░░░░░░░░░░]             |
|                                   |
| Needs / Wants / Unlabelled        |  <- ONE stacked proportional bar!
| [██|████|██████████████████]      |
|  ₹25 ₹50  ₹600                    |
|                                   |
| Next step: Check Food limit  ->   |  <- Single contextual CTA
+-----------------------------------+
| My progress · Level 1 (10 HP) ->  |  <- Crisp tonal links
| Small purchases (₹50 or less) ->  |
| All observations (4)          ->  |
| All-time spending             ->  |
+-----------------------------------+
```

### 6.6 Grow — Interactive Learning Playground

- **Hero chart upgrade:** Add faint horizontal rupee grid ticks (`₹0`, mid, max), start/end time labels (`Now`, `10 yrs`), **shaded translucent area** between `Money put in` (dashed neutral stroke) and `Possible value` (solid accent/danger stroke when negative!), active hover/tap marker dot + pill readout.
- **Preset chips & slider:** Polished custom CSS range slider thumb/track (`M01`, `V06`), `M03` animated pill for `Monthly | Once`, crisp Loss / Flat / Gain pills (`-5%` danger tint when active, `0%` neutral, `+8%` success tint).
- **Topic cards (`Try an idea`):** Group 7 educational topics cleanly into compact tonal 2-col cards (icon + short title + 3-word cue) instead of a plain text link list. Keep clear `"Example only. You could lose money."` notice right next to the result.

### 6.7 Settings & Secondary Screens

- **Settings:** Clean `Appearance` segmented control (`System | Light | Dark`) with `M03` pill highlight; flat hairline-divided rows for `Custom categories`, `My records` (backup/restore/CSV), `Install MoneyWise`, and `Explore demo`; layout-stable `Suspense` placeholders eliminating pop-in.
- **My goals:** Replace raw browser `<progress>` bar with MoneyWise `.track` styled bar; reduce nested gray-in-white boxes to clean tonal goal cards with `GoalEmblem`.
- **My progress:** Replace dashed wireframe achievement boxes with smooth tonal tiles (earned = crisp subtle accent ring + checkmark + date; unearned = soft muted icon + 1-line objective); left-align `← Review`; clarify HP source (`earned from learning, reflection or saving`).
- **History:** Remove redundant `Expense` word and `No wallet` default label; add icons & chevrons to debt/transfer rows so they feel native to the timeline; keep search bar + compact `Filters` / `Calendar` pills.

---

## 7. Refined Motion Token System

Using **CSS first**, then existing **`motion/react` (15.0.2)** and lazy **`gsap` (3.15.1)** — **0 new dependencies**:

| Token | Value | Easing / Spring | Used for |
|---|---|---|---|
| `--mw-motion-press` | `110ms` | `ease-out` | Button & keypad tactile press (`M01`) |
| `--mw-motion-select` | `160ms` | `cubic-bezier(.2,.8,.2,1)` | Theme icon morph (`M11`), chip selection |
| `--mw-motion-panel` | `200ms` | `cubic-bezier(.2,.8,.2,1)` | Sheet enter/exit, route fade, collapsible keypad |
| `--mw-motion-chart` | `240ms` | `cubic-bezier(.2,.8,.2,1)` | Progress bars, stacked splits, Grow/Review SVG |
| `--mw-motion-celebrate` | `550ms` | GSAP `back.out(1.28)` | Goal 100% / completion / Level-up (rare, skippable) |
| Spring (`motion`) | `{ stiffness: 460, damping: 36, mass: 0.8 }` | Interruptible | `layoutId` segmented pills (`M03`), chip reflow (`M08`) |
| Reduced motion | `0ms` / `{ duration: 0 }` | Instant | Global override in CSS + `MotionConfig reducedMotion="user"` |

**Strict rules:**
- No animation blocks tapping Save, typing a digit, or switching tabs.
- Financial figures update **immediately** (authoritative paise) before visual bars settle.
- Celebrations trigger **only after confirmed persistence**, never on reload/restore/undo.
