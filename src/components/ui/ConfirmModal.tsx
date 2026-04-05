// components/ui/ConfirmModal.tsx
import React from "react";

interface Props {
  open: boolean;
  title?: string;
  description?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmModal: React.FC<Props> = ({
  open,
  title = "Delete Transaction",
  description = "Are you sure you want to delete this transaction? This action cannot be undone.",
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  const theme = typeof document !== "undefined" ? document.documentElement.getAttribute("data-theme") : "dark";
  const overlayBg = theme === "light" ? "rgba(15,23,42,0.06)" : "rgba(0,0,0,0.6)";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: overlayBg }}>
      
      <div className="w-[90%] max-w-md rounded-2xl p-6 shadow-xl animate-[fadeIn_0.3s_ease]" style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}>

        {/* Title */}
        <h2 className="text-foreground text-lg font-semibold mb-2">
          {title}
        </h2>

        {/* Description */}
        <p className="text-muted text-sm mb-6">
          {description}
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2 rounded-lg hover:bg-white/5 transition"
            style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;