# M7.2 financial audit

The new [independent fixture](../src/tests/m72-audit.test.ts) uses hand-calculated amounts and tests the real command, projection and backup paths. No financial formula was changed during G.

| Check | Expected and asserted |
|---|---|
| Ordinary cash and loan | ₹1,000 received less ₹275.25 spent plus ₹55 borrowed less ₹13.05 repaid gives ₹766.70. The ₹125 transfer changes only wallet balances. General ₹599.75, Cash ₹166.95. Unpaid debt ₹41.95. |
| Two goals and completion | ₹310 plus ₹95 remains protected on completing Books. Bike becomes active. Against ₹162.25 costs, available spending is ₹157.50, or ₹22.50 per day for seven days. |
| Purchase and release | ₹412.75 leaves ₹353.95 cash. Subtract ₹41.95 debt. Keep ₹95 for Bike, then ₹217 for Books. Release ₹93 from Books and leave ₹162.25 of costs uncovered. Food spending moves to ₹688 against ₹330. |
| Forecast | Add a hypothetical ₹90.25 and subtract a scheduled ₹40. End cash ₹816.95, free money ₹207.75 and projected Bike savings ₹302.75. Gap ₹47.25. The actual serialized workspace remains identical after both simulations. |
| Correction and deletion | Correct ₹275.25 to ₹260 and total money becomes ₹781.95. Confirm deletion and the total becomes ₹1,041.95. Books still has its original snapshot and reserve. |
| Backup and migration | The new goal snapshot round-trips v2. A normal archive is refused in demo. Existing v1 migration and original v2 tests rerun. |
| Compound growth and inflation | ₹500 per month for 120 months at nominal 8% gives ₹60,000 contributed and ₹91,473.02 simulated. ₹1,000 at 5% for ten years gives ₹1,628.89 future price and ₹613.91 purchasing power. |

The [golden calculation contract](FINANCIAL_ENGINE.md) and [Phase 2 fixtures](PHASE_2_FINANCIAL_FIXTURES.md) cover the other expected values. Branch coverage reached 340/346 and domain line coverage reached 394/394. Regression includes amount bounds, rounding, failure before success, category shares, date rollover, deadlines, release, cancellation, postponed and duplicate schedules, lending, simulation isolation, v1 envelopes, corrupted backups, local storage failures, stale revisions, undo and offline write/reopen. Backup replacement shows the incoming completed-goal count. Previous app versions need the current reader for newly created completion records. No automatic payment, release or account access is introduced.
