# MoneyWise M8.3 — Motion System Architecture

## 1. Implementation Hierarchy

1. **Semantic HTML + CSS transitions** — used for pressed CTAs, bottom-lip depression, hover micro-lift, sliding segmented pill (`translateX`), allocation ribbon fills, interactive donut segment transitions, `ScaleDiagram` beam tilt, and `PowerBars` height morphs.
2. **Motion for React (`motion` 15.0.2, `LazyMotion` + `domAnimation`)** — used for spring bottom-sheet entrances (`stiffness: 460, damping: 38, mass: 0.85`), Hero numeric crossfade/rise, `GoalEmblem` progress arc morphing, toast transitions, and route fade-in.
3. **GSAP (`gsap` 3.15.1 + `@gsap/react` 2.1.2, lazy chunk `70.79 kB` / `27.81 kB` gz)** — used exclusively for choreographed SVG moments: `Grow` compounding path-draw (`pathLength="1"` with `clearProps: 'strokeDasharray,strokeDashoffset'`), `Feedback` post-commit coin/wallet/seal arcs, and `Celebration` goal-completion & level-up bursts.

## 2. Tokenized Motion Budget (`src/styles/tokens.css`)

| Token | Duration | Reduced-Motion | Purpose |
|---|---:|---:|---|
| `--mw-motion-press` | `110ms` | `0ms` | Physical button/CTA tap-down & bottom-lip compress |
| `--mw-motion-fast` | `130ms` | `0ms` | Hover border/tint & legend dim transitions |
| `--mw-motion-select` | `160ms` | `0ms` | Segmented pill slide, Sun↔Moon morph, donut stroke expansion |
| `--mw-motion-panel` | `200ms` | `0ms` | Sheet settle & route entry fade |
| `--mw-motion-chart` | `240ms` | `0ms` | Hero allocation ribbon, Before You Buy impact bar, spending bars |
| `--mw-motion-celebrate` | `520ms` | `0ms` | Goal completion emblem settle & celebration burst |

*Core easing:* `cubic-bezier(.22, 1, .36, 1)` for responsive fast-out/graceful-settle transitions.

## 3. Interruptibility & Reduced Motion Guarantees

- Zero animations block user input, delay transaction saves, or lock scrolling.
- Post-commit feedback fires **strictly after** explicit `localStorage` persistence succeeds.
- Every CSS transition, keyframe (`mw-pulse`, `mw-complete-settle`, `mw-appear`), Motion transition (`<MotionConfig reducedMotion="user">`), and GSAP timeline (`useReducedMotion()`) collapses to instant static states when `prefers-reduced-motion: reduce` is enabled.
- Fine-pointer hover lifts (`translateY(-1px)`) are strictly scoped inside `@media (hover: hover) and (pointer: fine)` so touch devices never experience sticky hover states.

## 4. Representative Recordings (`docs/qa/m83/`)

- `motion-theme-and-donut.webm` — Light↔Dark theme toggle icon morph + interactive spending donut legend/arc highlighting.
- `motion-buy-impact.webm` — Before You Buy live transitions across ₹50 → ₹250 → ₹500 (proportional impact bar & verdict card updates).
- `motion-grow-playground.webm` — Grow Loss `-5%` ↔ Gain `8%` compounding curve switch + interactive Diversification Balance Scale tilting live.
