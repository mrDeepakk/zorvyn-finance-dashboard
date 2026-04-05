import React from "react";
import { useApp } from "../../context/AppContext";
import { Category } from "../../types";

const categories = [
  "all",
  'Shopping',
  'Food & Dining',
  'Investment',
  'Travel',
  'Utilities',
  'Healthcare',
  'Entertainment',
  'Salary',
  'Freelance',
  'Education',
  'Other'
];

const FilterBar: React.FC = () => {
  const { filters, setFilters } = useApp();

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

      {/* TYPE */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">TYPE</label>
        <select
          value={filters.type}
          onChange={(e) =>
            setFilters({ ...filters, type: e.target.value as any })
          }
          className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* CATEGORY */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">CATEGORY</label>
        <select
          value={filters.category}
          onChange={(e) =>
            setFilters({ ...filters, category: e.target.value as Category })
          }
          className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "all" ? "All Categories" : c}
            </option>
          ))}
        </select>
      </div>

      {/* FROM DATE */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">FROM DATE</label>
        <input
          type="date"
          value={filters.from || ""}
          onChange={(e) =>
            setFilters({ ...filters, from: e.target.value })
          }
          className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        />
      </div>

      {/* TO DATE */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">TO DATE</label>
        <input
          type="date"
          value={filters.to || ""}
          onChange={(e) =>
            setFilters({ ...filters, to: e.target.value })
          }
          className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none"
        />
      </div>
    </div>
  );
};

export default FilterBar;