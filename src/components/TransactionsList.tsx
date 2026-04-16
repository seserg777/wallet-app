import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Transaction } from '../types';
import { formatMoney, formatSignedAmount } from '../lib/money';
import { formatTransactionListDate } from '../lib/transactionDate';
import {
  getDailyPointsForDate,
  formatPoints,
} from '../lib/dailyPoints';
import { darkBackgroundForId, iconForTransactionId } from '../lib/iconStyle';

const CARD_LIMIT = 1500;

function sortLatest(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort(
    (a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime(),
  );
}

export function TransactionsList({ data }: { data: Transaction[] }) {
  const [balance] = useState(() =>
    Math.floor(Math.random() * (CARD_LIMIT)),
  );
  const available = CARD_LIMIT - balance;
  const now = useMemo(() => new Date(), []);
  const dailyPoints = useMemo(() => getDailyPointsForDate(now), [now]);
  const pointsLabel = useMemo(
    () => formatPoints(dailyPoints),
    [dailyPoints],
  );

  const latest = useMemo(
    () => sortLatest(data).slice(0, 10),
    [data],
  );

  const statusMonth = useMemo(
    () => now.toLocaleString('en-US', { month: 'long' }),
    [now],
  );

  return (
    <div className="wallet-page">
      <header className="wallet-header">
        <h1 className="wallet-title">Wallet</h1>
      </header>

      <div className="wallet-tiles">
        <section className="card card-balance" aria-label="Card balance">
          <p className="card-label">Card Balance</p>
          <p className="card-amount">{formatMoney(balance)}</p>
          <p className="card-meta">{formatMoney(available)} Available</p>
        </section>

        <section className="card card-points" aria-label="Daily points">
          <p className="points-label">Daily Points</p>
          <p className="points-value">{pointsLabel}</p>
        </section>

        <section className="card card-status" aria-label="Payment status">
          <p className="status-title">No Payment Due</p>
          <p className="status-desc">
            You&apos;ve paid your {statusMonth} balance.
          </p>
          <div className="status-check" aria-hidden="true">
            ✓
          </div>
        </section>
      </div>

      <section className="transactions-section" aria-label="Latest transactions">
        <h2 className="section-title">Latest Transactions</h2>
        <ul className="transaction-list">
          {latest.map((tx) => (
            <li key={tx.id}>
              <TransactionRow transaction={tx} now={now} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function TransactionRow({
  transaction,
  now,
}: {
  transaction: Transaction;
  now: Date;
}) {
  const txDate = new Date(transaction.dateISO);
  const dateStr = formatTransactionListDate(txDate, now);
  const { text: amountText } = formatSignedAmount(
    transaction.type,
    transaction.amount,
  );
  const icon = iconForTransactionId(transaction.id);
  const bg = darkBackgroundForId(transaction.id);

  const descParts: string[] = [];
  if (transaction.pending) {
    descParts.push('Pending');
  }
  descParts.push(transaction.description);

  const metaParts: string[] = [];
  if (transaction.authorizedUserName) {
    metaParts.push(transaction.authorizedUserName);
  }
  metaParts.push(dateStr);

  return (
    <Link className="transaction-row" to={`/transaction/${transaction.id}`}>
      <span className="transaction-icon-wrap" style={{ background: bg }}>
        <FontAwesomeIcon icon={icon} className="transaction-icon" />
      </span>
      <span className="transaction-body">
        <span className="transaction-name">{transaction.merchantName}</span>
        <span className="transaction-desc">{descParts.join(' · ')}</span>
        <span className="transaction-meta">{metaParts.join(' · ')}</span>
      </span>
      <span className="transaction-right">
        <span className="transaction-amount-stack">
          <span className="transaction-amount-row">
            <span className="transaction-amount">{amountText}</span>
            <FontAwesomeIcon icon={faChevronRight} className="chevron" />
          </span>
          {transaction.cashbackPercent != null && (
            <span className="cashback-pill">
              {transaction.cashbackPercent}%
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}
