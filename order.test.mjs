import assert from 'node:assert/strict';
import { index, parse } from './tool.mjs';
const entries = index(parse('11B\t10\tHP5\tarch\n11B\t2\tHP5\tbench')).split('\n');
assert.match(entries[0], /11B \/ 2/);
