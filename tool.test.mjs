import assert from 'node:assert/strict';
import { parse, index } from './tool.mjs';

assert.equal(index(parse('11B\t2\tHP5\tbench')), '11B / 2 | HP5 | bench');
assert.throws(() => parse('11B\t0\tHP5\tbench'));
