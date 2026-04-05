import React from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react";

interface Props {
  title: string;
  value: React.ReactNode;
  subtitle?: string;
  type?: "balance" | "income" | "expense" | "savings";
  trend?: string;
}

const config = {
  balance: {
    icon: <Wallet size={18} />,
    gradient: "from-indigo-900/40 to-indigo-700/10",
    iconBg: "from-indigo-500 to-purple-500",
  },
  income: {
    icon: <TrendingUp size={18} />,
    gradient: "from-green-900/40 to-green-700/10",
    iconBg: "from-green-500 to-emerald-400",
  },
  expense: {
    icon: <TrendingDown size={18} />,
    gradient: "from-red-900/40 to-red-700/10",
    iconBg: "from-red-500 to-pink-500",
  },
  savings: {
    icon: <PiggyBank size={18} />,
    gradient: "from-yellow-900/40 to-yellow-700/10",
    iconBg: "from-yellow-500 to-orange-400",
  },
};

const SummaryCard: React.FC<Props> = ({
  title,
  value,
  subtitle,
  type = "balance",
  trend,
}) => {
  const cfg = config[type];

  return (
    <div
      className={`relative p-4 sm:p-5 rounded-2xl 
      bg-gradient-to-br ${cfg.gradient}
      border border-white/10 shadow-lg
      hover:scale-[1.02] transition-all duration-300 overflow-hidden`}
    >
      <div className="flex items-center justify-between gap-3">

        {/* LEFT */}
        <div className="min-w-0 flex-1">
          <p className="text-xs sm:text-sm text-gray-400 whitespace-nowrap">
            {title}
          </p>

          <h2 className="text-lg sm:text-xl font-bold mt-1 text-white whitespace-nowrap ">
            {value}
          </h2>

          {subtitle && (
            <p className="text-[11px] sm:text-xs text-gray-500 mt-1 whitespace-nowrap">
              {subtitle}
            </p>
          )}
        </div>

        {/* ICON (FIXED RESPONSIVE) */}
        <div
          className={`flex-shrink-0 
          w-9 h-9 sm:w-10 sm:h-10 md:w-9 md:h-9 lg:w-12 lg:h-12
          rounded-xl bg-gradient-to-br ${cfg.iconBg}
          flex items-center justify-center text-white shadow-md`}
        >
          {cfg.icon}
        </div>
      </div>

      {/* TREND */}
      {trend && (
        <div className="absolute top-3 right-3 text-[10px] sm:text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400 font-medium">
          {trend}
        </div>
      )}
    </div>
  );
};

export default SummaryCard;