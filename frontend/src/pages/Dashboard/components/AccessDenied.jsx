// AccessDenied - Access denied state
import { Users } from "lucide-react";

const AccessDenied = () => {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="bg-base-100 rounded-2xl border border-base-300 p-8 text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-base-200 flex items-center justify-center mx-auto mb-4">
          <Users className="w-8 h-8 text-base-content/30" />
        </div>
        <h2 className="text-xl font-bold text-base-content mb-2">Access Denied</h2>
        <p className="text-base-content/50">This page is for registered members only.</p>
      </div>
    </div>
  );
};

export default AccessDenied;
