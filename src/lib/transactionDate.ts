function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/**
 * If the transaction date falls within the last 7 calendar days (including today), show weekday name; otherwise full date.
 */
export function formatTransactionListDate(transactionDate: Date, now: Date): string {
  const t0 = startOfDay(now).getTime();
  const t1 = startOfDay(transactionDate).getTime();
  const diffDays = Math.round((t0 - t1) / 86400000);
  if (diffDays >= 0 && diffDays <= 6) {
    return transactionDate.toLocaleDateString('en-US', { weekday: 'long' });
  }
  return transactionDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDetailDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
