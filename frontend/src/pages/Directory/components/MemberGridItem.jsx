// MemberGridItem - Member item in grid view
import { motion } from "framer-motion";
import { MapPin, Calendar, MoreHorizontal, Edit3, Trash2 } from "lucide-react";
import { getInitials } from "../utils/directoryHelpers";

const MemberGridItem = ({ member, index, role, onSelect, onEdit, onDelete }) => {
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.02 }}
      onClick={onSelect}
      className="bg-base-100 rounded-xl p-5 cursor-pointer hover:shadow-md transition-all relative"
    >
      <div className="flex flex-col items-center text-center">
        {/* Avatar */}
        <div className="avatar placeholder mb-3">
          {member.photoUrl ? (
            <div className="w-16 h-16 rounded-full">
              <img src={member.photoUrl} alt={member.name} />
            </div>
          ) : (
            <div className="bg-neutral text-neutral-content rounded-full w-16 h-16">
              <span className="text-lg font-medium">{getInitials(member.name)}</span>
            </div>
          )}
        </div>

        {/* Name & Role */}
        <h3 className="font-semibold text-base-content mb-1">
          {member.name}
        </h3>
        <span className="text-xs px-2 py-0.5 rounded bg-base-200 text-base-content/70 mb-2">
          {member.role}
        </span>

        {/* Profession */}
        {(member.profession || member.company) && (
          <p className="text-sm text-base-content/60 line-clamp-1 mb-2">
            {[member.profession, member.company].filter(Boolean).join(' at ')}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center justify-center gap-3 text-xs text-base-content/50 mt-auto">
          {member.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {member.location}
            </span>
          )}
          {(member.batch || member.gradYear) && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {member.batch || member.gradYear}
            </span>
          )}
        </div>
      </div>

      {/* Admin Actions */}
      {role === "admin" && (
        <div className="absolute top-2 right-2 dropdown dropdown-end">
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
    </motion.article>
  );
};

export default MemberGridItem;
