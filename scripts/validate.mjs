import { readdir, readFile } from 'node:fs/promises';
const dir = new URL('../developers/', import.meta.url);
const files = (await readdir(dir)).filter(f => f.endsWith('.json') && !f.startsWith('_')).sort();
const errors = [];
if (!files.length) errors.push('No developer cards found.');
const isHttps = v => { try { return new URL(v).protocol === 'https:'; } catch { return false; } };
for (const file of files) {
  let card;
  try { card = JSON.parse(await readFile(new URL(file, dir), 'utf8')); }
  catch (e) { errors.push(file + ': invalid JSON: ' + e.message); continue; }
  for (const k of ['name', 'country', 'github']) if (!card[k] || typeof card[k] !== 'string') errors.push(file + ': missing string field ' + k);
  if (card.github && file !== card.github.toLowerCase() + '.json') errors.push(file + ': filename must be lowercase <github>.json');
  if (!Array.isArray(card.stack) || card.stack.length < 1 || card.stack.length > 8 || card.stack.some(s => typeof s !== 'string')) errors.push(file + ': stack must be 1-8 strings');
  if (card.tagline && (typeof card.tagline !== 'string' || card.tagline.length > 120)) errors.push(file + ': tagline must be at most 120 characters');
  for (const k of ['portfolio', 'twitter', 'linkedin']) if (card[k] && !isHttps(card[k])) errors.push(file + ': ' + k + ' must be https');
  if ('lookingForWork' in card && typeof card.lookingForWork !== 'boolean') errors.push(file + ': lookingForWork must be boolean');
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Validated ' + files.length + ' developer card(s): ' + files.join(', '));
