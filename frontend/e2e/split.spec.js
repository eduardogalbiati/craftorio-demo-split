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

// The tip field of the home page: the <input> tag that carries data-testid="tip".
const tipInput = (html) => (html.match(/<input[^>]*data-testid="tip"[^>]*>/) || [''])[0];

test('@issue-15 the "Voltar" link of the result page keeps the tip used', async ({ request }) => {
  const html = await (await request.get('/split?total=100&people=4&tip=15')).text();
  expect(html).toContain('Cada pessoa paga R$ 28,75');
  expect(html).toContain('href="/?tip=15"');
});

test('@issue-15 the home page with ?tip=15 prefills the tip field with 15', async ({ request }) => {
  const html = await (await request.get('/?tip=15')).text();
  const input = tipInput(html);
  expect(input).toContain('value="15"');
  expect(input).not.toContain('value="10"');
});

test('@issue-15 the home page without a tip in the link prefills the tip field with 10', async ({ request }) => {
  const html = await (await request.get('/')).text();
  expect(tipInput(html)).toContain('value="10"');
});

test('@issue-15 following the "Voltar" link brings back the tip used', async ({ request }) => {
  const result = await (await request.get('/split?total=100&people=4&tip=15')).text();
  const back = (result.match(/<a href="([^"]*)">Voltar<\/a>/) || [])[1];
  expect(back).toBe('/?tip=15');
  const home = await (await request.get(back)).text();
  expect(tipInput(home)).toContain('value="15"');
});

test('@issue-15 a tip with markup in the link is not injected into the home page', async ({ request }) => {
  const html = await (await request.get('/?tip=%22%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E')).text();
  expect(html).not.toContain('<script>');
});

test('@issue-15 a tip of 0 is kept in the "Voltar" link and prefills the field with 0', async ({ request }) => {
  const result = await (await request.get('/split?total=100&people=4&tip=0')).text();
  expect(result).toContain('href="/?tip=0"');
  const home = await (await request.get('/?tip=0')).text();
  expect(tipInput(home)).toContain('value="0"');
});

test('@issue-15 a decimal tip is kept in the "Voltar" link and prefills the field', async ({ request }) => {
  const result = await (await request.get('/split?total=100&people=4&tip=12.5')).text();
  expect(result).toContain('href="/?tip=12.5"');
  const home = await (await request.get('/?tip=12.5')).text();
  expect(tipInput(home)).toContain('value="12.5"');
});

for (const tip of ['abc', '-5', '%22%3E%3Cscript%3E']) {
  test(`@issue-15 the home page with tip="${tip}" falls back to 10`, async ({ request }) => {
    const html = await (await request.get(`/?tip=${tip}`)).text();
    expect(tipInput(html)).toContain('value="10"');
  });
}

for (const query of ['total=100&people=4', 'total=100&people=4&tip=abc', 'total=100&people=4&tip=-5']) {
  test(`@issue-15 the "Voltar" link of /split?${query} goes to the plain home page`, async ({ request }) => {
    const html = await (await request.get(`/split?${query}`)).text();
    expect(html).toContain('<a href="/">Voltar</a>');
  });
}

test('an unknown page answers 404', async ({ request }) => {
  const res = await request.get('/nope');
  expect(res.status()).toBe(404);
});
