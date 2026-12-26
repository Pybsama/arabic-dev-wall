import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
const dir = new URL('../developers/', import.meta.url);
const files = (await readdir(dir)).filter(f => f.endsWith('.json') && !f.startsWith('_')).sort();
let errors = [];
if (!files.length) errors.push('No developer cards found.');
for (const file of files) {
  let card;
  try { card = JSON.parse(await readFile(new URL(file, dir), 'utf8')); }
  catch (e) { errors.push(file + ': invalid JSON: ' + e.message); continue; }
  for (const k of ['name','username','country','role','quote']) if (!card[k] || typeof card[k] !== 'string') errors.push(file + ': missing string field ' + k);
  if (card.username && file !== card.username.toLowerCase() + '.json') errors.push(file + ': filename must be lowercase username.json');
  if (card.quote && card.quote.length > 120) errors.push(file + ': quote over 120 characters');
  if (!Array.isArray(card.stack) || !card.stack.length || card.stack.some(s => typeof s !== 'string')) errors.push(file + ': stack must be a non-empty string array');
  if (!card.links || typeof card.links !== 'object') errors.push(file + ': links object required');
  else for (const [k,v] of Object.entries(card.links)) { try { if (new URL(v).protocol !== 'https:') throw 0; } catch { errors.push(file + ': link ' + k + ' must be https'); } }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Validated ' + files.length + ' developer card(s): ' + files.join(', '));
