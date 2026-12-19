# M7.2 savings goal lifecycle

Active → target reached → explicitly completed → completed collection.

The target is reached when actual protected savings equal the target. The confirmation names the protected amount and explains what completing does. Finishing stores the name, symbol, target, deadline, local completion date, saved amount and milestone history. It promotes the next active goal if present. Exact amounts survive reload and local backup.

Active goals keep priority. Completed balances remain protected and still count in availability, repayment and purchase calculations. Use the separate Release savings action or confirm a transaction that uses savings. The preserved completion amount and date stay in the collection after release. Completed goals cannot be reopened or deleted through the planner. Backup and replacement remain explicit.

A reached event and a completed event are distinct. Each celebration follows a successful persisted change. Refresh and restore leave the collection intact without replaying either animation. See [completion tests](../src/tests/completion.test.ts), [financial audit](M72_FINANCIAL_AUDIT.md) and the [gallery](qa/m72/index.html).
