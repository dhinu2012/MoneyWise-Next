# MoneyWise M8.3 — Creative Direction: "Quiet Craft, Living Numbers"

**Identity preserved:** Neutral Midnight & Lime (`#111512` / `#141915` midnight, `#F7F8F5` warm off-white canvas, `#D4F478` signature lime used selectively as signal & energy — never as walls of text).

## 1. Signature MoneyWise Visual Language

1. **Numbers as Architecture**
   - Monumental tabular figures (`font-variant-numeric: tabular-nums`, `-0.045em` tracking) carry the primary hierarchy.
   - **Split-weight currency formatting** (`.mw-amt`): muted `₹` prefix and slightly scaled/softer decimal paise (when present) let the eye lock onto the whole-rupee figure instantly—matching Wise & Cash App clarity while keeping full single-string accessibility.

2. **Tactile Instrument Depth (No Glassmorphism Slop)**
   - **Midnight Hero Card**: gains an understated ambient radial light wash (`radial-gradient` anchored top-right using low-opacity lime), subtle `1px` top hairline highlight (`inset 0 1px 0`), and a sleek live **Money Split Ribbon** (`Saved · Upcoming · Owed · Free`) directly inside the card so a student understands *where every rupee sits* in half a second.
   - **Tactile Primary Actions**: crisp `1px` bottom lip shadow on primary and lime CTAs (`box-shadow: 0 2px 0 ...`) that physically compresses on `:active`—inspired by hardware buttons and Duolingo's tactile confidence without looking cartoonish.
   - **Fine-Pointer Desktop Micro-craft**: subtle border tint & lift exclusively inside `@media (hover: hover) and (pointer: fine)`.

3. **Branded Geometric SVG Craft (100% Original, Offline-Safe)**
   - **Milestone `GoalEmblem`**: layered circular progress ring with crisp quarter ticks (25 / 50 / 75%), rounded lime stroke caps, soft inner rim, and celebratory ring sheen at 100%.
   - **Empty Balance Companion Mark**: minimalist inline SVG motif (pocket wallet with a tiny sprouting lime coin arc) giving first-time students a friendly welcome.
   - **Plan Explore Cards**: bespoke subtle geometric line-art watermarks in the corner of *Grow* (ascending arc) and *Things I want* (spark/bookmark silhouette) so Plan feels inviting rather than bureaucratic.
   - **Collectible Achievement Shields**: faceted metallic-inspired geometric medallions (lime-gold ribbon & crest highlight for earned; quiet etched stone tone for locked).

4. **Visual Financial Storytelling (Show, Don't Explain)**
   - **Before You Buy**: introduces a live **Impact Allocation Bar** (`Free left` + `This item` + `From savings` proportionally animated) directly below the verdict so students literally *see* a purchase slice into their spending budget or savings.
   - **Review**: adds a visual **Week-over-Week Delta Pill** (`↓ 12% less` / `↑ 8% more` with directional arrow and semantic tint) alongside clean ranked spending bars.
   - **Grow**: upgrades the **Compounding Curve** with a soft vertical SVG area gradient and crisp horizontal gridlines; upgrades **Prices rise over time** with a visual **Purchasing-Power Basket Bar**; upgrades **Spread your money** with a live **Two-Asset Balance Scale SVG** that tilts with weight and market outcome; upgrades **Spot a scam** into crisp **Red-Flag Scenario Cards** with numbered visual indicators.

5. **Cohesive Motion Signature**
   - Unified motion tokens in `tokens.css` (press `110ms`, select `160ms`, panel `200ms`, chart `260ms`, celebrate `520ms`).
   - Spring sheet entrances (`stiffness: 460, damping: 38`), smooth CSS `translateX` sliding segmented pills, subtle `cubic-bezier(.22, 1, .36, 1)` bar/ring morphs, GSAP `pathLength="1"` SVG chart draws (always with `clearProps`), and **instant static fallback under `prefers-reduced-motion: reduce`**.
