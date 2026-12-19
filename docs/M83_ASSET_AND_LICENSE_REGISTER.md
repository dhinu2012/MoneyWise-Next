# MoneyWise M8.3 — Asset, Library & AI Tool Disclosure Register

## 1. Runtime Dependencies (Unchanged in M8.3 — Zero New Packages Added)

| Package | Version | License | Purpose |
|---|---|---|---|
| `react` / `react-dom` | `19.3.1` | MIT | UI runtime |
| `lucide-react` | `1.91.0` | ISC | Consistent crisp UI icons (added `Monitor`, `ArrowDownRight`, `ArrowUpRight`, `Minus` imports) |
| `motion` | `15.0.2` | MIT | Spring sheets, `LazyMotion` `domAnimation`, `GoalEmblem` & bar transitions |
| `gsap` / `@gsap/react` | `3.15.1` / `2.1.2` | GSAP Standard "no charge" license | Lazy SVG path-draw, post-commit `Feedback`, `Celebration` bursts |
| `zod` | `4.6.7` | MIT | Workspace schema validation |
| `zustand` | `5.1.0` | MIT | Local client store |

*No external CDN fonts, analytics, APIs, paid services, or runtime image assets were added. The app remains 100% offline PWA capable.*

## 2. Original Assets Created in M8.3

All visual marks below are original inline SVGs authored inside this repository using semantic CSS tokens (`var(--mw-...)`):

| Asset / Component | File | Description | License |
|---|---|---|---|
| `EmptyWalletArt` | `src/app/VisualArt.tsx` | Minimalist wallet & sprouting lime coin mark for empty Home | Project original |
| `ExploreMotif` | `src/app/VisualArt.tsx` | Quiet geometric line motifs for Plan's *Grow* & *Things I want* tiles | Project original |
| `ScaleDiagram` | `src/app/VisualArt.tsx` | Reactive two-arm balance scale for *Spread your money* lesson | Project original |
| `PowerBars` | `src/app/VisualArt.tsx` | Side-by-side purchasing-power basket visualizer for inflation lesson | Project original |
| Upgraded `GoalEmblem` | `src/app/GoalEmblem.tsx` | Layered ring gauge with quarter milestone ticks & radial inner gradient | Project original |
| Upgraded Crest & Shields | `src/app/Habits.tsx` | Concentric beveled hexagonal Habit crest & etched badge medallions | Project original |

## 3. External Research References Consulted (Not Copied)

32 references documented in [M83_REFERENCE_LIBRARY.md](docs/M83_REFERENCE_LIBRARY.md). Zero proprietary assets, code snippets, or trademarked UI elements were copied.

## 4. AI Assistance Disclosure

- **ChatGPT:** planning, design handoff, and prototype guidance (earlier milestones).
- **OpenAI Codex:** earlier implementation milestones (M0–M8.1), tests, SVG feedback graphics, browser automation, and documentation.
- **Antigravity (Google DeepMind / Gemini):** M8.2 UI/UX audit and refinement, M8.3 research synthesis, creative direction drafting, component implementation, Playwright screenshot/motion capture, sanitization audit, and regression verification under the participant's direction. All fictional demo data remains purely synthetic.
