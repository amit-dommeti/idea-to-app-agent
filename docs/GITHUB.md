# Reviewing a change

The fastest way to understand a pull request is to reproduce one decision it changes. Describe the starting idea, the action and what should happen to the pilot.

| Area | Where to look | Check |
| --- | --- | --- |
| Scheduling and export | [plan.js](../public/plan.js) | The Markdown file and daily plan should agree after an edit. |
| Accessibility | [app.js](../public/app.js) and [index.html](../public/index.html) | Change an estimate with the keyboard. Focus should stay on that control. |
| Generation | [generate.js](../lib/generate.js) | A bad response must leave the last usable plan in place. Add a stub case before changing the contract. |
| Sample | [example.js](../public/example.js) | Check the proposed pilot, timeline and any affected examples in the README. |

Run `npm test` locally. Keep real prompts, personal exports and credentials out of test cases and screenshots. Use synthetic fixtures to reproduce a bug.
