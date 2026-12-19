# M7.2 participant feedback audit

The observations came from the participant’s M7.2 brief. The audit used the fictional M7.1 profile on local production builds. Status reflects engineering and heuristic review. Participant acceptance of every row is pending.

| ID | Cause reproduced or observed | Change and evidence | Residual acceptance |
|---|---|---|---|
| UX-01 | M7.1 amount entry depended on the browser’s decimal keyboard. | The app keypad handles rupee amounts, decimal correction and backspace. Keyboard fallback and exact 3,051 paise persistence checked in both engines. | Check touch selection, native keyboard and switching on a real phone. |
| UX-02 | Optional details expanded separately from text focus. | Opening Note & label focuses the inline note and hides the amount keypad. Keyboard check in m72. | Check actual keyboard and screen-reader behaviour on phone. |
| UX-03 | Native option lists used platform appearance. F’s nested Escape also opened Discard changes. | Shared themed choices with current selection, search for long lists and keyboard options. Escape now closes only the active sheet and preserves the draft. | Native date picker stays. Verify assistive controls on device. |
| UX-04 | Entries exposed categories and notes without a distinct name. | Optional name falls back to the category. Name, wallet, category and label save together and name is searchable. | Confirm that “Name (optional)” matches the participant’s handwritten intent. |
| UX-05 | Goal showed numbers with less connection to the named ambition. | Illustrated progress, gap, deadline and contextual saving action. The reached state leads to completion. | Check whether the student understands saved versus spent. |
| UX-06 | Home’s goal competed with the main balance and purchase shortcut. | The balance leads and the goal shows a recognizable illustration and gap in the first mobile viewport. Goal action follows the status. | At 390 × 844 the full goal action is below the fold. Check whether it is found unassisted. |
| UX-07 | Reaching the target lacked a completion action. | Confirm completion after reaching target. Reload preserves the snapshot and protected amount. | Check understanding that completion keeps the money protected. |
| UX-08 | No collection or retained completion snapshot. | My goals and My progress show completed goals. An explicit release changes protection while keeping the achievement amount. | Check discovery from Plan and Review after the first completion. |
| UX-09 | Major awards used compact notices. | Centre celebration rises from below with a local SVG emblem, ring and clear continuation. Static equivalent tested. | Check motion comfort, reading time and performance on a phone. |
| UX-10 | Sticky navigation and vertical route translation caused displacement. | Fixed mobile rail, pre-paint positioning and fade. Both directions and Back/Forward checked at 390 and 1440. | Verify after keyboard close and in installed mode. |
| UX-11 | Spending plan listed multiple assumptions with the outcome. | Available money and per-day estimate lead. Unpaid costs, protected savings and the edit action share one view. Scenario details have separate entry points. | Check that a student with irregular allowance finds the edit action. |
| UX-12 | Some default surfaces required interpretation of formulas and repeated amounts. | Forecast endpoints, Grow interactive values and labelled spending bars expose outcomes. Spending plan is shorter. | Goals, settings and some Grow lessons still require reading. |
| UX-13 | Successful transactions and previews gave few relevant next steps. | Income offers an optional savings action. A paid cost can be explicitly confirmed. Purchase warnings link to plans, goals or debts. Review links to one next action. | Check voluntary use of transient suggestions and long cross-feature journeys. |
| UX-14 | Guidance changed little with the student’s immediate situation. | Deterministic next steps use known balances, goal, costs, repayments and spending limits. | Uses stated goals and planning preferences. No additional objective questionnaire. Test comprehension and relevance with student. |

The [gallery](qa/m72/index.html), [logic fixtures](M72_FINANCIAL_AUDIT.md) and [browser case list](qa/m72/regression.csv) provide reproduction evidence.
