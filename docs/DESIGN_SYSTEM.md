# MoneyWise — Design System
**Version:** 1.2 · 13 December 2026 (IST)  
**Status:** Midnight & Lime brand palette approved; detailed tokens, component rules and responsive layout defaults specified for implementation; not implemented or usability-tested.  
**Scope:** Visual and interaction treatment only. Preserve `PRODUCT_SPEC.md` v1.2, `INFORMATION_ARCHITECTURE.md` v1.2, `USER_JOURNEYS.md` v1.2 and `UX_REQUIREMENTS.md` v1.2 financial and UX scope. All 50 approved Phase 1 capabilities, explicit savings reservation, minimal entry, contextual intelligence and Grow isolation remain intact. This document supersedes only the Evergreen palette and related colour-specific proposals in `DESIGN_RESEARCH.md`; its research and UX principles remain historical references. Companion files: `design-tokens.css` (unchanged v1.0 tokens), `DESIGN_PHILOSOPHY.md` (Quiet Intelligence research and adaptations).

## 1. Creative identity
- Design philosophy: Quiet Intelligence. Follow the Apple-inspired but web-native adaptation in `DESIGN_PHILOSOPHY.md`; use familiar controls, progressive disclosure, clear hierarchy, purposeful feedback and original MoneyWise branding.
- Brand: MoneyWise. Creative theme: Every Rupee Has a Future. Tagline candidate: Track today. Plan tomorrow. Grow for the future. Do not require a new logo or marketing landing page before using the tracker.
- Personality: premium fintech foundation with approachable, restrained playfulness in educational moments. Midnight is a near-black green-leaning neutral, not saturated green. Lime is a signature accent, not a universal status colour. Use spacious but efficient editorial hierarchy, not card grids everywhere.
- Prefer flat paper-like backgrounds, clear typography, modest borders, purposeful asymmetry and consistent iconography. No neon gradients, glassmorphism, fake bank cards, generic AI illustrations, oversized hero marketing panels, decorative 3D or excessive floating cards. Original geometric seed/sprout illustration motif only for goals and learning if it helps; use CSS/SVG, not third-party brand imagery.
- Use one obvious primary action per context; Lime accents support it without creating multiple competing CTAs. Default UI neutral; reserve saturated status colours for meaningful states. Do not use red for every expense or green for all amounts. Never communicate status solely by colour.

## 2. Colour tokens
All colours are opaque hex sRGB. Values in the approved light brand palette are retained exactly. Dark and semantic tokens below are implementation proposals. Use semantic variables rather than literal hex in components.

| Token | Light | Dark | Purpose |
|---|---|---|---|
| canvas | #F5F5F0 | #171C18 | Page background |
| surface | #FFFFFF | #202822 | Main content |
| surface-raised | #FFFFFF | #29322B | Dialogs / sheets |
| surface-subtle | #ECEFE7 | #2B352D | Subdued grouping / hover |
| ink | #202822 | #F5F5F0 | Primary text |
| muted | #626960 | #B0B9AC | Secondary text |
| primary | #202822 | #D5ED85 | Main action fill |
| on-primary | #FFFFFF | #202822 | Main action text |
| accent | #D5ED85 | #D5ED85 | Brand signature |
| on-accent | #202822 | #202822 | Text on lime |
| hero | #202822 | #202822 | Balance panel, both themes |
| on-hero | #FFFFFF | #FFFFFF | Balance panel text |
| border | #DDE0D7 | #39433B | Decorative dividers, not sole control boundary |
| control | #7C8577 | #879382 | Input outlines / required UI boundaries |
| focus | #315DA8 | #D5ED85 | Keyboard focus |
| success | #23623D | #A8D8A8 | Positive outcomes |
| success-bg | #E6F1E6 | #263B2D | Positive feedback surface |
| warning | #87520B | #F4CE83 | Caution |
| warning-bg | #FFF1D4 | #43351F | Caution surface |
| danger | #B42318 | #FFB4A9 | Errors/shortfall/loss |
| danger-bg | #FDEBE8 | #482B28 | Error surface |
| info | #315DA8 | #B8CFFF | Contextual education |
| info-bg | #E9EFFB | #29364F | Information surface |

Theme rules: System (initial default), Light, Dark persist per product spec. Respect OS theme changes in System mode; avoid flash of wrong theme where possible. Balance panel stays Midnight in both themes, and uses a control-contrast outline in Dark if its boundary matters. Use Lime with Midnight text, never white text on Lime. Navigation uses text/icon/shape indicators, not colour alone. Selected Lime chips use Midnight text. Dark CTA switches to Lime for visibility, not an inversion of the whole palette. Avoid opacity on required text. Disabled controls are visibly inactive and programmatically disabled; do not rely on colour alone. For a focusable control on a matching surface (e.g. dark mode Lime CTA), use a 2px outline with 2px contrasting offset/separation and verify its visibility in context. Links use visible underlines in prose. Input boundary is `control`, not `border`.

### Appearance switch
Provide a globally accessible, labeled sun/moon quick toggle (switch to the opposite resolved appearance and persist an explicit choice), plus Settings > Appearance with Light, Dark and System. Default System, follow OS live in System mode, restore preference on reopen, and preserve route, draft, focus, scroll and all financial state when switching. Apply semantic tokens to charts, forms, sheets, demo, Grow and feedback. The CSS tokens are unchanged; the application implements behavior and storage handling. See `DESIGN_PHILOSOPHY.md` §4 for edge cases and QA.

### Contrast verification (token arithmetic only)
WCAG relative luminance contrast calculation in sRGB, rounded to two decimals. Normal text target ≥4.5:1; large text and required nontext UI boundaries target ≥3:1. Decorative borders are not required boundaries. These are measured token pairs, not a claim of WCAG compliance for an app.

| Pair | Light | Dark |
|---|---:|---:|
| ink on canvas | 13.83 | 15.79 |
| ink on surface | 15.13 | 13.83 |
| muted on canvas | 5.18 | 8.54 |
| muted on surface | 5.66 | 7.48 |
| on-primary on primary | 15.13 | 11.73 |
| on-accent on accent | 11.73 | 11.73 |
| control against surface | 3.83 | 4.70 |
| control against canvas | 3.50 | 5.37 |
| focus against surface | 6.44 | 11.73 |
| success on success-bg | 6.27 | 7.48 |
| warning on warning-bg | 5.79 | 7.92 |
| danger on danger-bg | 5.71 | 7.48 |
| info on info-bg | 5.58 | 7.73 |

Chart palette, categorical (not financial status): light #526E48, #91602A, #375C8A, #8A4B78, #68746A; dark #B6D78F, #F2C17D, #9FBDF3, #E3ABD3, #AAB9AD. Each swatch has ≥3:1 contrast against its main theme surface (checked). Colours are not necessarily distinct from each other; use separated segments, direct labels, patterns or accessible legends and textual equivalents; never rely on colour alone. If many categories, use a sorted bar/list and aggregate only when clearly labeled with full detail accessible. Keep category mapping deterministic across views. Use actual status colours only when describing outcomes; show sign and label. Chart contribution baseline can use control colour and dashed stroke, projection accent/stroke with suitable contrast, negative outcomes labelled and drawn below baseline when appropriate. Lime alone on a white chart is insufficient; use a dark stroke or dark categorical colour.

## 3. Typography
One sans family: Inter preferred if bundled with verified OFL license and tested rupee glyph; system fallback `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. No remote font fetch required. Use 400 regular, 500 medium, 600 semibold, 700 bold. All money/percentages use tabular numerals and Indian formatting from the shared engine; use explicit signs where relevant and accessible labels. No unnecessary uppercase or letter-spaced tiny text. Use actual headings in semantic order.

| Role | Mobile | Desktop | Weight | Line height |
|---|---|---|---|---|
| Hero balance | 36px | 44px | 600 | 1.1 |
| Page title | 24px | 30px | 600–700 | 1.2 |
| Section title | 20px | 22px | 600 | 1.3 |
| Card title | 16px | 16px | 600 | 1.4 |
| Body / input | 16px | 16px | 400 | 1.5 |
| Secondary | 14px | 14px | 400 | 1.5 |
| Compact label | 13px | 13px | 500 | 1.4 |
| Key metric | 24px | 28px | 600 | 1.2 |

Use rem equivalents; respect zoom and text resizing. Long rupee amounts must wrap or adapt without truncation/overflow; retain sign and precision. No fixed text heights. Prefer sentence case. Clear plain English labels (e.g. "Money left to spend" with explanation of flexible money).

## 4. Layout, spacing and geometry
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 CSS px. Mobile page padding 16 (12 at 320px if needed); desktop 24–32. Inner card padding 16–20; section gap 24–32; related elements 8–12. Avoid arbitrary gaps and duplicate nesting.
- Radii: 8 small controls/chips, 12 fields and standard cards, 16 primary cards/dialogs, pill only for short badges/chips/progress. Border 1px, focus 2px. Elevation only for overlays and sticky surfaces; one subtle shadow, no card shadow by default.
- Primary touch targets ≥44×44 CSS px, including icon-only controls (visible label or accessible name); inputs/buttons minimum 48px height on mobile and 44px desktop. Icons 20–24px, use consistent 2px stroke. Use a single icon library (Lucide proposed, verify license and disclose actual use). No icon-only navigation labels.
- Breakpoints: 320–599 single-column compact; 600–767 wider single-column or two compact metrics; 768–1023 tablet, adaptive navigation rail or bottom bar according to available content width; ≥1024 desktop persistent 224px sidebar; content max-width 1200px. These are proposed implementation defaults, not new product requirements. Use container/layout tests rather than device names. Mobile bottom navigation has four destinations plus distinguished Add action; safe-area padding and no overlapping content. Keep labels visible at 320px. Desktop sidebar labels and global Add visible. No horizontal page scroll. Use responsive charts and lists, not a wide table forced into mobile.
- Main shell: header with title/settings, nav, main landmark, contextual action. Preserve route and focus behavior in UX docs. Home includes mandatory chart and goal or setup state at all viewport sizes. Grow nested under Plan, no fifth destination.

## 5. Component specification
| Component | Default and variants | Interaction/accessibility |
|---|---|---|
| Primary button | Primary/on-primary; optional brand Lime CTA on light with Midnight text | Clear verb; pressed feedback; pending only for actual work; disabled prevents action; visible focus |
| Secondary button | Surface + control border + ink; tertiary text button | Underlined inline links; no ambiguous icon-only primary action |
| Destructive action | Danger text/outline; explicit confirmation per spec | Explain consequence; cancel default when appropriate; no accidental deletion |
| Input | Surface, control outline, visible label, helper and error text | Amount uses numeric-friendly decimal keyboard, explicit ₹ prefix, preserve draft, no auto-submit; invalid has icon/text and aria-invalid |
| Category tile/chip | Subtle grouping, icon + text; selected Lime with dark text and visible selection indicator | Keyboard and touch, programmatic selected state, recent categories first; accessible name |
| Transaction row | Date grouping, icon/category/note, signed amount; neutral expense | Row detail with edit/delete; keyboard access; wrap long notes and names |
| Balance card | Midnight, white amount, received/spent labels; no fake card numbers | Full figures with Indian formatting; optional breakdown for allocations |
| Allocation summary | Total / reserved / essentials / flexible amount, labels and values | Distinguish estimates from funds; explicit shortfall; no misleading available label |
| Goal card | Target name, reserved amount, target, date, progress, action | Accessible progress value/text; zero/overdue/achieved states; reserve/release follows spec |
| Chart | Labelled values, period, clear legend and summary | No colour-only encoding; text/table alternative; zero-data state; keyboard detail if interactive |
| Budget meter | Neutral base + explicit threshold status | Show amount/cap/remaining and exact near/at/over text, not color alone |
| Insight | Compact factual sentence, period, optional explanation | Prioritized, maximum two primary cards on Home; expand formula; dismiss optional learning |
| Simulator | Single numeric input; visual outcome first, goal impact, optional details and assumptions | Never mutate without normal save; editable controls, warnings, explicit cancellation; negative outcomes supported |
| Grow education card | Small original illustration or icon, one descriptive title | Hypothetical label adjacent to result; educational only; no investment CTA or real-data dependency |
| Toast / status | Compact text + icon, success/neutral/danger | Announce nonintrusively, never sole error communication; undo duration and revision guard per spec |
| Dialog / sheet | Raised surface, explicit close, readable header, sticky actions if necessary | Modal focus management, Escape/back, return focus; no nested modal stack; keyboard-safe mobile |
| Tabs/segmented control | Visible labels; selected shape + ink/accent | Native semantics or appropriate ARIA keyboard behaviour; distinguish route from action |
| Empty state | Short explanation + one relevant action | No fabricated chart values; setup not required to log first transaction |
| Demo indicator | Persistent text label and Exit action | Separate fictional workspace; no accidental normal data changes |

Quick Add is the highest-frequency interaction: expense default, date today editable, amount focused, category choice visible, recent shortcuts, optional details collapsed, save visible even with mobile keyboard, success only after persistence. Five-second target after familiarity; never fake loading or delay save for animation. Use accessible error recovery and financial validation from PRODUCT_SPEC.md.

## 6. Screen composition defaults (wireframe input)
- Home: balance with received/spent; prominent Add; compact goal and spending chart; allowance if configured; purchase shortcut; no more than two primary insights; recent activity. Desktop asymmetric two-column layout; mobile prioritizes balance and Quick Add followed by goal/chart. Empty states replace unused sections; required information remains present or explicitly unavailable.
- Activity: search/filter toolbar, chronological list, calendar toggle; mobile filters in accessible sheet; desktop list/table with stable column labels. Corrections use same form as add; undo after valid action.
- Plan: goal and reserve, allowance/commitments, dedicated Before You Buy, separate What-if Savings, expandable budgets and wishlist, milestones and Grow link. No extra tabs in main navigation. Before You Buy uses one outcome-first scene on both mobile and desktop; goal progress, unchanged deadline and savings pace are visible; optional numeric breakdown and growth details follow. No side-by-side dashboard or tabs.
- Insights: category chart and weekly review first, then ranked insights, trends and contextual learning. Explanations on demand; empty/sparse history honest. Achievements secondary.
- Grow: prominent educational heading, contribution/time/return inputs + chart and results; optional lesson links underneath. Include assumptions, negative/zero/positive outcomes. No real-money links or cross-ledger actions.
- Settings: grouped appearance, categories, demo, export, backup/restore, reset and privacy/about. Destructive actions separate.

## 7. Motion and feedback

**Motion expansion (13 December 2026):** See `MOTION_AND_ENGAGEMENT.md` for richer event-specific sequences, recommended animation tooling, reduced-motion requirements, and the proposed Phase 2 Habit Points system. Routine interaction timings below remain applicable; the addendum permits slightly longer, nonblocking event illustrations only. Product scope and all other visual/UX decisions remain unchanged.
CSS transitions first; no dependency required for routine motion. Press/hover 120–160ms; sheet/dialog 180–220ms; progress/chart transition 180–240ms; optional milestone celebration 300–500ms, once per event and nonblocking. Easing `cubic-bezier(.2,.8,.2,1)` for entrances; `ease-out` for feedback. No scroll hijacking, cursor gimmicks, looping backgrounds, fake loading, or count-up obscuring actual amounts. Ledger values update immediately; visual fill may animate after commit. Respect `prefers-reduced-motion` and system settings, disable decorative transitions and celebrations. Never block user input for animation. No mandatory audio or vibration.

## 8. Content and accessibility rules
- Use plain student-friendly wording, nonjudgmental copy, clear positive/negative signed values, and assumptions next to hypothetical outputs. Never treat all money as goal savings; explicitly label reserved amount and flexible money. No claim of guaranteed growth or financial advice.
- Aim WCAG 2.2 AA: semantic headings/landmarks, form labels, accessible names, keyboard support, visible focus, logical tab sequence, live status messages, focus restoration, zoom/reflow, reduced motion and chart text equivalents. Colour checks above are partial. Use `aria-current` for navigation, accessible progress semantics, and proper modal dialogs. Test actual screen-reader output. No hover-only action.
- No personal name required. Use fictional fixtures in demo/screenshots/video. No external financial APIs or actual user financial data transmission. Bundle fonts/assets locally if used; document actual libraries and sources. No new account or backend introduced.

## 9. Implementation and quality gates
- `design-tokens.css` is a framework-neutral starting point. Map variables into chosen styling stack later; do not introduce an architecture dependency now. Theme code must resolve system/light/dark persistence; CSS file supplies token defaults and overrides, not the entire application.
- Before freezing UI, review desktop/mobile wireframes and build one vertical slice (Home → Quick Add → updated Home/Activity). Check 320, 375, 768, 1024 and 1440 CSS px, 200% zoom, actual mobile keyboard, light/dark/system, keyboard navigation, focus against real surfaces and screen-reader labels. Test no goal, empty, negative balance, shortfall, active/overdue/achieved goal, invalid input, storage failure, demo, chart with one/many categories and Grow losses. Follow all feature acceptance criteria.
- Record expected/observed results in QA report; no accessibility, performance, usability or implementation claims before evidence. User test the five-second Quick Add target and comprehension of reserved savings. Preserve competition scoring priority: core functionality before optional polish. No changes to feature scope or financial formulas in this design system.
- Pending: detailed wireframes, final logo (optional), exact chosen font/license and icon library, actual device/accessibility testing, technical architecture, code and deployment. Colour choice is approved; remaining visual defaults in this file are proposed and revisable. No primary student testing performed here.

Approved prototype v1.3 and DESIGN_HANDOFF.md supersede earlier simulator layout proposals. Existing palette, theme, typography and motion specifications are preserved.
