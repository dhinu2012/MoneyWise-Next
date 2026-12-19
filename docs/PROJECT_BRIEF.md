# MoneyWise — IAIB 2026 | Project Brief

**Version:** 1.0 · 13 December 2026 (IST)  
**Status:** Planning; implementation, stack, design and submission status not yet verified.  
**Track:** BUILD — Financial Literacy  
**Competition:** IGNITE AI BUILDATHON 2026, upGrad School of Technology

## 1. Purpose and source hierarchy

This is the working context for the student and AI assistants. It consolidates the supplied Screening Round Terms & Conditions (including Annexures A–C), the official three-page MoneyWise problem statement and the participant's pasted submission-portal instructions. It also records proposed decisions from the planning discussion, which are not official requirements or approved implementation choices unless explicitly stated.

If sources conflict, the official Screening Round guidelines and rules take precedence, as the problem statement itself specifies. Follow newer official organizer instructions if communicated; never silently override a requirement. Preserve the original documents as references.

## 2. Official problem statement

MoneyWise — Pocket Money and Savings Tracker: Pocket money can disappear quickly, and saving for something important can be difficult without a clear picture of spending. Build a simple browser-based personal finance tracker that helps students record pocket money received and expenses, understand spending categories, and make progress toward a savings goal with a target date.

The intended user is a student. Official example: fictional student Kabir wants to save ₹2,000 for headphones by January 31. He logs received money and spending such as snacks and travel; the app shows balance, category spending, savings progress and required daily savings.

Transaction fields: date; money in/out; category (e.g. pocket money, food and snacks, travel, books, entertainment); positive amount in rupees; optional short note. Goal: target amount in rupees and chosen target date.

Dashboard: total money received, total money spent, current balance, spending-by-category chart and savings-goal progress bar.

Required smart alerts (examples in official statement): “Save ₹55 a day to reach your goal in 20 days.” Calculate amount still needed and days remaining. “Snacks are 45% of your spending.” Calculate category share from recorded expenses. Both must change with actual app data, not be hardcoded.

## 3. Mandatory functional acceptance criteria

| ID | Requirement | Acceptance criteria |
|---|---|---|
| F1 | Add an entry | Form accepts required fields and valid positive rupee amounts; rejects invalid/blank required fields, negative/zero amounts and impossible dates; note is optional. |
| F2 | Saved history | All records shown newest first; data survives refresh and browser reopening. |
| F3 | Edit and delete | Any record can be corrected or removed; dashboard totals, chart, progress and alerts update immediately. |
| F4 | Filter or search | Filter by category AND date range, or provide useful search. Both filtering and search are a proposed improvement, not mandatory together. |
| F5 | Goal and dashboard | User can set dated savings target; all required totals, at least one chart and progress bar shown. |
| F6 | Smart alerts | At least two useful messages that respond to data changes; at least one date-based. Implement both MoneyWise-specific insights above. |

Each feature: 6 marks for fully working on laptop and phone; 4 for a minor issue; 2 for partial function; 0 for missing/nonfunctional.

## 4. Non-negotiable rules

- Individual participation. The student must independently develop, understand, explain and demonstrate their work. AI-assisted tools are explicitly permitted during development; disclose every AI tool, app builder, library, API and third-party resource used in README and submission form. No plagiarism, ready-made submissions, undisclosed assistance, or other people building any part. AI should support the student's own decisions, understanding and implementation; do not misrepresent authorship.
- Public app, no login/sign-up or password. Works on laptop and small mobile screens. Browser storage only; no server-side persistence or account required. Use fictional/sample data only; do not include personal data, secrets, passwords or API keys in public code, screenshots, README or video.
- “This week” is the last seven days including today and six previous days. Educational/demo use only. General educational insights, no medical, health or financial advice. Follow third-party license, terms and minimum age requirements; parent/legal guardian consent and involvement apply below age 18.
- Keep the submission accessible until at least December 27 or a later date communicated by organizer. Final submission is view-only and cannot be edited according to the portal. No post-deadline modifications. Do not submit until all three links and all checks pass.
- Project IP remains with participant subject to third-party rights; organizer receives limited non-exclusive royalty-free evaluation/administration license. Public material may be copied by others; don't expose personal data. Official rules govern eligibility and conduct.

## 5. Rubric and prioritization

| Criterion | Marks / 100 |
|---|---:|
| Six mandatory features | 36 |
| Correct results and validation | 12 |
| Problem-solving effectiveness | 12 |
| Design, usability and mobile experience | 12 |
| Code and GitHub repository | 10 |
| Explanation video | 13 |
| Optional extras | 5 |
| Total | 100 |

The test contributes 40% and project contributes 60% to final screening score. With test raw marks T out of 40 and project P out of 100, combined score is T + 0.6P, conditional on passing the screening threshold. Minimum qualifying score not yet confirmed; projects below threshold are not evaluated. Complete and accessible submission is also required; no guarantee of selection. Judges test the same entries/steps on laptop and mobile. All tracks share the rubric; school, city and presentation style carry no independent marks.

Prioritize mandatory features, calculations and usefulness (60 project marks combined) before cosmetic polish or bonus work. Video carries 13 marks; prepare deliberately.

## 6. Dates (IST)

| Event | Official date/time |
|---|---|
| Problem selection/modification closes | 13 Dec 2026, 11:59 PM (Terms §6.1.3) |
| Screening slot booking closes | 18 Dec 2026, 11:59 PM |
| Project submission deadline | 19 Dec 2026, 11:59 PM |
| Screening test | 20 Dec 2026, 12–1 PM or 4–5 PM (allotted slot) |
| Grand Finale shortlist | 27 Dec 2026, tentative |

Conflict: the problem statement says selection runs 30 November–19 December; official Terms state selection opens 7 December at 6 PM and closes 13 December at 11:59 PM. Follow official Terms and confirm MoneyWise selection on the portal today. Failure to select can lead to automatic assignment. Project submission window opened 7 December, 11:59 PM. Slot may be automatically assigned if not booked.

Proposed internal submission-readiness deadline: 18 December, 6 PM IST (not official). Actual submission must be explicitly approved by the student after verification.

## 7. Three compulsory submission links (portal instructions)

1. Public GitHub repository with full app code and README.md (app description, features, screenshots, every tool/library used; regular genuine commits; no secrets).
2. Google Drive explanation video, 2–3 minutes; sharing set to Anyone with the link → Viewer. Official problem statement also permits unlisted YouTube, but portal specifies Google Drive, so use Drive unless organizer confirms otherwise.
3. Public deployed live link (Vercel / Netlify / GitHub Pages), accessible without login/password. Test in incognito.

Portal: “Final & view-only: Once submitted, you cannot change your problem statement or edit your links. Double-check all 3 links in an Incognito window first.” All three are compulsory. No irreversible submission without student approval.

Video: English or Hindi; face optional; first 3 minutes evaluated; no unlicensed images/music. Suggested timeline: 0:00 first name/class/track and problem; 0:20 who it helps; 0:50 demo all six features; 2:00 implementation and one challenge solved; 2:40 next enhancement. Avoid personal details beyond expressly allowed information.

## 8. Screening test preparation (separate workstream)

40 MCQs, 40 marks, 60 minutes, English, four options and one correct. +1 correct, no negative marking; wrong/unanswered zero. One attempt. Topics: Logical Reasoning & Aptitude 6 (15%); Python & Computational Thinking 14 (35%); AI & Machine Learning 8 (20%); Generative AI & Prompting 5 (12.5%); Web Basics & Vibecoding 7 (17.5%). Minimum qualifying threshold and minimum internet speed not confirmed. Log in at least 10 minutes early; camera/microphone on; compatible updated browser and stable internet. No AI, notes, search, external resources, messaging, multiple devices, tab/app switching, screenshots or help during the proctored test. Timer continues during interruption; rejoin promptly. Do not share test content.

## 9. Proposed product direction (not yet approved)

A simple, premium, intelligent student financial companion rather than an overbuilt fintech product. Focus on four questions: Where did my money go? How much remains? Am I on track to reach my goal? What can I learn from my spending? Add selected gamification only if useful and stable.

Proposed dashboard: balance, received/spent, accessible category chart, goal card and dynamic insights; transaction entry and history. Illustrative fixture from discussion: ₹1,500 received, ₹600 spent, ₹900 balance, ₹2,000 target, 45% progress, ₹1,100 remaining, 20 days → ₹55/day. Expense categories: snacks ₹270 (45%), travel ₹150 (25%), entertainment ₹120 (20%), books ₹60 (10%). These are fictional test values, not actual data or final UI.

Optional official ideas (total bonus ceiling 5 marks): monthly spending budget, no-spend streak, milestones/badges, AI money coach using recorded data. Proposed additional idea: what-if savings simulator. No AI integration is mandatory. Prefer deterministic, local insights over an unnecessary paid API or backend; avoid implying AI use if logic is rule-based. No feature selection has yet been finalized.

Proposed stack decisions: localStorage; static client-side app; free-tier Vercel as one hosting option; GitHub public only when ready to meet the competition requirement. Exact framework, libraries, design, repository and deployment not yet chosen/verified. Do not create accounts or services unnecessarily.

## 10. Engineering and QA recommendations (proposed)

- Agree on data model and calculation semantics before coding. Use precise money arithmetic (e.g. integer paise) and local calendar date arithmetic. Define whether savings progress uses available balance or a separately tracked amount; proposed simple default is available balance capped visually to 0–100%. Document decisions, including days remaining, overdue goals, goal reached, negative balances and rounding. Never produce NaN, Infinity or misleading advice.
- Test empty state, invalid dates/amounts, zero spending, no goal, future/today/past goal dates, reached/overdue goals, edit/delete, filtering and sorting, refresh/reopen, mobile layout and keyboard accessibility. Confirm chart sums and percentages against independent calculations. Clarify how filters affect displayed totals; don't silently change their meaning.
- Test production URL and public repository and Drive video in incognito. Confirm README lists all tools actually used; no fabricated usage or commits. Check source and screenshots for personal data/secrets. Verify deployment remains stable through evaluation.
- Proposed workflow: product plan → mandatory feature development → validation/QA → README/screenshots/video → final approval/submission. Keep brief and decision log updated; no claims of completed tests without evidence.

## 11. Current status and next action

- Official rules, problem statement, submission instructions reviewed and consolidated.
- User wishes to start a dedicated project and discuss strategy before implementation. No confirmed code, repo, hosting URL, video, slot choice or portal submission in the supplied context.
- Next action: verify track selection by tonight's deadline, then agree on user journey, features, calculation rules, architecture, and scope. Build only once the student approves the plan and can understand the implementation. Keep project work separate from unrelated projects.

## 12. Source inventory

- `Pasted markdown.md` — IAIB 2026 Terms & Conditions of Participation (Screening Round), clauses 1–17 and Annexures A–C.
- `6b1468b2b278bf9712b6f013.docx` — official MoneyWise problem statement, three pages, sections 1–11.
- Submission-portal text pasted by student: all three links, deadline, Google Drive Viewer requirement, final/view-only and incognito checks.
- Planning discussion, 13 December 2026 — recommendations and illustrative examples; not additional official requirements.
