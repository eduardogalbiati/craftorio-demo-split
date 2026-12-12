import { test } from 'node:test';
import assert from 'node:assert/strict';

// Loaded inside each test so the file runs before src/format.js exists.
const load = () => import('../src/format.js');

test('formatBRL separates thousands with a dot and cents with a comma', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(123456), 'R$ 1.234,56');
});

test('formatBRL shows an amount under one real with a leading zero', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(5), 'R$ 0,05');
});

test('formatBRL puts the minus sign before R$ for a negative amount', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(-250), '-R$ 2,50');
});

test('formatBRL shows zero as R$ 0,00', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(0), 'R$ 0,00');
});

test('formatBRL shows whole reais with ,00 and the last cent before a real', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(99), 'R$ 0,99');
  assert.equal(formatBRL(100), 'R$ 1,00');
});

test('formatBRL adds the thousands dot only from R$ 1.000,00 on', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(99999), 'R$ 999,99');
  assert.equal(formatBRL(100000), 'R$ 1.000,00');
});

test('formatBRL keeps the leading minus and zero for a negative amount under one real', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(-5), '-R$ 0,05');
});

test('formatBRL puts the minus before R$ on a negative amount with thousands', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(-123456), '-R$ 1.234,56');
});

test('formatBRL uses a dot for every thousands group', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(123456789), 'R$ 1.234.567,89');
});
