export type TransactionType = 'Payment' | 'Credit';

export type TransactionStatus = 'Approved' | 'Pending' | 'Declined';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  merchantName: string;
  description: string;
  dateISO: string;
  pending?: boolean;
  authorizedUserName?: string;
  status: TransactionStatus;
  /** Cashback rate for rewards pill on list rows (e.g. 3 for 3%). */
  cashbackPercent?: number;
}
