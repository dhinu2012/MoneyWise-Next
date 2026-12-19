# MoneyWise data model

## Current M7 schema v2

[Phase 2 data contract](PHASE_2_DATA_MODEL.md) and [migration guide](PHASE_2_MIGRATION_GUIDE.md) extend the historical schema below. Existing keys moneywise:workspace:{normal|demo}:v1 keep the same address. The inner version is 2. Transactions carry an optional wallet. New arrays store additional prioritized goals, principal arrangements with nested payments, wallet transfers, recurring templates and HP keys with timestamps. A v1 conversion carries forward once-only badge evidence. Restore keeps the union of HP keys within one mode. Practice uses moneywise:practice:{normal|demo}:v1 and contains only weight, years and fictional path. Service-worker caches hold app files alone.

## Historical v1 engineering contract

Use one schema-versioned JSON workspace, strict Zod schemas and semantic validation. IDs are stable opaque strings (crypto.randomUUID with injected test generator); category seed IDs deterministic. Local dates validated YYYY-MM-DD, timestamps ISO UTC. All monetary values are safe integer paise. Provisional bounds: individual amount and goal <= 100,000,000 paise (₹10 lakh); total income/expense <= Number.MAX_SAFE_INTEGER; all derived arithmetic checked, including addition, difference and multiplication. Limits are implementation proposals and may be revised with tests. Max 120-character note, 40-character label/category/title; trim text. No personal fields.

| Entity | Fields |
|---|---|
| Workspace | schemaVersion:1; revision nonnegative integer; transactions[], categories[], goal:null or Goal; plan:null or Plan; budgets[]; wishlist[]; preferences; achievementEvents[] |
| Transaction | id,type income/expense,amountPaise,date,categoryId,createdAt,updatedAt,note?,classification need/want/unclassified (expense only) |
| Category | id,type,name,archived,origin default/custom |
| Goal | id,title?,targetPaise,deadline,reservedPaise,milestonesEarned [25/50/75/100] |
| Plan | mode daily/weekly/monthly/irregular; horizon manualDays or nextRefillDate; remainingEssentialPaise; optional expectedAllowancePaise, netSavingAssumption with total or cadence and firstDate |
| Budget | categoryId,monthlyLimitPaise (one cap/category; current calendar month calculation) |
| Wishlist | id,label,amountPaise,reconsiderDate?,createdAt,state planned/closed |
| Workspace preferences | onboardingCompleted, dismissedInsightKeys[] |
| AchievementEvent | stable key, kind, earnedAt, periodKey?; one per eligible milestone/achievement |
| Device appearance | separate preference schema: theme system/light/dark, optional reduceMotion boolean; no money fields |

Plan date assumptions: manual horizon includes today; next refill excludes refill day. Manual horizon 1–366 proposed; stale dates prompt edit, no guessed income. Budget caps separate from commitments. Archived categories retain history, cannot be chosen for new entries; existing transaction may retain archived category. Rename uses stable ID; name unique case-insensitive within type including archived. One goal only. ID uniqueness, references, enum values, length bounds and reserve <= min(target,max(0,balance)) enforced. Date validation against injected clock, no future actual transaction; note that clock rollback or moving timezones can make previously valid entries appear future: preserve snapshot, flag and offer correction, never erase. Import policy rejects future dates with actionable error; normal loading can preserve existing records with warning.

Storage keys: `moneywise:workspace:normal:v1`, `moneywise:workspace:demo:v1`, `moneywise:device:v1`. Boot normal empty if missing; don't seed automatically. Enter demo by explicit action and seed fictional dates relative to current date. Demo route indicator and exit; demo only updates demo key. Device theme shared intentionally, normal financial snapshot unchanged. Reset one workspace only after confirmation. No live records in public artifacts.

## Transactional command protocol
`preview(command,snapshot,clock)` produces either validation error, proposed snapshot + implications, or a confirmation requirement. `commit(command,expectedRevision,confirmation)` re-reads storage/revision, recalculates effects (do not trust client preview), rejects stale state, validates snapshot, increments revision, serializes and writes one key; only then publishes new Zustand state and a unique committed event. A write failure keeps last good state and input; expose retry/export. If storage unavailable at boot, clearly label unsaved mode or disable mutations with recovery options; no false persistence. Do not overwrite malformed/unknown versions; offer download of raw content with privacy warning and explicit recovery/reset. No migration until schema change is designed; future version unsupported. Avoid global localStorage.clear().

Undo delete stores an in-memory inverse snapshot with committed revision and short timeout (proposed 8 seconds), restores prior transaction and reservation only if current revision matches; revalidate and commit as a new revision. No automatic reversal of historical milestones; restore coherent snapshot per spec and suppress replay. Cancelled and failed actions emit no success event. Before release confirmation or import/reset, bind preview to revision. Handle duplicate clicks and StrictMode effect replays.

## Backup, restore and CSV
Backup envelope {format:'moneywise-backup',version:1,exportedAt,workspace}; export current labeled workspace only. Validate file size (proposed 2 MiB), JSON syntax, schema, semantic relationships, date and arithmetic bounds; unknown schema refused; no code execution, no HTML injection. Preview counts, origin and replacement effect; offer existing backup; explicit confirm; import writes current workspace only, increments revision, never switches normal/demo automatically or merges. Warn on importing fictional demo into normal and require explicit choice. Theme remains device-level. CSV scope chosen by user; stable header, quote fields and escape double quotes/newlines; neutralize text cells beginning with =,+,-,@, tab or CR including leading whitespace; actual monetary columns generated numeric values. Local download only. Test corrupt file, duplicates, wrong category type, invalid reserve and quota failure. No claims of encryption, sync or permanent retention.

## M7 amendments · v2

The [v2 contract](PHASE_2_DATA_MODEL.md) supersedes the single-goal limit and adds wallets, principal records, schedules, points and a separate education sandbox. [Migration guide](PHASE_2_MIGRATION_GUIDE.md). v1 documents remain historical. Active capabilities total 58.

## M7.2 · Optional v2 completion records

Active priority remains goal, then otherGoals. completedGoals is optional and ordered by completion. Each snapshot retains its unique ID, title, target, deadline and milestone history, plus symbol, local completedOn and savedAtCompletion equal to target. Only reservedPaise may subsequently fall. No speculative migration, reopening or deletion. Active goals retain first priority, then completed balances. All balances count once toward protected funds, including in forecasts and purchase previews. Completion is a confirmed transition without a cash movement. A separate confirmed release can leave a completed balance of zero. Existing v1 and v2 backups remain readable. Use the current app to restore new records.

The optional v2 transaction name holds 1–40 trimmed characters when supplied. Existing category IDs remain mandatory. An absent name displays the category, including for old entries. History searches both. CSV adds a final Name column under the same cell escaping rules.
