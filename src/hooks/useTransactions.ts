import { useApp } from "../context/AppContext";

export const useTransactions = () => {
  const { transactions, filters } = useApp();

  let data = [...transactions];

  // 🔍 Search
  if (filters.q) {
    data = data.filter((t) =>
      t.title.toLowerCase().includes(filters.q!.toLowerCase()) ||
      t.category.toLowerCase().includes(filters.q!.toLowerCase())
    );
  }

  // 🎯 Type filter
  if (filters.type !== "all") {
    data = data.filter((t) => t.type === filters.type);
  }

  // 📂 Category filter
  if (filters.category !== "all") {
    data = data.filter((t) => t.category === filters.category);
  }

  // 🔄 Sorting
  data.sort((a, b) => {
    if (filters.sortBy === "amount") {
      return filters.sortDir === "asc"
        ? a.amount - b.amount
        : b.amount - a.amount;
    } else {
      return filters.sortDir === "asc"
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime();
    }
  });

  return { transactions: data };
};