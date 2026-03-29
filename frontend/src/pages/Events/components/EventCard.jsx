// EventCard - Individual event card in list
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MoreHorizontal, Edit3, Trash2 } from "lucide-react";
import { formatDate } from "../utils/eventsHelpers";

const EventCard = ({ event, index, role, onEdit, onDelete }) => {
  const { month, day } = formatDate(event.date);
  const isPast = new Date(event.date) < new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="group"
    >
      <div className="flex items-start gap-4 py-4 border-b border-base-200">
        {/* Date Badge */}
        <div className={`text-center shrink-0 w-12 ${isPast ? 'opacity-50' : ''}`}>
          <div className="text-xs font-semibold text-primary">{month}</div>
          <div className="text-2xl font-bold text-base-content">{day}</div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <Link
            to={`/events/${event.id}`}
            className="block group-hover:text-primary transition-colors"
          >
            <h3 className={`font-semibold text-base-content line-clamp-1 ${isPast ? 'opacity-60' : ''}`}>
              {event.title}
            </h3>
          </Link>
          <p className="text-sm text-base-content/60 mt-0.5 line-clamp-1">
            {event.location || 'Location TBD'}
            {event.organizer && ` • ${event.organizer}`}
          </p>
          
          {/* Tags */}
          <div className="flex items-center gap-2 mt-2">
            {event.type && (
              <span className="px-2 py-0.5 rounded-md bg-base-200 text-xs text-base-content/70">
                {event.type}
              </span>
            )}
            {isPast && (
              <span className="px-2 py-0.5 rounded-md bg-base-200 text-xs text-base-content/50">
                Past Event
              </span>
            )}
          </div>
        </div>

        {/* Admin Actions */}
        {role === "admin" && (
          <div className="dropdown dropdown-end shrink-0">
            <label tabIndex={0} className="btn btn-ghost btn-xs btn-square opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="w-4 h-4" />
            </label>
            <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow-lg bg-base-100 rounded-lg w-32 border border-base-200">
              <li>
                <button onClick={() => onEdit(event)}>
                  <Edit3 className="w-4 h-4" />
                  Edit
                </button>
              </li>
              <li>
                <button onClick={() => onDelete(event.id)} className="text-error">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default EventCard;
