import { AlertTriangle } from "lucide-react";

export const ConflictAlert = ({
  title,
  message,
  actionLabel,
  onAction,
}: any) => (
  <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-4">
    <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
      <AlertTriangle size={20} />
    </div>
    <div className="flex-1">
      <h4 className="text-sm font-bold text-amber-900">{title}</h4>
      <p className="text-sm text-amber-700 mt-1">{message}</p>
    </div>
    <button
      onClick={onAction}
      className="bg-amber-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-amber-800 transition-colors"
    >
      {actionLabel}
    </button>
  </div>
);
