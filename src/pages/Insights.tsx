import React from "react";
import { useApp } from "../context/AppContext";
import { calcTotals, topCategory } from "../utils/calculateStats";
import { formatCurrency } from "../utils/formatCurrency";
import {
  groupByMonth,
  getMoMChange,
} from "../utils/insightUtils";
import MonthlyComparison from "../components/layout/MonthlyComparison";

const Insights: React.FC = () => {
  const { transactions } = useApp();

  const totals = calcTotals(transactions);
  const top = topCategory(transactions);

  const monthlyData = groupByMonth(transactions);
  const momChange = getMoMChange(monthlyData);

  const netSavings = totals.income - totals.expense;

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-bold text-white">
          Financial Insights
        </h2>
        <p className="text-gray-400 text-sm">
          Patterns and observations from your data
        </p>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Top Category */}
        <div className="bg-[#071226] p-5 rounded-2xl border border-[#162033]">
          <p className="text-xs text-gray-400 mb-2">
            TOP SPENDING CATEGORY
          </p>
          <h3 className="text-lg font-semibold text-white">
            {top?.category || "—"}
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            {top
              ? `${formatCurrency(Math.abs(top.amount))} spent`
              : "No data"}
          </p>
        </div>

        {/* Savings Rate */}
        <div className="bg-[#071226] p-5 rounded-2xl border border-[#162033]">
          <p className="text-xs text-gray-400 mb-2">
            SAVINGS RATE
          </p>
          <h3 className="text-lg font-semibold text-green-400">
            {totals.savingsRate}%
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            {totals.savingsRate > 20
              ? "Healthy savings habit"
              : "Needs improvement"}
          </p>
        </div>

        {/* MoM */}
        <div className="bg-[#071226] p-5 rounded-2xl border border-[#162033]">
          <p className="text-xs text-gray-400 mb-2">
            MONTH-ON-MONTH EXPENSE
          </p>
          <h3
            className={`text-lg font-semibold ${
              momChange > 0 ? "text-red-400" : "text-green-400"
            }`}
          >
            {momChange > 0 ? "+" : ""}
            {momChange}%
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Compared to previous month
          </p>
        </div>
      </div>

      {/* SECOND ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-[#071226] p-5 rounded-2xl border border-[#162033]">
          <p className="text-xs text-gray-400 mb-2">
            NET SAVINGS
          </p>
          <h3 className="text-xl font-bold text-white">
            {formatCurrency(netSavings)}
          </h3>
        </div>

        <div className="bg-[#071226] p-5 rounded-2xl border border-[#162033]">
          <p className="text-xs text-gray-400 mb-2">
            TOTAL INCOME
          </p>
          <h3 className="text-lg font-semibold text-green-400">
            {formatCurrency(totals.income)}
          </h3>
        </div>

        <div className="bg-[#071226] p-5 rounded-2xl border border-[#162033]">
          <p className="text-xs text-gray-400 mb-2">
            TOTAL EXPENSE
          </p>
          <h3 className="text-lg font-semibold text-red-400">
            {formatCurrency(totals.expense)}
          </h3>
        </div>
      </div>

      {/* CHART */}
      <MonthlyComparison data={monthlyData} />

    </div>
  );
};

export default Insights;