// The pages of the bill splitter, rendered on the server as plain HTML.

const money = (cents) => `R$ ${(cents / 100).toFixed(2).replace('.', ',')}`;

const layout = (body) => `<!doctype html>
<html lang="pt-BR">
<head><meta charset="utf-8"><title>Racha a conta</title></head>
<body>
<h1>Racha a conta</h1>
${body}
</body>
</html>`;

// The tip comes from the link and goes back into the HTML: only a plain number gets through.
const validTip = (tip) => {
  const value = String(tip ?? '').trim();
  return /^\d+(\.\d+)?$/.test(value) ? value : null;
};

export function homePage({ tip } = {}) {
  return layout(`<form action="/split" method="get">
  <label>Total <input name="total" data-testid="total"></label>
  <label>Pessoas <input name="people" data-testid="people"></label>
  <label>Gorjeta (%) <input name="tip" data-testid="tip" value="${validTip(tip) ?? '10'}"></label>
  <button type="submit" data-testid="split">Dividir</button>
</form>`);
}

export function resultPage({ total, people, tip }) {
  // Dividing by 0, empty or a fraction of a person gives Infinity or NaN: ask again instead.
  if (!/^\d+$/.test(String(people ?? '').trim()) || Number(people) < 1) {
    return layout(`<p data-testid="error">Informe quantas pessoas (pelo menos 1)</p>
<p><a href="/">Voltar</a></p>`);
  }
  const totalCents = Math.round(Number(total) * 100);
  const tipAmount = Math.round((totalCents * Number(tip || 0)) / 100);
  const withTip = totalCents + tipAmount;
  const each = Math.round(withTip / Number(people));
  const backTip = validTip(tip);
  return layout(`<p data-testid="tip">Gorjeta: ${money(tipAmount)}</p>
<p data-testid="each">Cada pessoa paga ${money(each)}</p>
<p><a href="${backTip ? `/?tip=${backTip}` : '/'}">Voltar</a></p>`);
}
