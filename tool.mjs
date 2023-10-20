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

