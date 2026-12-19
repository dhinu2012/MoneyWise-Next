# M8.1 MoneyWise preview and mobile saving

[Public HTTPS preview](https://moneywise-m81-preview-ax7mqy03j-marc-cbed.vercel.app/) · Vercel Hobby, project `moneywise-m81-preview`, Preview environment. Opens without credentials.

## Confirmed defect

The M7.2 build opens on a plain HTTP LAN-style origin in Chromium, but its save path calls `crypto.randomUUID()` before writing. That method is unavailable outside secure contexts. The valid Quick Add form stayed open with the generic amount, category and date error and did not save. The shared record ID provider now falls back to 128 bits from `crypto.getRandomValues()` where `randomUUID()` is unavailable. Existing record IDs, validation, confirmations and the storage format stay compatible. The fix applies to saves across the workspace.

The participant’s original device, address scheme and error message are still unknown. A blocked or full storage area remains a possible independent cause. The save flow publishes Zustand state only after browser storage succeeds. Existing tests cover blocked storage, quota errors with draft retention, stale revisions and unsupported or malformed data. An HTTP page can save after the fix, while offline service worker use still requires a secure context.

## Deployment scope

The branch started at `95f3d48`. The working copy had no Git remote or Vercel link. Three pre-existing untracked duplicate documents were excluded. The default Vercel scope was verified as Hobby. The dedicated new Vercel project has no GitHub repository attached. The CLI assigned the first upload to that project's default domain. The linked participant preview above is a separate deployment in Vercel’s Preview environment. Public access and toolbar settings were changed only for that project.

The upload contained the Vite production output and static deployment metadata. A scan found no classic credential patterns or participant identifiers in the production output. Git metadata, reports, test fixtures, dependencies and local environment files were outside the upload. The final preview's files were compared against the audited static payload. The main branch and unrelated services were left in place.

## Verification

299 checks passed locally, including 137 Vitest cases and 162 browser cases. Four additional deployed tests passed across mobile Chromium and WebKit. Both engines also saved and recovered ₹5 across a full browser restart. The manifest and offline writes passed in emulation. See the [exact test runs](QA_REPORT.md#m81--18-december-2026--mobile-save-and-https-preview).

## Physical-device acceptance

Use the exact preview address in regular Safari on iPhone or Chrome on Android. Fictional amounts only. Records from another hostname or port belong to that origin and will not automatically appear here. Keep any older data or backups intact.

1. Add ₹100 of Pocket money. Add a ₹30.50 Food expense using the themed keypad, then create a ₹40 School books goal. Confirm Home shows ₹69.50 before reserving.
2. In History, edit the expense to ₹25. Delete it, confirm and check that Home shows ₹100. Reserve ₹40, complete the goal and check available money is ₹60 while the completed goal still protects ₹40.
3. Refresh, fully quit the browser and reopen the same URL. Verify History, the completed goal and the balance. Repeat amount entry with the device keyboard if it is available.
4. If the browser offers installation, install and open the app, allow offline readiness, then try a fictional save in airplane mode. Reopen the installed app while offline and check that the record remains.
5. If saving fails, capture the exact message and report device, OS, browser version, page URL, normal/private mode and whether it happened in the browser or installed app. Avoid sharing a backup or real financial records.

No physical-device confirmation yet. Platform installation prompts and standalone behaviour remain open.
