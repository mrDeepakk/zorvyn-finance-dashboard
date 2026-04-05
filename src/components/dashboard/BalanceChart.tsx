import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import type { Transaction } from "../../types";

const formatCurrency = (val: number) =>
  `₹${val.toLocaleString()}`;

// ✅ Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-[#020617]/95 border border-white/10 px-4 py-3 rounded-lg text-xs shadow-lg backdrop-blur-md">
      <p className="text-gray-400 mb-2">{label}</p>

      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex justify-between gap-6">
          <span
            className={
              p.dataKey === "income"
                ? "text-emerald-400"
                : "text-rose-400"
            }
          >
            {p.dataKey}
          </span>
          <span className="text-white font-medium">
            {formatCurrency(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

const BalanceChart: React.FC<{ data: Transaction[] }> = ({ data }) => {

  // ✅ GROUP BY MONTH
  const map = new Map<
    string,
    { income: number; expense: number; timestamp: number }
  >();

  data.forEach((t) => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;

    if (!map.has(key)) {
      map.set(key, {
        income: 0,
        expense: 0,
        timestamp: new Date(d.getFullYear(), d.getMonth(), 1).getTime(),
      });
    }

    const item = map.get(key)!;

    if (t.type === "income") {
      item.income += Math.abs(t.amount);
    } else {
      item.expense += Math.abs(t.amount);
    }
  });

  // ✅ FORMAT DATA
  const chartData = Array.from(map.values())
    .sort((a, b) => a.timestamp - b.timestamp)
    .map((v) => ({
      month: `${new Date(v.timestamp).toLocaleString("en-US", {
      month: "short",
      })} '${new Date(v.timestamp).getFullYear().toString().slice(-2)}`,
      income: Number(v.income),
      expense: Number(v.expense),
    }));

  // ✅ EMPTY STATE
  if (!chartData.length) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        No data available
      </div>
    );
  }

  return (
    <div>
    <div className="h-full bg-[#071226] p-6 rounded-2xl border border-[#162033]">

      {/* Header */}
      <div className="mb-4">
        <h3 className="text-white font-semibold text-lg">
          Monthly Cash Flow
        </h3>
        <p className="text-gray-400 text-sm">
          Income vs Expense trend
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <AreaChart 
          data={chartData}
          margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
        >

          {/* Grid */}
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#1e293b"
            vertical={false}
          />

          {/* Gradient */}
          <defs>
            <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>

            <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Axis */}
          <XAxis
            dataKey="month"
            stroke="#64748b"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
          />

          <YAxis
            stroke="#64748b"
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${v / 1000}k`}
          />

          {/* Tooltip */}
          <Tooltip content={<CustomTooltip />} />

          {/* Income */}
          <Area
            type="linear" // 🔥 FIXED
            dataKey="income"
            stroke="#10b981"
            strokeWidth={2.5}
            fill="url(#incomeFill)"
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />

          {/* Expense */}
          <Area
            type="linear" // 🔥 FIXED
            dataKey="expense"
            stroke="#f43f5e"
            strokeWidth={2.5}
            fill="url(#expenseFill)"
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
    </div>
    
  );
};

export default BalanceChart;