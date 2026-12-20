# Local setup

Use Node.js 22 or newer. Run these commands from the directory containing `package.json`.

```sh
npm test
npm start
```

Open [127.0.0.1 on port 3000](http://127.0.0.1:3000). The sample and tests use built-in Node and browser features. Both work without installing the optional generation client.

## Explore the sample

- Select a feature to include it. Clear the selection to defer it. Change an estimate using the menu beside the feature.
- If the pilot slips, choose a suggested cut to apply it. **Undo** restores the original selection and estimates until your next edit. In the static [guided example](https://amit-dommeti.github.io/idea-to-app-agent/?tour=1), deposits are already included.
- Open **Daily plan** to inspect how the change affects dates. Hovering over a day in the strip shows its task.
- **Export brief** saves the displayed plan to a Markdown file. Changes to the idea field affect the brief only after generation succeeds.
- **Reset sample** restores the original scenario. Resetting or reloading discards the current edits.

## Optional generation

Install the runtime dependencies and make a local configuration file if you do not have one yet.

```sh
npm install --omit=dev
cp -n .env.example .env
```

Set `OPENAI_API_KEY` in `.env` on the server and restart `npm start`. Edit the sample idea and select **Generate brief**. The server sends your text to OpenAI and uses the configured account’s API allowance. Use fictional or nonconfidential material. A successful response replaces the current plan. Export changes first if you want to keep them.

The starting sample is hand-written. Generating its unchanged text reloads the sample without calling the API.

## If something fails

| Symptom | Check |
| --- | --- |
| Port 3000 is busy | Run `PORT=3100 npm start` on macOS or Linux and open port 3100 instead. |
| Generation unavailable | The static preview has no backend. Run the Node server with the key configured. |
| A draft cannot be created | Check that dependencies are installed and the server account has API access. The last usable brief stays available. |
