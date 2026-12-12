import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCents, tipCents, splitBill } from '../src/split.js';

test('toCents rounds reais to whole cents', () => {
  assert.equal(toCents(12.5), 1250);
  assert.equal(toCents('0.1'), 10);
});

test('toCents refuses a value that is not a number (#8)', () => {
  assert.throws(() => toCents('abc'), { name: 'TypeError', message: 'not a number: abc' });
});

test('toCents keeps an empty value as 0 (#8)', () => {
  assert.equal(toCents(''), 0);
});

test('tipCents is a percentage of the total', () => {
  assert.equal(tipCents(10000, 10), 1000);
  assert.equal(tipCents(999, 10), 100);
});

test('tipCents refuses a negative percentage (#7)', () => {
  assert.throws(() => tipCents(10000, -10), { name: 'RangeError', message: 'percent must be 0 or more' });
});

test('splitBill splits an even bill in equal shares', () => {
  assert.deepEqual(splitBill(10000, 4), { total: 10000, tip: 0, perPerson: [2500, 2500, 2500, 2500] });
});

test('splitBill adds the tip before splitting', () => {
  assert.deepEqual(splitBill(10000, 2, 10), { total: 11000, tip: 1000, perPerson: [5500, 5500] });
});

test('splitBill gives the remainder cents to the first people (#1)', () => {
  assert.deepEqual(splitBill(10000, 3).perPerson, [3334, 3333, 3333]);
  assert.deepEqual(splitBill(100, 7).perPerson, [15, 15, 14, 14, 14, 14, 14]);
});

test('splitBill shares always add up to the total (#1)', () => {
  for (const [cents, people, percent] of [[10000, 3, 0], [100, 7, 0], [999, 4, 10], [1, 3, 0]]) {
    const { total, perPerson } = splitBill(cents, people, percent);
    assert.equal(perPerson.reduce((sum, share) => sum + share, 0), total);
  }
});

test('splitBill refuses zero people', () => {
  assert.throws(() => splitBill(1000, 0), /at least 1/);
});
