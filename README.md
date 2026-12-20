# Idea-to-App Agent

**If a feature costs two days, which two days will you give up?** Turn a rough idea into a first release, change the estimates and see when you could put it in front of a user.

[![A photographer’s quoting app scoped to five build days, with a pilot on day seven](docs/images/brief.jpg)](https://amit-dommeti.github.io/idea-to-app-agent/)

**[Try the interactive demo](https://amit-dommeti.github.io/idea-to-app-agent/)** · [Run locally](docs/SETUP.md) · [Product decisions](docs/SHOWCASE.md) · [Scheduling logic](public/plan.js) · [Tests](tests/planner.test.js)

## Try one tradeoff

Open the [demo](https://amit-dommeti.github.io/idea-to-app-agent/) or run `npm start` with Node 22 or newer and open [the planner](http://127.0.0.1:3000). The built-in example requires no install, account or key.

1. A photographer wants quotes, calendars and deposits. The first release budgets five days for pricing and sharing proposals. Day one checks the assumption and day seven tests the result.
2. Select **Collect a deposit**. The pilot slips to day nine. The planner offers two cuts that preserve the rate card and calculator. Uncheck **Share a proposal** to get back to day seven.
3. **Export brief** downloads a Markdown file with the selected scope, deferred work, revised schedule and proposed pilot. The two versions fit the same budget. Which one still lets the photographer test a quote with a client?

## Why I built it this way

The first version produced a list of features, a suggested stack and a week of tasks. The list and calendar could disagree. I wanted a founder to see the cost of changing their mind before writing code.

| Decision | Reason | Limitation |
| --- | --- | --- |
| Ask a model for a ranked shortlist and a pilot | A first draft gives the builder something concrete to challenge. | Effort and targets are hypotheses. A model cannot validate demand. |
| Calculate the calendar locally | Every edit updates the same plan that gets exported. | One builder, whole days and no parallel work. Dependencies still need human review. |
| Show the overrun | A deadline can move, but a feature should never disappear without the builder seeing it. | Suggestions protect the first two ranked features. Only the builder can judge whether that ranking is right. |

## Under the hood

The [local server](server.js) and hosted [API handler](api/generate.js) share one [generation contract](lib/generate.js). OpenAI returns structured suggestions. The browser runs the sizing rules and exports the reviewed brief without another model call. The hand-written [example](public/example.js) uses those same rules.

Run `npm test` for deterministic checks across all 1,024 combinations of sample selection and effort, invalid inputs, malformed model output and Markdown export. These tests use a stub provider. They cover the planning mechanics, leaving the quality of live recommendations as a separate evaluation.

[Enable generation](docs/SETUP.md#optional-generation) · [Deployment boundaries](docs/DEPLOY.md) · [Contribution guide](docs/GITHUB.md) · [MIT license](LICENSE)
