import test from 'node:test';
import assert from 'node:assert/strict';

import { tipCents, splitBill } from '../src/split.js';

test('tipCents rounds half a cent up', () => {
  assert.equal(tipCents(5, 10), 1);
});

test('tipCents rounds one and a half cents up to two', () => {
  assert.equal(tipCents(15, 10), 2);
});

test('splitBill gives a single cent to the first person only', () => {
  assert.deepEqual(splitBill(1, 3), { total: 1, tip: 0, perPerson: [1, 0, 0] });
});

test('splitBill keeps shares adding up on a large bill with a tip', () => {
  const { total, tip, perPerson } = splitBill(99999999, 7, 15);
  assert.equal(tip, 15000000);
  assert.equal(total, 114999999);
  assert.deepEqual(perPerson, [16428572, 16428572, 16428571, 16428571, 16428571, 16428571, 16428571]);
  assert.equal(perPerson.reduce((a, b) => a + b, 0), 114999999);
});
