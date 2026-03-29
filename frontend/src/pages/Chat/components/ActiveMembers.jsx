// ActiveMembers - Sidebar list of active members
import { Users } from "lucide-react";
import { getInitials, getRoleStyle } from "../utils/chatHelpers";

const ActiveMembers = ({ participants }) => {
  return (
    <div className="bg-base-100 rounded-2xl shadow-sm p-4">
      <h3 className="font-semibold text-base-content mb-4 flex items-center gap-2">
        <Users className="w-4 h-4 text-primary" />
        Active Members
      </h3>
      <div className="space-y-2">
        {participants.slice(0, 8).map((p) => {
          const style = getRoleStyle(p.role);
          return (
            <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-base-200/50 transition-colors">
              <div className="relative">
                <div className={`w-8 h-8 rounded-full ${style.bg} flex items-center justify-center text-white text-xs font-medium`}>
                  {getInitials(p.name)}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-success rounded-full border-2 border-base-100" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-base-content truncate">{p.name}</p>
                <p className="text-[10px] text-base-content/50">{p.count} messages</p>
              </div>
            </div>
          );
        })}
        {participants.length > 8 && (
          <p className="text-xs text-center text-base-content/50 pt-2">
            +{participants.length - 8} more members
          </p>
        )}
      </div>
    </div>
  );
};

export default ActiveMembers;
