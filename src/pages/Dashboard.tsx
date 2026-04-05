import React from 'react';
import SummaryCard from '../components/dashboard/SummaryCard';
import BalanceChart from '../components/dashboard/BalanceChart';
import CategoryChart from '../components/dashboard/CategoryChart';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/formatCurrency';
import { calcTotals } from '../utils/calculateStats';
import TopCategories from '../components/dashboard/TopCategories';
import RecentTransactions from '../components/dashboard/RecentTransactions';

const Dashboard: React.FC = () => {
  const { transactions } = useApp();
  const totals = calcTotals(transactions);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 [@media(min-width:999px)]:grid-cols-4 gap-4">
        <SummaryCard
            title="Net Balance"
            value={formatCurrency(totals.balance)}
            subtitle="NET BALANCE"
            type="balance"
            
        />

        <SummaryCard
            title="Total Income"
            value={formatCurrency(totals.income)}
            subtitle="TOTAL INCOME"
            type="income"
        />

        <SummaryCard
            title="Total Expense"
            value={formatCurrency(-totals.expense)}
            subtitle="TOTAL EXPENSE"
            type="expense"
        />

        <SummaryCard
            title="Savings Rate"
            value={`${totals.savingsRate}%`}
            subtitle="Of total income saved"
            type="savings"
        />
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 h-full">
          <BalanceChart data={transactions} />
        </div>
        <div className='h-full'>
          <CategoryChart data={transactions} />
        </div>
      </div>

      <div className="grid grid-cols-1 [@media(min-width:1000px)]:grid-cols-3 gap-4">
  
        {/* Top Categories */}
        <div className="h-full md:col-span-2">
          <TopCategories data={transactions} />
        </div>

        {/* Recent Transactions */}
        <div className="h-full">
        <RecentTransactions />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
