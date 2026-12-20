# Deployment boundaries

## Sample-only hosting

Run `npm run build:demo` and publish the contents of `dist/` on a static host. All paths are relative. The sample uses a dedicated entry point for exploring the cost of deposits. The build excludes the generation client and server routes. No credential or package install is required.

## Hosted generation

The repository includes [a Vercel route](../api/generate.js) for `POST /api/generate`. A full deployment needs the repository root, its runtime dependencies, static files from `public/` and server-side environment configuration. Keep credentials out of static assets.

The endpoint accepts an idea in JSON, trims it and limits it to 1,600 characters. These checks do not control spending. Before enabling a paid key on a shared deployment, restrict endpoint access and set request limits and spending controls. This sample does not include accounts, metering or a rate limiter.

## Verification

1. With no key configured, load the sample, change an estimate and export the plan.
2. Confirm that a missing key produces a clear unavailable state for new ideas, while the current plan remains usable.
3. In a controlled environment with authorized access, try a fictional prompt and check that the response fits the brief, contains sensible effort estimates and proposes a measurable pilot.

The checked-in tests exercise the generation contract through a stub. A hosted deployment and a live model response require separate verification.
