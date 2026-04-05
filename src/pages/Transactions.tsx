import React from 'react';
import TransactionTable from '../components/transactions/TransactionTable';

const TransactionsPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <TransactionTable />
    </div>
  );
};

export default TransactionsPage;
