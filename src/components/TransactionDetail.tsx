import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { Link, Navigate, useParams } from 'react-router-dom';
import type { Transaction } from '../types';
import { formatMoney, formatSignedAmount } from '../lib/money';
import { formatDetailDateTime } from '../lib/transactionDate';

export function TransactionDetail({ data }: { data: Transaction[] }) {
  const { id } = useParams<{ id: string }>();
  const tx = data.find((t) => t.id === id);

  if (!id || !tx) {
    return <Navigate to="/" replace />;
  }

  const { text: amountText } = formatSignedAmount(tx.type, tx.amount);

  return (
    <div className="wallet-page detail-page">
      <header className="detail-header">
        <Link to="/" className="back-link" aria-label="Back to transactions">
          <FontAwesomeIcon icon={faArrowLeft} />
        </Link>
        <h1 className="detail-heading">Transaction</h1>
      </header>

      <div className="detail-hero">
        <p className="detail-amount">{amountText}</p>
        <p className="detail-merchant">{tx.merchantName}</p>
        <p className="detail-datetime">{formatDetailDateTime(tx.dateISO)}</p>
      </div>

      <section className="detail-card" aria-label="Transaction details">
        <div className="detail-card-top">
          <p className="detail-status-line">
            Status: <strong>{tx.status}</strong>
          </p>
          <p className="detail-payment-method">Wallet Debit Card</p>
        </div>
        <div className="detail-card-divider" aria-hidden="true" />
        <div className="detail-card-total">
          <span className="total-label">Total</span>
          <span className="total-value">{formatMoney(tx.amount)}</span>
        </div>
      </section>
    </div>
  );
}
