import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCents, tipCents, splitBill } from '../src/split.js';

test('toCents rounds reais to whole cents', () => {
  assert.equal(toCents(12.5), 1250);
  assert.equal(toCents('0.1'), 10);
});

test('tipCents is a percentage of the total', () => {
  assert.equal(tipCents(10000, 10), 1000);
  assert.equal(tipCents(999, 10), 100);
});

test('splitBill splits an even bill in equal shares', () => {
  assert.deepEqual(splitBill(10000, 4), { total: 10000, tip: 0, perPerson: [2500, 2500, 2500, 2500] });
});

test('splitBill adds the tip before splitting', () => {
  assert.deepEqual(splitBill(10000, 2, 10), { total: 11000, tip: 1000, perPerson: [5500, 5500] });
});

test('splitBill refuses zero people', () => {
  assert.throws(() => splitBill(1000, 0), /at least 1/);
});
