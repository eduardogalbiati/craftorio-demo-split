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

test('formatBRL uses a dot for every thousands group', async () => {
  const { formatBRL } = await load();
  assert.equal(formatBRL(123456789), 'R$ 1.234.567,89');
});
