import React, { useState } from "react";
import type { Transaction } from "../../types";
import { formatCurrency } from "../../utils/formatCurrency";
import { useApp } from "../../context/AppContext";
import { ArrowDownLeft, ArrowUpRight, Pencil, Trash } from "lucide-react";
import ConfirmModal from "../ui/ConfirmModal";

interface Props {
  t: Transaction;
  onEdit?: (t: Transaction) => void;
}

const TransactionRow: React.FC<Props> = ({ t, onEdit }) => {
  const { role, deleteTransaction } = useApp();
  const isIncome = t.type === "income";
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="p-4 mb-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-200">

      {/* 🔥 MAIN CONTAINER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

        {/* LEFT */}
        <div className="flex items-center gap-3 min-w-0">

          {/* Icon */}
          <div
            className={`w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center ${
              isIncome
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {isIncome ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
          </div>

          {/* Info */}
          <div className="min-w-0">
            <p className="text-white font-medium truncate">
              {t.title}
            </p>
            <p className="text-sm text-gray-400 truncate">
              {t.category} •{" "}
              {new Date(t.date).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center justify-between sm:justify-end gap-3 flex-wrap">

          {/* Badge */}
          <span
            className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
              isIncome
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {isIncome ? "INCOME" : "EXPENSE"}
          </span>

          {/* Amount */}
          <span
            className={`font-semibold whitespace-nowrap ${
              isIncome ? "text-green-400" : "text-red-400"
            }`}
          >
            {formatCurrency(t.amount)}
          </span>

          {/* Actions */}
          {role === "admin" && (
            <div className="flex gap-2">
              <button
                onClick={() => onEdit?.(t)}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition cursor-pointer"
              >
                <Pencil size={17} />
              </button>

              <button
                onClick={() => setConfirmOpen(true)}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-red-400 hover:bg-red-500/10 transition cursor-pointer"
              >
                <Trash size={17} />
              </button>
              <ConfirmModal
                open={confirmOpen}
                onCancel={() => setConfirmOpen(false)}
                onConfirm={() => {
                  deleteTransaction(t.id);
                  setConfirmOpen(false);
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionRow;