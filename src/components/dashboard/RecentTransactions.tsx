import React from "react";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/formatCurrency";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

const RecentTransactions: React.FC = () => {
  const { transactions } = useApp();

  // 🔥 latest 5 transactions
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="h-full card-base p-5 rounded-2xl">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg text-foreground">
          Recent Transactions
        </h3>
        <span className="text-xs text-muted">
          Last 5
        </span>
      </div>

      {/* List */}
      <div className="space-y-3">
        {recent.map((t) => {
          const isIncome = t.type === "income";

          return (
            <div
              key={t.id}
              className="flex items-center justify-between p-3 rounded-xl input-glass hover:brightness-105 transition"
            >
              {/* Left */}
              <div className="flex items-center gap-3">

                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm ${
                    isIncome
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {isIncome ? <ArrowDownLeft /> : <ArrowUpRight />}
                </div>

                {/* Info */}
                <div>
                  <p className="text-sm font-medium">
                    {t.title}
                  </p>
                  <p className="text-xs text-muted">
                    {t.category} •{" "}
                    {new Date(t.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Amount */}
              <div
                className={`text-sm font-semibold whitespace-nowrap ${
                  isIncome ? "text-green-400" : "text-red-400"
                }`}
              >
                {formatCurrency(t.amount)}
              </div>
            </div>
          );
        })}

        {/* Empty state */}
        {recent.length === 0 && (
          <p className="text-center text-muted text-sm py-4">No recent transactions</p>
        )}
      </div>
    </div>
  );
};

export default RecentTransactions;