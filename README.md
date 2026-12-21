# Idea-to-App Agent

**If a feature costs two days, which two days will you give up?** Turn a rough idea into a first release, change the estimates and see when you could put it in front of a user.

[![A photographer’s quoting app scoped to five build days, with a pilot on day seven](docs/images/brief.jpg)](https://amit-dommeti.github.io/idea-to-app-agent/)

**[Try the two-day tradeoff](https://amit-dommeti.github.io/idea-to-app-agent/?tour=1)** · [Run locally](docs/SETUP.md) · [Product decisions](docs/SHOWCASE.md) · [Scheduling logic](public/plan.js) · [Tests](tests/planner.test.js) · [Architecture](docs/architecture.md) · [Changelog](CHANGELOG.md)

## Which feature would you cut?

A photographer wants to calculate a quote, share a proposal and collect a deposit. Together those features and a rate card push the pilot from day seven to day nine. [Open that decision](https://amit-dommeti.github.io/idea-to-app-agent/?tour=1) with no account, install or key.

1. Choose **Defer proposal sharing**. The pilot returns to day seven. The photographer can try a mock deposit, but must hand off the quote manually.
2. Select **Undo**, then **Defer deposits**. The same deadline now buys a test of quote speed and PDF delivery. Payment intent remains an open question.
3. **Export brief** saves the selected scope, deferred work, revised timeline and pilot implications as Markdown.

[![The same two days can buy a mock payment test or a proposal delivery test. The sample offers both cuts before making a change.](docs/images/scope-cuts.jpg)](https://amit-dommeti.github.io/idea-to-app-agent/?tour=1)

To start with the original five-day scope, open the [baseline](https://amit-dommeti.github.io/idea-to-app-agent/). To try your own ideas, run `npm start` with Node 22 or newer and follow the [generation setup](docs/SETUP.md#optional-generation).

## Try the pilot rule

In the [sample](https://amit-dommeti.github.io/idea-to-app-agent/), choose **Run mock pilot**. Change attempt 3 from 4m 59s to 5m 00s. Only two of five now pass, so the recommendation flips to **Revise**. Clear the math fix on attempt 5 to reach three again.

The exported brief labels these attempts as fictional. Editing scope or estimates clears the simulation so results stay tied to the plan you tested.

## Why I built it this way

The first version produced a list of features, a suggested stack and a week of tasks. The list and calendar could disagree. I wanted a founder to see the cost of changing their mind before writing code.

| Decision | Reason | Limitation |
| --- | --- | --- |
| Ask a model for a ranked shortlist and a pilot | A first draft gives the builder something concrete to challenge. | Effort and targets are hypotheses. A model cannot validate demand. |
| Calculate the calendar locally | Every edit updates the same plan that gets exported. | One builder, whole days and no parallel work. Dependencies still need human review. |
| Make each cut reversible | A founder can compare two plausible pilots before committing to a scope. | Suggestions protect the first two ranked features. Pilot explanations are hand-written for the sample. |

## Under the hood

The [local server](server.js) and hosted [API handler](api/generate.js) share one [generation contract](lib/generate.js). OpenAI returns structured suggestions. The browser runs the sizing rules and exports the reviewed brief without another model call. The hand-written [example](public/example.js) uses those same rules.

Run `npm test` for deterministic checks across all 1,024 combinations of sample selection and effort, invalid inputs, malformed model output and Markdown export. These tests use a stub provider. They cover the planning mechanics, leaving the quality of live recommendations as a separate evaluation.

[Enable generation](docs/SETUP.md#optional-generation) · [Deployment boundaries](docs/DEPLOY.md) · [Contribution guide](docs/GITHUB.md) · [MIT license](LICENSE)
