# Idea-to-App Agent architecture

**Why did the pilot slip from day seven to day nine?** A model can propose features and effort. A single scheduling function calculates the cost of each choice, including the dates in the downloaded brief.

[Try the two-day tradeoff](https://amit-dommeti.github.io/idea-to-app-agent/?tour=1) · [Deployment boundaries](DEPLOY.md) · [Project overview](../README.md)

## The planner runs in the browser

```mermaid
flowchart TD
    Brief["Sample or validated brief"] --> Scope["Selected features and effort"]
    Scope --> Schedule["Build calendar for one developer"]
    Schedule --> View["Days used and pilot date"]
    Schedule -->|Over five build days| Cuts["Find up to two ways to defer work"]
    Cuts -->|Apply or undo| Scope
    Scope -->|Sample only| Pilot["Score five fictional attempts"]
    Schedule --> Export["Download Markdown brief"]
    Pilot -->|If run| Export
    classDef input fill:#e5efff,stroke:#436999,color:#153453
    classDef result fill:#e0f5ea,stroke:#35745b,color:#153f30
    class Brief,Scope input
    class View,Export result
```

GitHub Pages starts from a [handwritten brief](../public/example.js). The [static build](../scripts/build-demo.js) replaces the generation form handler with [sample controls](../public/demo.js). Adding deposits uses the same controls as a manual scope edit. The public demo makes no model requests.

- **Schedule.** The [planner](../public/plan.js) selects features in rank order as they fit. Day one checks assumptions. Five build days follow, with unused days held as buffer. Seven days of selected work move testing to day nine.
- **Cut or undo.** The planner enumerates combinations beyond the first two ranked features. Each suggestion frees enough time without unnecessary cuts. The [editor](../public/app.js) keeps one undo snapshot until the next manual edit or new plan.
- **Test and export.** The [mock pilot](../public/pilot.js) requires the sample's rate card and calculator. Three of five attempts must each finish under five minutes without a math correction. Changing scope or effort clears those results. Export recalculates the reviewed timeline and labels any included simulation as fictional.

## Optional generation for a new idea

```mermaid
flowchart TD
    Client["Browser sends idea text"] -->|POST| Route["Shared generation endpoint"]
    Route --> Gate["Validate request and server key"]
    Gate -->|Ready| Model["OpenAI Responses API"]
    Model -->|Structured proposal| Check["Validate brief and size the shortlist"]
    Check -->|Names and effort| Browser["Browser validates and opens the planner"]
    Gate -->|Invalid or unavailable| Keep["Keep the previous plan editable"]
    Check -->|Invalid brief| Keep
    Model -->|Request failure| Keep
    classDef local fill:#e5efff,stroke:#436999,color:#153453
    classDef external fill:#fff0d6,stroke:#a77027,color:#633a0b
    classDef result fill:#e0f5ea,stroke:#35745b,color:#153f30
    class Client,Browser local
    class Model external
    class Keep result
```

The [local Node server](../server.js) and Vercel use the same [request handler](../api/generate.js). The [generation service](../lib/generate.js) accepts a trimmed idea of 1–1,600 characters and keeps the key on the server. The [browser](../public/generate.js) reconstructs the feature list and checks it before replacing the current plan. Edits and downloads need no further API call.

The endpoint ships without accounts, rate limits or spending controls. See the [hosting checklist](DEPLOY.md) before enabling a paid key on a shared deployment.

## Verify

Run `npm test` and `npm run build:demo` from the repository root. The [planner tests](../tests/planner.test.js) enumerate 1,024 sample configurations and use a stub for generation. The [pilot tests](../tests/pilot.test.js) check the exact five-minute cutoff.
