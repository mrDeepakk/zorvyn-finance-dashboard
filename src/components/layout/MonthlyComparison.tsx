import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const formatCurrency = (val: number) =>
  `₹${val.toLocaleString()}`;

// 🔥 Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;

  const income = payload.find((p: any) => p.dataKey === "income")?.value || 0;
  const expense = payload.find((p: any) => p.dataKey === "expense")?.value || 0;

  return (
    <div className="bg-[#020617] border border-[#1e293b] px-4 py-3 rounded-xl shadow-xl text-sm">
      <p className="text-gray-400 mb-2">{label}</p>

      <div className="space-y-1">
        <p className="text-indigo-400">
          Income: <span className="text-white">{formatCurrency(income)}</span>
        </p>
        <p className="text-purple-400">
          Expense: <span className="text-white">{formatCurrency(expense)}</span>
        </p>
      </div>
    </div>
  );
};

const MonthlyComparison: React.FC<{ data: any[] }> = ({ data }) => {
  const hasData = Array.isArray(data) && data.length > 0 && data.some(d => d.income || d.expense);

  return (
    <div className="bg-[#071226] p-6 rounded-2xl border border-[#162033]">

      {/* Header */}
      <div className="mb-4">
        <h3 className="text-white font-semibold text-lg">
          Monthly Comparison
        </h3>
        <p className="text-gray-400 text-sm">
          Income vs Expense trend
        </p>
      </div>

      {/* Chart */}
      <div className="h-56 sm:h-64 md:h-72 lg:h-[320px]">
        { !hasData ? (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No monthly data to display
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={8}>

            {/* Grid */}
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1e293b"
              vertical={false}
            />

            {/* X Axis */}
            <XAxis
              dataKey="month"
              stroke="#64748b"
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            {/* Y Axis */}
            <YAxis
              stroke="#64748b"
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${v / 1000}k`}
            />

            {/* Tooltip */}
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "rgba(255,255,255,0.03)" }}
            />

            {/* Bars */}
            <Bar
              dataKey="income"
              fill="#6366f1"
              radius={[8, 8, 0, 0]}
            />
            <Bar
              dataKey="expense"
              fill="#a855f7"
              radius={[8, 8, 0, 0]}
            />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Legend */}
      <div className="flex gap-6 justify-center mt-4 text-sm">
        <div className="flex items-center gap-2 text-gray-400">
          <span className="w-3 h-3 rounded bg-indigo-500" />
          Income
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <span className="w-3 h-3 rounded bg-purple-500" />
          Expense
        </div>
      </div>
    </div>
  );
};

export default MonthlyComparison;