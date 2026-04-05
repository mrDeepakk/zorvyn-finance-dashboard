import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import type { Category, Transaction } from "../../types";
import { X } from "lucide-react";

const TransactionModal: React.FC<{
  open: boolean;
  onClose: () => void;
  editData?: Transaction | null;
}> = ({ open, onClose, editData }) => {
  const { addTransaction, updateTransaction } = useApp();

  const [form, setForm] = useState<Transaction>({
    id: "",
    title: "",
    amount: 0,
    date: "",
    category: "Food & Dining",
    type: "expense",
  });

  useEffect(() => {
    if (editData) setForm(editData);
    else
      setForm({
        id: "",
        title: "",
        amount: 0,
        date: new Date().toISOString().slice(0, 10),
        category: "Food & Dining",
        type: "expense",
      });
  }, [editData]);

  if (!open) return null;

 const handleSubmit = () => {
  if (!form.title || !form.amount) return;

  const finalData: Transaction = {
    ...form,
    id: editData ? form.id : Date.now().toString(),

    // amount sign
    amount:
      form.type === "expense"
        ? -Math.abs(form.amount)
        : Math.abs(form.amount),
  };

  if (editData) {
    updateTransaction(finalData);
  } else {
    addTransaction(finalData);
  }

  onClose();
};

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="card-base p-6 rounded-2xl w-[400px] border-soft">

        <div className="justify-between items-center mb-4 flex">
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            {editData ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <X className="cursor-pointer mb-1 text-foreground" size={20} onClick={onClose} />
        </div>

        {/* Type */}
        <div className="flex gap-2 mb-4 text-foreground">
          <button
            onClick={() => setForm({ ...form, type: "expense" })}
            className={`flex-1 p-2 rounded-lg ${form.type === "expense" ? "bg-red-500/20 text-red-400" : ""}`}
            style={form.type === "expense" ? {} : { background: 'var(--glass)' }}
          >
            Expense
          </button>
          <button
            onClick={() => setForm({ ...form, type: "income" })}
            className={`flex-1 p-2 rounded-lg ${form.type === "income" ? "bg-green-500/20 text-green-400" : ""}`}
            style={form.type === "income" ? {} : { background: 'var(--glass)' }}
          >
            Income
          </button>
        </div>
        {/* Inputs */}
        <input
          placeholder="Description"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full mb-3 p-2 rounded input-glass"
        />

        <input
          type="number"
          placeholder="Amount"
          value={form.amount === 0 ? "" : Math.abs(form.amount)}
          onChange={(e) => {
            const val = e.target.value;
            setForm({
              ...form,
              amount: val === "" ? 0 : Number(val),
            });
          }}
          className="w-full mb-3 p-2 rounded input-glass"
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="w-full mb-3 p-2 rounded input-glass"
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
          className="w-full mb-4 p-2 rounded input-glass appearance-none"
        >
          <option>Food & Dining</option>
          <option>Salary</option>
          <option>Utilities</option>
          <option>Shopping</option>
          <option>Travel</option>
          <option>Freelance</option>
          <option>Entertainment</option>
          <option>Investment</option>
          <option>Healthcare</option>
          <option>Education</option>
          <option>Other</option>
  
        </select>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border-soft rounded-lg p-2 cursor-pointer text-foreground hover:bg-glass transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="flex-1 rounded-lg p-2 font-medium  bg-gradient-to-r from-violet-600 to-purple-500 shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.7)] transition-all duration-200 cursor-pointer"
          >
            {editData ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionModal;