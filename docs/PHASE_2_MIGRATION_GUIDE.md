# Opening a Phase 1 ledger in M7

1. Keep the original M6 installation at its original browser origin. Download a JSON backup of each workspace from Settings while M6 is still available. Keep the files private. Different ports have independent storage.
2. Prefer a separate local origin for testing M7. Start with a fresh browser profile and use a copy of a fictional v1 backup. Choose the corresponding mode before selecting **Preview backup**. Check the entry count, goal and balance. Download the current workspace before confirming replacement.
3. M7 also opens v1 data at the same origin. The validated v2 view preserves the old revision and uses General for entries with no wallet. Opening alone leaves the old bytes intact. A successful explicit change writes v2 atomically with the next revision. No second conversion occurs.
4. Check dates, category names, goal reservation, wishlist and awards. Try the new controls only after the old figures agree. New backups use v2. Reopening v2 in M6 is unsupported. To return to M6 use a separate clean profile with the original matching v1 backup. Switching Git branches cannot roll back browser data.
5. If validation fails, download the original text where available. Leave existing storage intact. A failed import or quota error cannot publish a proposed replacement. Keep a single editing tab per workspace. Service-worker cache maintenance is separate from user data.

The v1 suffix on the storage key identifies the existing storage location. The schemaVersion field inside it selects the reader. Themes stay on the device. Sandbox practice is isolated and excluded from ledger backups.

A saved first entry, reservation or scam-learning M6 badge carries its original timestamp into the corresponding HP event. Only explicit badges qualify. Restoring an older file replaces financial records and keeps the union of earned HP keys for that workspace. There is no award animation on import.

## Updates

Use the built preview on loopback or a supported secure origin. Wait for Settings → Install and use offline to report readiness. On an update save drafts, close all tabs and standalone windows for this app and then reopen. The new worker replaces the app cache only. It cannot convert or remove the workspace. The upgrade test installs a changed worker with a v1 workspace open, saves a v2 entry, then checks that the new worker sees those same bytes. Keep the M6 and M7 previews on different origins to avoid sharing caches.
