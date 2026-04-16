import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import transactionsJson from './data/transactions.json';
import { TransactionsList } from './components/TransactionsList';
import { TransactionDetail } from './components/TransactionDetail';
import type { Transaction } from './types';
import './App.css';

const transactions = transactionsJson as Transaction[];

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<TransactionsList data={transactions} />}
        />
        <Route
          path="/transaction/:id"
          element={<TransactionDetail data={transactions} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
