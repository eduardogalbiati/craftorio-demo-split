// Money formatting: shows amounts in cents the Brazilian way (R$ 1.234,56).

/** Formats whole cents as reais: 123456 -> "R$ 1.234,56", -250 -> "-R$ 2,50". */
export function formatBRL(cents) {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  const reais = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const rest = String(abs % 100).padStart(2, '0');
  return `${sign}R$ ${reais},${rest}`;
}
