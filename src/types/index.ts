export type Role = 'admin' | 'viewer';

export type Category =
  | 'Shopping'
  | 'Food & Dining'
  | 'Investment'
  | 'Travel'
  | 'Utilities'
  | 'Healthcare'
  | 'Entertainment'
  | 'Salary'
  | 'Freelance'
  | 'Education'
  | 'Other';

export interface Transaction {
  id: string;
  title: string;
  amount: number; // positive for income, negative for expense
  date: string; // ISO date
  category: Category;
  type: 'income' | 'expense';
  notes?: string;
}

export interface FilterState {
  q?: string;
  type?: 'income' | 'expense' | 'all';
  category?: Category | 'all';
  sortBy?: 'date' | 'amount';
  sortDir?: 'asc' | 'desc';
  from?: string; // ISO date
  to?: string; // ISO date
}
