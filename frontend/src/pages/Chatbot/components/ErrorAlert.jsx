// ErrorAlert - Error alert component
import { X } from "lucide-react";

const ErrorAlert = ({ error, onDismiss }) => {
  if (!error) return null;

  return (
    <div className="alert alert-error mb-4 py-2">
      <span className="text-sm">{error}</span>
      <button onClick={onDismiss} className="btn btn-xs btn-ghost">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default ErrorAlert;
