# MoneyWise M8.3 — Implementation Report

**Branch:** `experimental` (baseline checkpoint `83cb262`)  
**Creative Direction:** *"Quiet Craft, Living Numbers"*  
**New Runtime Dependencies:** **0**  
**Hardcoded Hex Colors Outside `src/styles/tokens.css`:** **0**  
**Domain / Financial Math Changes:** **0** (`src/domain/` untouched)

## Summary of Changes

### 1. New Shared Craft Modules
- `src/app/MoneyAmount.tsx` — split-weight currency typography (`₹` subtle, whole rupees bold, optional decimals lighter) preserving exact single-string accessibility and DOM text assertions.
- `src/app/VisualArt.tsx` — original offline-safe inline SVG components (`EmptyWalletArt`, `ExploreMotif`, `ScaleDiagram`, `PowerBars`) using semantic CSS tokens exclusively.
- `src/styles/m83-craft.css` — imported last in `src/main.tsx`. Tactile bottom-lip CTAs, fine-pointer hover polish (`@media (hover: hover) and (pointer: fine)`), Midnight Hero ambient radial lime glow, sheet grabber pill, interactive donut transitions, delta pills, scam cards, and collectible crest/badge treatments.

### 2. Screen-by-Screen Upgrades
- **Home (`src/app/Dashboard.tsx`)**: Ambient lime radial Midnight Hero lighting, split-weight hero `MoneyAmount`, live **Money Split Ribbon** (`Saved / Upcoming / To repay / Free` directly from `view.slices`), welcoming `EmptyWalletArt` on empty state, **interactive Spending Donut** (click/hover slice highlights segment + legend row + center readout + tip text).
- **Before You Buy (`src/app/BeforeYouBuy.tsx`)**: Live **Impact Allocation Bar** proportionally animating `Left` / `From free` / `From savings` / `Short` directly from `result` values; cleaner card styling for `Reflect` and standalone wishlist controls.
- **Plan (`src/app/Hub.tsx`)**: Bespoke geometric `ExploreMotif` line-art accents on *Grow* and *Things I want* tiles.
- **Review (`src/app/Review.tsx`)**: Visual **Week-over-Week Delta Pill** with directional arrow icons and semantic tint (`is-less`, `is-more`, `is-same`).
- **Grow (`src/app/Grow.tsx`)**: Vertical SVG `<linearGradient>` under compounding curve, unclipped `r="11"` endpoint halo (`viewBox="-8 0 622 192"`), split-weight projection figure, semantically tinted topic icons.
- **Grow Interactive Playgrounds (`src/app/Lessons.tsx`, `src/app/Safety.tsx`)**:
  - *Prices rise over time*: **PowerBars** purchasing-power shrinking comparison (verified exact `₹1,000` → **`61%` / `₹613.91`** in 10 yrs at 5%!).
  - *Spread your money*: Reactive tilting **ScaleDiagram** SVG sized to `A` / `B` shares + clearer dark-mode slider track contrast.
  - *Spot a scam*: Numbered AA-contrast **Red-Flag Scenario Cards** replacing plain bullet text while keeping all SEBI links & quiz intact.
- **Forecast (`src/app/Forecast.tsx`)**: Matching `<linearGradient>` area fill and unclipped endpoint halo (`viewBox="-10 0 584 168"`).
- **Goals (`src/app/GoalEmblem.tsx`)**: Concentric ring gauge with quarter milestone ticks (25/50/75%), rounded lime stroke cap, radial inner medallion gradient, and 100% completion halo settle.
- **My Progress (`src/app/Habits.tsx`)**: Beveled hexagonal **Level Crest** SVG and etched collectible achievement medallions with earned top ribbon highlight.
- **History (`src/app/Activity.tsx`)**: Crisp `.day-pill` badge for `Today` date headers.
- **Settings & Sheets (`src/app/AppShell.tsx`, `src/app/Sheet.tsx`, `src/app/EditorDialog.tsx`)**: `Monitor` / `Sun` / `Moon` icons in Appearance radios (exact radio names preserved), native `.sheet-grabber` bar on mobile sheets.

## Visual Inspection Bugs Caught & Fixed During M8.3
1. **`.scam-card span` specificity bug** displaced numbers `1–5` to top-left of red badges → scoped rule to `.scam-card > div > span` and upgraded badge contrast (`--mw-danger` bg / `--mw-danger-bg` text).
2. **Balance scale label overlap** (`"Net gain tilt"` crossed vertical pillar) → expanded `viewBox="0 0 260 132"` and placed label cleanly below the base at `y="124"`.
3. **Inflation `PowerBars` percentage bug** (divided by `futurePrice` = `38%` instead of `todayPrice` = **`61%`**) → fixed to `(Number(cost) * 100) / result.futurePrice`, verified visually at `61%` / `₹613.91`!
4. **Inflation amber bar text contrast** (`--mw-ink` turned near-white on amber in dark mode) → switched `.power-later` text to `--mw-on-accent` (`#171A17` in both modes, ~9.2:1 contrast).
5. **Grow endpoint halo right-edge clip** → widened `viewBox` to `-8 0 622 192` (Forecast `-10 0 584 168`).
