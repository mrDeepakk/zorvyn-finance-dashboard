import { Transaction } from '../types';
import seed from '../data/transactions';

const KEY = 'finance:transactions:v1';

export const loadTransactions = (): Transaction[] => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as Transaction[];
  } catch (e) {
    console.error('loadTransactions failed', e);
    return seed;
  }
};

export const saveTransactions = (txs: Transaction[]) => {
  localStorage.setItem(KEY, JSON.stringify(txs));
};

export const exportCSV = (txs: Transaction[]) => {
  const header = ['id', 'title', 'date', 'category', 'type', 'amount'];
  const rows = txs.map(t => [t.id, t.title, t.date, t.category, t.type, t.amount]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'transactions.csv';
  a.click();
  URL.revokeObjectURL(url);
};
