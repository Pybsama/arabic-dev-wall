import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
const src = new URL('../developers/', import.meta.url);
const out = new URL('../site/developers/', import.meta.url);
await mkdir(out, { recursive: true });
const files = (await readdir(src)).filter(f => f.endsWith('.json') && !f.startsWith('_')).sort();
for (const f of files) await writeFile(new URL(f, out), await readFile(new URL(f, src)));
await writeFile(new URL('index.json', out), JSON.stringify(files, null, 2) + '\n');
console.log('Built site data for ' + files.length + ' card(s).');
