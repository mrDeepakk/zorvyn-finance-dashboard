import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { Transaction } from "../../types";

const COLORS = [
  "#f472b6",
  "#fb923c",
  "#60a5fa",
  "#a78bfa",
  "#34d399",
  "#facc15",
  "#22c55e",
];


// 🔥 Custom Tooltip
const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload || !payload.length) return null;

  const { name, value, payload: data } = payload[0];
  const percent = ((value / data.total) * 100).toFixed(1);

  return (
    <div style={{ background: 'var(--panel)', border: '1px solid var(--border)' }} className="px-3 py-2 rounded-lg shadow-lg text-xs z-9999">
      <p className="font-medium text-foreground">{name}</p>
      <p className="text-muted text-foreground">
        ₹{value.toLocaleString()} ({percent}%)
      </p>
    </div>
  );
};

const CategoryChart: React.FC<{ data: Transaction[] }> = ({ data }) => {
  const map = new Map<string, number>();

  // Aggregate expenses
  data.forEach((t) => {
    if (t.type === "expense") {
      map.set(t.category, (map.get(t.category) || 0) + Math.abs(t.amount));
    }
  });

  const rawData = Array.from(map.entries()).map(([name, value]) => ({
    name,
    value,
  }));

  const total = rawData.reduce((a, b) => a + b.value, 0);

  const chartData = rawData.map((item) => ({
    ...item,
    total,
  }));

  return (
    <div className="h-full card-base p-4 sm:p-5 flex flex-col justify-between">
      
      {/* Header */}
      <div>
        <h3 className="font-semibold text-lg text-foreground">Spending Breakdown</h3>
        <p className="text-muted text-sm">By category</p>
      </div>

      {/* Chart */}
      <div className="relative h-44 sm:h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
              <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
                stroke="var(--panel)"
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip
              content={<CustomTooltip />}
              wrapperStyle={{ zIndex: 9999 }}
              offset={20}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-muted text-xs">Total</p>
          <p className="font-semibold text-lg text-foreground">₹{total.toLocaleString()}</p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs mt-3">
        {chartData.map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-muted">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: COLORS[i % COLORS.length] }}
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryChart;