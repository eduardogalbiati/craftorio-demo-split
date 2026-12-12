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

test('an unknown page answers 404', async ({ request }) => {
  const res = await request.get('/nope');
  expect(res.status()).toBe(404);
});
