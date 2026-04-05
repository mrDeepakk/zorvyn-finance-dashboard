import React from "react";
import type { Transaction } from "../../types";

const COLORS = [
  "#ec4899", // pink
  "#f97316", // orange
  "#6366f1", // indigo
  "#14b8a6", // teal
  "#a855f7", // purple
];

const TopCategories: React.FC<{ data: Transaction[] }> = ({ data }) => {
  const map = new Map<string, number>();

  // Aggregate expenses
  data.forEach((t) => {
    if (t.type === "expense") {
      map.set(t.category, (map.get(t.category) || 0) + Math.abs(t.amount));
    }
  });

  const categories = Array.from(map.entries())
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  const max = categories[0]?.amount || 1;

  return (
    <div className="h-full bg-[#071226] p-5 rounded-2xl border border-[#162033]">
      
      {/* Header */}
      <h3 className="text-white font-semibold text-lg mb-4">
        Top Spending Categories
      </h3>

      {/* List */}
      <div className="space-y-4">
        {categories.map((item, i) => {
          const percent = (item.amount / max) * 100;

          return (
            <div
                key={i}
                style={{ animationDelay: `${i * 80}ms` }}
                className="group p-3 rounded-xl transition-all duration-300 
                            hover:bg-white/5 hover:scale-[1.01]
                            animate-[fadeIn_0.5s_ease_forwards]
                            border-b border-white/5 last:border-none"
                >
                {/* Top Row */}
                <div className="flex justify-between items-center mb-2">
                    
                    <div className="flex items-center gap-3">
                    
                   

                    {/* Category + Top Badge */}
                    <div className="flex items-center gap-2">
                        <span className="text-gray-200 font-medium group-hover:text-white transition">
                        {item.category}
                        </span>

                        {i === 0 && (
                        <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded">
                            Top
                        </span>
                        )}
                    </div>
                    </div>

                    {/* Amount */}
                    <span className="text-gray-400 font-medium group-hover:text-white transition">
                    ₹{item.amount.toLocaleString()}
                    </span>
                </div>

                {/* Progress */}
                <div className="flex items-center gap-3">
                    
                    <div className="relative flex-1 h-2.5 bg-white/10 rounded-full overflow-hidden">
                    
                    {/* Fill */}
                    <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                        width: `${percent}%`,
                        background: `linear-gradient(90deg, ${
                            COLORS[i % COLORS.length]
                        }, rgba(255,255,255,0.5))`,
                        }}
                    />

                    {/* Glow */}
                    <div
                        className="absolute top-0 h-full blur-md opacity-30"
                        style={{
                        width: `${percent}%`,
                        background: COLORS[i % COLORS.length],
                        }}
                    />
                    </div>
                </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopCategories;