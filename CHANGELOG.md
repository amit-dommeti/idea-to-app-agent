# Idea-to-App Agent changelog

## 2026-12-27

- Fixed the [photography example](https://amit-dommeti.github.io/idea-to-app-agent/?tour=1) when proposal sharing and deposits both move out of scope. Set **Save a rate card** to three days and accept the suggested cut. The planner and exported brief now describe a pilot focused on quote speed and accuracy.

## 2026-12-20

- **Test the launch decision.** Added a mock pilot with five editable attempts. Change the third attempt from 4 minutes 59 seconds to 5 minutes and see why the recommendation changes. Export the fictional results with the plan. [Screenshot](docs/images/pilot-revise.jpg) · [Open demo](https://amit-dommeti.github.io/idea-to-app-agent/)
- **Editable launch plan.** Made feature estimates and scope editable, reserved time for validation and testing, and added a Markdown export of the reviewed plan. [`818218c2`](https://github.com/amit-dommeti/idea-to-app-agent/commit/818218c2606026a3b95ed129c05d8c48607b0297)
- **Reversible cuts.** Added a [day-nine example](https://amit-dommeti.github.io/idea-to-app-agent/?tour=1) with two ways to recover the day-seven pilot. Each choice explains what the builder can still test. Undo restores the previous scope. [`3ce37dcf`](https://github.com/amit-dommeti/idea-to-app-agent/commit/3ce37dcf63865dcc21e158abff300ff94de2c1be)

## 2026-04-10

- **First working flow.** Connected an idea form to a generation endpoint that returned a product summary, a feature list and a seven-day plan. [`775067b3`](https://github.com/amit-dommeti/idea-to-app-agent/commit/775067b3b464a55b84cddf898b925971dd0770a7) [`aa2c5ad2`](https://github.com/amit-dommeti/idea-to-app-agent/commit/aa2c5ad2911aa7a0ab63c98ff1c6fcc583907f3e)
- Added a local development server and deferred loading the generation client until needed. [`6a723fe0`](https://github.com/amit-dommeti/idea-to-app-agent/commit/6a723fe0a27ed8b0f85a5d204a1492bbdfdf1cc8) [`bd7d9e46`](https://github.com/amit-dommeti/idea-to-app-agent/commit/bd7d9e4628f4606ebc05a2ebe3cf33c3c7fef230)

## How the planner changed

**One source for the calendar.** A generated task list and a separately generated schedule could disagree. Now the selected features and their estimates determine the timeline and the exported brief.

**Protect the experiment.** An early rule saved two days by removing the quote calculator from a quoting app. Suggested cuts now preserve the first two priorities. Builders can still change those choices manually.

**Show what each day buys.** Deferring deposits preserves a test of proposal delivery. Deferring proposal sharing leaves room for a mock deposit and requires a manual handoff. Both plans fit the same week, but they answer different questions.

[Compare the two pilots](docs/SHOWCASE.md)
