import React, { useState } from "react";
import { useTransactions } from "../../hooks/useTransactions";
import TransactionRow from "./TransactionRow";
import { useApp } from "../../context/AppContext";
import { exportCSV } from "../../services/transactionService";
import Input from "../ui/Input";
import FilterBar from "./FilterBar";
import TransactionModal from "./TransactionModal";
import type { Transaction } from "../../types";
import { SlidersHorizontal, ArrowUpDown, X, Plus, ArrowDownToLine } from "lucide-react";

const TransactionTable: React.FC = () => {
  const { transactions } = useTransactions();
  const { role, filters, setFilters } = useApp();

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<Transaction | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // ✅ CHECK IF FILTER APPLIED
const isFilterActive =
  filters.q ||
  filters.type !== "all" ||
  filters.category !== "all" ||
  filters.from ||
  filters.to;
  filters.sortBy;

  // 🔥 FILTER LOGIC
  const filtered = transactions
    .filter((t) => {
      if (filters.q) {
        const q = filters.q.toLowerCase();
        if (
          !t.title.toLowerCase().includes(q) &&
          !t.category.toLowerCase().includes(q)
        )
          return false;
      }

      if (filters.type !== "all" && t.type !== filters.type)
        return false;

      if (filters.category !== "all" && t.category !== filters.category)
        return false;
      // DATE FILTER
      if (filters.from && new Date(t.date) < new Date(filters.from)) {
        return false;
      }

      if (filters.to && new Date(t.date) > new Date(filters.to)) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      let val = 0;

      if (filters.sortBy === "date") {
        val =
          new Date(a.date).getTime() -
          new Date(b.date).getTime();
      } else {
        val = Math.abs(a.amount) - Math.abs(b.amount);
      }

      return filters.sortDir === "asc" ? val : -val;
    });

  // 🔁 RESET FILTER
  const resetFilters = () => {
    setFilters({
      q: "",
      type: "all",
      category: "all",
      sortBy: "date",
    });
  };

  return (
    <div className="card-base p-4">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">Transactions</h3>
          <div className="text-sm text-gray-400">
            Browse, filter and manage your records
          </div>
        </div>
 

        <div className="flex items-center gap-3">

          {/* Export Button */}
          <button
            onClick={() => exportCSV(transactions)}
            className="
              cursor-pointer
              flex items-center gap-2 
              px-4 py-2 rounded-full 
              border border-purple-500/40 
              text-gray-200 text-sm font-medium
              hover:bg-purple-500/10 
              transition-all duration-200
            "
          >
            <ArrowDownToLine size={16} />
            Export CSV
          </button>

          {/* Add Button */}
          {role === "admin" && (
            <button
              onClick={() => {
                setEditData(null);
                setOpen(true);
              }}
              className="
                cursor-pointer
                flex items-center gap-2 
                px-4 py-2 rounded-full 
                text-white text-sm font-medium
                bg-gradient-to-r from-violet-600 to-purple-500
                shadow-[0_0_20px_rgba(139,92,246,0.5)]
                hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.7)]
                transition-all duration-200
              "
            >
              <Plus size={16} />
              Add
            </button>
          )}
        </div>
      </div>

      {/* MODAL */}
      <TransactionModal
        open={open}
        onClose={() => {
          setOpen(false);
          setEditData(null);
        }}
        editData={editData}
      />

      {/* 🔥 SEARCH + ACTION BAR */}
      <div className="bg-[#071226] p-4 rounded-xl border border-[#162033] mb-4">

        <div className="flex items-center gap-3">

          {/* SEARCH */}
          <div className="flex-1">
            <Input
              placeholder="Search by name or category..."
              value={filters.q || ""}
              onChange={(e) =>
                setFilters({ ...filters, q: e.target.value })
              }
            />
          </div>

          {/* FILTER BUTTON */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              showFilters
                ? "bg-purple-600 text-white"
                : "bg-white/5 text-gray-300 hover:bg-white/10"
            }`}
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>

          {/* SORT */}
          <button
            onClick={() =>
              setFilters({
                ...filters,
                sortDir: filters.sortDir === "asc" ? "desc" : "asc",
              })
            }
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
          >
            <ArrowUpDown size={16} />
          </button>

          {/* RESET (ONLY IF ACTIVE) */}
          {isFilterActive && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
            >
              <X size={16} />
              Reset
            </button>
          )}
        </div>

        {/* 🔽 COLLAPSIBLE FILTER PANEL */}
        {showFilters && (
          <div className="mt-4 border-t border-white/10 pt-4 animate-[fadeIn_0.3s_ease]">
            <FilterBar />
          </div>
        )}
      </div>

      {/* LIST */}
      <div>
        {filtered.length === 0 && (
          <div className="p-6 text-center text-gray-500">
            No transactions found
          </div>
        )}

        {filtered.map((tx) => (
          <TransactionRow
            key={tx.id}
            t={tx}
            onEdit={(t) => {
              setEditData(t);
              setOpen(true);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default TransactionTable;