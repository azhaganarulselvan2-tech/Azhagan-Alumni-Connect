// UpcomingEvents - Events list section
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Clock, ChevronRight, ArrowUpRight } from "lucide-react";

const UpcomingEvents = ({ events }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-base-100 rounded-xl border border-base-300 overflow-hidden"
    >
      <div className="p-5 border-b border-base-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-base-200 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-base-content/50" />
          </div>
          <div>
            <h2 className="font-semibold text-base-content">Upcoming Events</h2>
            <p className="text-xs text-base-content/40">Don't miss out</p>
          </div>
        </div>
        <Link to="/events" className="btn btn-ghost btn-sm gap-1 text-base-content/60">
          View all <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="divide-y divide-base-200">
        {events.length > 0 ? (
          events.slice(0, 4).map((event) => (
            <Link
              key={event.id}
              to={`/events/${event.id}`}
              className="flex items-center gap-4 p-4 hover:bg-base-50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-base-200 flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] text-base-content/50 uppercase">
                  {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                </span>
                <span className="text-lg font-bold text-base-content leading-none">
                  {new Date(event.date).getDate()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-base-content truncate group-hover:text-base-content/80">
                  {event.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-base-content/40 mt-1">
                  {event.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {event.location}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {event.time || "TBA"}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-base-content/20 group-hover:text-base-content/50" />
            </Link>
          ))
        ) : (
          <div className="p-8 text-center">
            <Calendar className="w-10 h-10 text-base-content/20 mx-auto mb-2" />
            <p className="text-sm text-base-content/50">No upcoming events</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default UpcomingEvents;
