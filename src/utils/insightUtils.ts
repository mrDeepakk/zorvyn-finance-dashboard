import { Transaction } from "../types";

export const groupByMonth = (transactions: Transaction[]) => {
  // Aggregate by YYYY-MM (numeric) then produce a sorted array
  const map = new Map<string, { income: number; expense: number }>();

  transactions.forEach((t) => {
    const date = new Date(t.date);
    const year = date.getFullYear();
    const month = date.getMonth(); // 0-based
    const key = `${year}-${String(month).padStart(2, "0")}`; // zero-pad for safe sorting

    const current = map.get(key) || { income: 0, expense: 0 };

    if (t.type === "income") current.income += t.amount;
    else current.expense += Math.abs(t.amount);

    map.set(key, current);
  });

  // Build sorted array of months
  const arr = Array.from(map.entries())
    .map(([key, val]) => {
      const [year, month] = key.split("-");
      return {
        year: Number(year),
        month: Number(month),
        income: val.income,
        expense: val.expense,
      };
    })
    .sort((a, b) => (a.year - b.year) || (a.month - b.month));

  // If there is no data, return empty array
  if (!arr.length) return [];

  // Optionally ensure contiguous months (last 6 months) so chart always has points
  const last = arr[arr.length - 1];
  const monthsToShow = 6;
  const startDate = new Date(last.year, last.month - (monthsToShow - 1));
  const output: { month: string; income: number; expense: number }[] = [];

  for (let i = 0; i < monthsToShow; i++) {
    const d = new Date(startDate.getFullYear(), startDate.getMonth() + i);
    const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, "0")}`;
    const found = map.get(key) || { income: 0, expense: 0 };
    const label = d.toLocaleString("default", { month: "short", year: "numeric" });
    output.push({ month: label, income: found.income, expense: found.expense });
  }

  return output;
};

export const getMoMChange = (data: any[]) => {
  if (data.length < 2) return 0;

  const last = data[data.length - 1];
  const prev = data[data.length - 2];

  const change =
    ((last.expense - prev.expense) / (prev.expense || 1)) * 100;

  return Math.round(change);
};