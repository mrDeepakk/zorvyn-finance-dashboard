import React, { createContext, useContext, useEffect, useState } from "react";
import { Transaction, Role, FilterState } from "../types";
import { loadTransactions, saveTransactions } from "../services/transactionService";
import { seedTransactions } from "../data/transactions";

interface AppContextValue {
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;
  updateTransaction: (t: Transaction) => void;
  deleteTransaction: (id: string) => void;
  role: Role;
  setRole: (r: Role) => void;
  filters: FilterState;
  setFilters: (f: FilterState) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  
  // 🔥 LOAD INITIAL DATA
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = loadTransactions();
    return stored.length ? stored : seedTransactions;
  });

  const [role, setRole] = useState<Role>(() => {
    return (localStorage.getItem("finance:role") as Role) || "admin";
  });

  const [filters, setFilters] = useState<FilterState>({
    type: "all",
    category: "all",
    sortBy: "date",
    sortDir: "desc",
    q: "",
    from: "",
    to: "",
  });

  // 🔥 SYNC TRANSACTIONS → LOCALSTORAGE
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  // 🔥 SYNC ROLE
  useEffect(() => {
    localStorage.setItem("finance:role", role);
  }, [role]);

  // 🟢 ADD
  const addTransaction = (t: Transaction) => {
    const newTx = {
      ...t,
      id: t.id || Date.now().toString(), // ensure id
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  // 🟡 UPDATE
  const updateTransaction = (updated: Transaction) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    );
  };

  // 🔴 DELETE
  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        role,
        setRole,
        filters,
        setFilters,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// ✅ SAFE HOOK
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};