import { test, expect } from '@playwright/test';

test('@smoke the home page shows the form', async ({ request }) => {
  const res = await request.get('/');
  expect(res.ok()).toBeTruthy();
  const html = await res.text();
  expect(html).toContain('Racha a conta');
  expect(html).toContain('data-testid="split"');
});

test('splitting R$ 100 among 4 with 10% tip shows R$ 27,50 each', async ({ request }) => {
  const html = await (await request.get('/split?total=100&people=4&tip=10')).text();
  expect(html).toContain('Cada pessoa paga R$ 27,50');
});

test('@issue-3 the result page shows the tip of the whole bill above the share', async ({ request }) => {
  const html = await (await request.get('/split?total=100&people=4&tip=10')).text();
  expect(html).toContain('Gorjeta: R$ 10,00');
  const tipAt = html.indexOf('Gorjeta: R$ 10,00');
  const shareAt = html.indexOf('Cada pessoa paga R$ 27,50');
  expect(shareAt).toBeGreaterThan(-1);
  expect(tipAt).toBeLessThan(shareAt);
});

test('@issue-3 the tip line keeps the cents of the bill', async ({ request }) => {
  const html = await (await request.get('/split?total=59.90&people=2&tip=10')).text();
  expect(html).toContain('Gorjeta: R$ 5,99');
});

test('@issue-3 with tip 0 the tip line shows R$ 0,00', async ({ request }) => {
  const html = await (await request.get('/split?total=100&people=4&tip=0')).text();
  expect(html).toContain('Gorjeta: R$ 0,00');
  expect(html).toContain('Cada pessoa paga R$ 25,00');
});

test('@issue-3 without a tip in the link the tip line shows R$ 0,00', async ({ request }) => {
  const html = await (await request.get('/split?total=100&people=4')).text();
  expect(html).toContain('Gorjeta: R$ 0,00');
  expect(html).toContain('Cada pessoa paga R$ 25,00');
});

test('an unknown page answers 404', async ({ request }) => {
  const res = await request.get('/nope');
  expect(res.status()).toBe(404);
});
