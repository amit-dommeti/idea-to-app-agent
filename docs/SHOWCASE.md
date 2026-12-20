# From a feature list to a decision

A freelancer asks for a quote tool, calendar sync, invoicing and deposits. A list of all four sounds useful. It leaves a more important question open. Would the freelancer trust a quote the tool calculated?

## What changed

The [original app](https://github.com/amit-dommeti/idea-to-app-agent/tree/d41079f0f67a67cbe358262191f036cb0c2c9343) asked the model for both a feature list and a seven-day build plan. The results were read-only. Revising a feature meant interpreting two different pieces of text or requesting another draft.

The current version separates three decisions.

- **What to try.** Start with a narrow user, an assumption and a proposed pilot. A hand-written example makes this workflow available before configuring any service.
- **What fits.** Scan the ranked ideas once. Keep a feature if it fits in the remaining five build days. A smaller, lower-ranked task can fill a gap. Every skipped item remains visible. Edits never deselect another item automatically.
- **What to take away.** Export the edited plan as text, including cuts and overruns. A colleague can review the choices without running the app.

## A bug that exposed a product assumption

In the first pass, adding a two-day deposit feature triggered a suggestion to remove the first two-day item. That was the quote calculator. The timeline still fit, but the product could no longer price a shoot.

The revised rule protects the first two ranked features when suggesting cuts. It checks combinations of the remaining selected features, favors deferring lower-ranked work, and shows at most two options. It rejects any option that would remove an unnecessary feature. If the first two features alone exceed capacity, the planner asks the builder to narrow scope or move the pilot. People can still override the ranking manually.

## Two ways to spend the same week

[Try both versions in the demo](https://amit-dommeti.github.io/idea-to-app-agent/?tour=1).

| Build days | Pricing pilot | Payment pilot |
| --- | --- | --- |
| 2 | Save a rate card | Save a rate card |
| 3–4 | Calculate a quote | Calculate a quote |
| 5–6 | Share a proposal | Collect a deposit |

Both plans fit the calendar. The pricing pilot measures how quickly someone gets a quote ready for a client. The payment pilot needs a manual handoff. Timing the full handoff would confound the pricing test, so the sample recommends timing the pricing step separately.

## From advice to action

A recommendation still asked the builder to hunt down each checkbox and remember which estimates to restore. The next iteration makes each recommended cut a button. Its label shows the time recovered. The built-in example previews a consequence before the click, and the exported brief records it afterward.

**Undo** restores the exact feature selections and estimates before the cut. It lasts until the next edit. Reverting a stale snapshot could erase later decisions, so the app clears it after a manual change, reset or new brief.

Model-generated plans get the same calendar, reversible cuts and export. The pilot notes are specific to the photography example. The planner does not attempt to infer dependencies for an unfamiliar product. It matches cuts by ranked position because two generated items can have the same name.

## How I would evaluate it

Give builders the same feature request and a fixed deadline. Compare the original list with the editable planner. Ask each person to add deposits, preserve the pilot date and explain what they would cut.

Record whether the exported scope fits, whether the builder names the cut, and whether the pilot is still executable. A shorter planning session would be a poor outcome if more people accidentally removed a prerequisite. These are proposed measures, with no user-study results claimed.
