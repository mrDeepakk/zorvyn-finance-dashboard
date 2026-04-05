import { Transaction } from '../types';

export const calcTotals = (txs: Transaction[]) => {
  const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;
  return { income, expense, balance, savingsRate };
};

export const topCategory = (transactions: Transaction[]) => {
  const map = new Map<string, number>();

  transactions.forEach((t) => {
    if (t.type !== "expense") return;

    map.set(t.category, (map.get(t.category) || 0) + Math.abs(t.amount));
  });

  if (map.size === 0) return null;

  const sorted = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);

  return {
    category: sorted[0][0],
    amount: sorted[0][1],
  };
};