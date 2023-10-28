import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';

export function parse(text) {
  return text.trim().split(/\r?\n/).filter(Boolean).map(line => {
    const [sleeve, number, stock, note, ...extra] = line.split('\t');
    const frame = Number(number);
    if (!sleeve || !number || !Number.isSafeInteger(frame) || frame < 1 || !stock || !note || extra.length) {
      throw new Error('Expected sleeve, positive frame, stock and note');
    }
    return { sleeve, frame, stock, note };
  });
}

export function index(records) {
  return [...records].sort((a, b) => a.sleeve.localeCompare(b.sleeve) || a.frame - b.frame)
    .map(item => item.sleeve + ' / ' + item.frame + ' | ' + item.stock + ' | ' + item.note).join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(index(parse(readFileSync(process.argv[2], 'utf8'))));
}
