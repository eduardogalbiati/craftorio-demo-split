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

test('splitting among 0 people asks for at least 1 person and shows no amount', async ({ request }) => {
  const html = await (await request.get('/split?total=100&people=0&tip=10')).text();
  expect(html).toContain('Informe quantas pessoas (pelo menos 1)');
  expect(html).toContain('href="/"');
  expect(html).not.toContain('Cada pessoa paga');
  expect(html).not.toContain('Infinity');
  expect(html).not.toContain('NaN');
});

for (const people of ['', '2.5', 'abc']) {
  test(`splitting among people="${people}" asks for at least 1 person`, async ({ request }) => {
    const html = await (await request.get(`/split?total=100&people=${people}&tip=10`)).text();
    expect(html).toContain('Informe quantas pessoas (pelo menos 1)');
    expect(html).not.toContain('Cada pessoa paga');
  });
}

test('an unknown page answers 404', async ({ request }) => {
  const res = await request.get('/nope');
  expect(res.status()).toBe(404);
});
