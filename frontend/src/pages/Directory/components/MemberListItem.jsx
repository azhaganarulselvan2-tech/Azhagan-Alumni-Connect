// MemberListItem - Member item in list view
import { motion } from "framer-motion";
import { MapPin, Calendar, ChevronRight, MoreHorizontal, Edit3, Trash2 } from "lucide-react";
import { getInitials } from "../utils/directoryHelpers";

const MemberListItem = ({ member, index, role, onSelect, onEdit, onDelete }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02 }}
      onClick={onSelect}
      className="bg-base-100 rounded-xl p-4 cursor-pointer hover:shadow-md transition-all group"
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="avatar placeholder shrink-0">
          {member.photoUrl ? (
            <div className="w-12 h-12 rounded-full">
              <img src={member.photoUrl} alt={member.name} />
            </div>
          ) : (
            <div className="bg-neutral text-neutral-content rounded-full w-12 h-12">
              <span className="text-sm font-medium">{getInitials(member.name)}</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-base-content">
              {member.name}
            </h3>
            <span className="text-xs px-2 py-0.5 rounded bg-base-200 text-base-content/70">
              {member.role}
            </span>
          </div>
          <p className="text-sm text-base-content/60 mt-0.5 line-clamp-1">
            {[member.profession, member.company].filter(Boolean).join(' at ') || member.email}
          </p>
        </div>

        {/* Meta */}
        <div className="hidden sm:flex items-center gap-4 text-sm text-base-content/60">
          {member.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {member.location}
            </span>
          )}
          {(member.batch || member.gradYear) && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {member.batch || member.gradYear}
            </span>
          )}
        </div>

        {/* Admin Actions */}
        {role === "admin" && (
          <div className="dropdown dropdown-end shrink-0">
            <label
              tabIndex={0} 
              className="btn btn-ghost btn-xs btn-square"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="w-4 h-4" />
            </label>
            <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow-lg bg-base-100 rounded-xl w-32 border border-base-200">
              <li>
                <button onClick={(e) => { e.stopPropagation(); onEdit(member); }}>
                  <Edit3 className="w-4 h-4" />
                  Edit
                </button>
              </li>
              <li>
                <button onClick={(e) => { e.stopPropagation(); onDelete(member.id); }} className="text-error">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </li>
            </ul>
          </div>
        )}

        {/* Arrow */}
        <ChevronRight className="w-5 h-5 text-base-content/30 shrink-0" />
      </div>
    </motion.article>
  );
};

export default MemberListItem;
