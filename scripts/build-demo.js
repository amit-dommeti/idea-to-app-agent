import {mkdir, readFile, copyFile, writeFile} from 'node:fs/promises';

// Use an explicit allowlist so the demo never ships a provider or server config.
await mkdir('dist', {recursive:true});
for (const file of ['app.js','demo.js','example.js','plan.js','pilot.js','styles.css']) {
  await copyFile('public/' + file, 'dist/' + file);
}
const page = await readFile('public/index.html','utf8');
if (!page.includes('src="./generate.js"')) throw new Error('Unexpected entry point');
await writeFile('dist/index.html', page
  .replace('src="./generate.js"','src="./demo.js"')
  .replace('Generate brief', 'Try adding deposits')
  .replace(/<p id="privacy">.*?<\/p>/,'<p id="privacy">The sample runs entirely in your browser.</p>')
);
