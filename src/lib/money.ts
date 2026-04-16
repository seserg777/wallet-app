const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatMoney(amount: number): string {
  return usd.format(amount);
}

export function formatSignedAmount(
  type: 'Payment' | 'Credit',
  amount: number,
): { text: string; positive: boolean } {
  if (type === 'Payment') {
    return { text: `+${usd.format(amount)}`, positive: true };
  }
  return { text: usd.format(amount), positive: false };
}
