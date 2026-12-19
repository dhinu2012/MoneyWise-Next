# MoneyWise — Quiet Intelligence: Apple-inspired design adaptation
Version 1.0 · 13 December 2026 · Research-backed design direction, not implemented or usability-tested

## Scope and precedence
Preserve the approved Midnight & Lime palette, 50 Phase 1 capabilities, four destinations (Home, Activity, Plan, Insights), universal Quick Add, explicit reservations, minimal entry and isolated Grow simulations. This addendum extends DESIGN_SYSTEM.md; it does not amend the product specification, financial engine or information architecture. It is a proposal for the forthcoming wireframes and implementation. Apple’s guidance is intended for its platforms; adapt principles to a responsive web app, not native APIs or brand assets.

## 1. Research and synthesis
Apple WWDC26 identifies purpose, agency, responsibility, familiarity, flexibility, simplicity, craft and delight. The following are our interpretations, not claims of Apple endorsement.

| Principle | MoneyWise requirement | What to reject |
|---|---|---|
| Purpose | Each screen has a clear student task; Home answers balance, goal and spending questions first. | Decorative hero screens and irrelevant metrics. |
| Agency | Optional setup, editable data, undo, simulation cancellation and explicit reservations. | Forced onboarding, auto-posted simulations. |
| Responsibility | Local privacy, nonjudgmental copy, understandable calculations, uncertainty in Grow. | Guaranteed returns, shame-based prompts, unnecessary personal details. |
| Familiarity | Plain labels, predictable nav, recognizable icons with text, same add/edit form. | Gesture-only actions or invented icon language. |
| Flexibility | Desktop sidebar, mobile bottom nav, keyboard and touch, irregular allowances, Light/Dark/System. | Desktop squeezed into a mobile viewport. |
| Simplicity | Amount/category first; optional fields later; required chart and goal readily visible. | Hiding useful functions to make screens look empty. |
| Craft | Optical alignment, stable tabular figures, accessible labels, consistent spacing, immediate calculations. | Layout jumps, clipped values, gratuitous animation. |
| Delight | Brief, optional, meaningful milestones; friendly empty states and responsive simulation. | Confetti everywhere, streak pressure, distracting mascots. |

Linear complements Apple by reducing noise while preserving information density; use shared section headings, dividers, a stable sidebar and fewer nested cards. NN/g complements this through progressive disclosure and recognition: show the default action and reveal optional details when requested. Apple chart guidance supports appropriately chosen chart types and accessible labels: show category amounts and percentage, use zero-baseline bars, label periods and provide text equivalents. Apple appearance guidance supports semantic colors and elevated overlays: adopt opaque surfaces with restrained elevation instead of reproducing Liquid Glass. No imitation of iOS settings, Apple Wallet pass designs, Apple logos, SF Symbols or proprietary typefaces. Continue Inter/system fonts and the existing color tokens.

## 2. Original creative direction — Quiet Intelligence
Financial clarity first, selective youthful accents second. Midnight grounds the interface; Lime highlights a deliberate action or meaningful learning moment. Use Paper and neutral surfaces, structured editorial headings, a prominent balance area and a mix of open sections and a few purposeful cards. Group related data by alignment/spacing before adding borders. Keep a single dominant action per task. Do not use generic gradient cards, glass panels, fake bank card numbers or identical bento tiles everywhere. Dark mode is a designed appearance, not an inversion.

## 3. Screen treatment and interaction rules
| Screen | Adaptation |
|---|---|
| Home | Balance hero with received/spent; readable allocation breakdown; Quick Add immediately visible; mandatory goal and category chart present, including honest empty states. Purchase Impact shortcut, one or two relevant insights, recent activity. Use clear groups rather than a card for every metric. |
| Activity | Chronological ledger with date headings, category/icon, amount; search/filter readily accessible; edit in the same form; mobile filter sheet, desktop toolbar. |
| Quick Add | Mobile bottom sheet, desktop focused dialog; expense/income choice, amount focus, recent categories, default today editable, optional note/classification collapsed; save stays visible above keyboard. No forced animation, no nested modal, restore focus. Show success only after persistence. |
| Plan | Goal and reserve/release first; allowance and essentials when configured; purchase and what-if share calculation surface. Show budget/wishlist/milestone groups as secondary. |
| Purchase Impact | Input amount; compare actual balance, flexible money and reservation impact under explicit assumptions. Within flexible funds, reservation stays intact; any use of reservations requires explicit choice per product spec. No automatic transaction or goal mutation. |
| Insights | Lead with one clear conclusion and time period; expandable calculation and chart; contextual learning; no shame. |
| Grow | Separate educational space under Plan, hypothetical assumptions beside results, negative/zero/positive outcomes; visual feedback as inputs change; no ledger mutation, no real-money CTA. |
| Settings | Appearance, data tools and privacy grouped by intent. Keep destructive actions apart. |

## 4. Appearance contract (P3-39 refinement; no new feature)
- Three choices: Light, Dark, System. System is the first-use default. Persist the explicit choice in the existing local preferences store. If System is selected, follow OS changes live; manual Light/Dark override OS. Invalid/missing values fall back to System.
- Provide a sun/moon quick switch in the shared header on mobile and desktop; label its action explicitly (e.g. Switch to dark mode). It switches to the opposite of the currently resolved appearance and stores that explicit choice. Settings > Appearance provides a labeled three-choice control; System can be restored there. Both controls reflect the same preference, and distinguish the resolved appearance from the stored preference. Minimum 44px target; keyboard access and visible focus. If header width is limited, keep the control accessible without displacing Quick Add or causing overflow.
- Theme applies to every screen, chart, overlay, toast, input, empty state, onboarding and demo workspace. Same semantics, data, route, focus, open form draft and scroll position remain intact; no reload, transaction, account, or theme-dependent financial calculation. Use semantic variables already defined in design-tokens.css. Keep the balance hero Midnight in both themes; use raised surface for overlays and appropriate focus/contrast.
- Resolve persisted theme before first paint where practical, handle storage failure without crashing; do not claim preference persistence if storage fails. Use color-scheme for native controls, prefers-color-scheme for System and a change listener only while needed. No remote theme assets. No large theme animation; optional brief color transition only, disabled for reduced motion.
- QA: first visit light and dark OS, each explicit theme, System restore and live OS change, refresh/reopen, invalid preferences, storage denied, theme change during draft/simulator, all charts and semantic states, keyboard/focus, 320px width, 200% zoom, demo isolation. Check contrast of actual components in both appearances, not only token pairs.

## 5. Motion and craft
Retain design-system timings (140ms press, 200ms sheet, 220ms chart, 400ms optional milestone). Financial values update immediately, animations illustrate change rather than delay it. Prefer opacity/transform where appropriate; reduce or remove motion on request. No forced transitions or scroll hijacking. No native haptics dependency. Verify amounts, alignment, wrapping, empty/error states and mobile keyboard before decorative polish.

## 6. Wireframe and test gate
Create desktop and mobile wireframes for all screens in section 3, with light/dark representative states. Test whether a student can identify balance versus reserved and flexible funds, locate Quick Add, correct an entry, simulate a purchase without recording it, switch theme and locate Grow. Proposed targets: ordinary returning-user entry under five seconds; core tasks within 1–3 interactions when practical; no horizontal overflow at 320 CSS px; readable labels and keyboard access. These are targets, not observed results. Build a vertical slice first and iterate from actual testing. No primary user testing or final device verification has been conducted.

## 7. Source register (consulted 13 December 2026)
- Apple, Principles of Great Design, WWDC26: https://developer.apple.com/videos/play/wwdc2026/250/ (eight principles; especially transcript on familiarity, simplicity, craft and delight).
- Apple, Design principles: https://developer.apple.com/design/human-interface-guidelines/design-principles/
- Apple, Dark Mode: https://developer.apple.com/design/human-interface-guidelines/dark-mode
- Apple, Layout: https://developer.apple.com/design/human-interface-guidelines/layout
- Apple, Typography: https://developer.apple.com/design/human-interface-guidelines/typography
- Apple, Charts: https://developer.apple.com/design/human-interface-guidelines/charts
- Apple, Motion: https://developer.apple.com/design/human-interface-guidelines/motion
- Apple, Sheets: https://developer.apple.com/design/human-interface-guidelines/sheets
- Apple, Accessibility: https://developer.apple.com/design/human-interface-guidelines/accessibility
- Apple, Materials: https://developer.apple.com/design/human-interface-guidelines/materials
- Linear, How we redesigned the Linear UI (part II): https://linear.app/now/how-we-redesigned-the-linear-ui
- Linear, A calmer interface for a product in motion: https://linear.app/now/behind-the-latest-design-refresh
- Nielsen Norman Group, Progressive Disclosure: https://www.nngroup.com/articles/progressive-disclosure/
- Nielsen Norman Group, 10 Usability Heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/

Sources inform design principles only; all MoneyWise layout, branding, implementation and QA choices are original proposed adaptations. No third-party interface assets are required. The design system and approved feature scope remain intact.
