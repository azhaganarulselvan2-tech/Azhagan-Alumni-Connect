// EventInfo - Event information display
import { Calendar, Tag, MapPin, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const EventInfo = ({ event }) => {
  return (
    <div className="space-y-4 mt-6">
      {event.date && (
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-primary" />
          <span className="text-base-content">{event.date}</span>
        </div>
      )}
      {event.type && (
        <div className="flex items-center gap-3">
          <Tag className="w-5 h-5 text-primary" />
          <span className="badge badge-primary">{event.type}</span>
        </div>
      )}
      {event.domain && (
        <div className="flex items-center gap-3">
          <Tag className="w-5 h-5 text-secondary" />
          <span className="badge badge-secondary">{event.domain}</span>
        </div>
      )}
      {event.location && (
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-accent" />
          <span className="text-base-content">{event.location}</span>
        </div>
      )}
      {event.organizer && (
        <div className="flex items-center gap-3">
          <User className="w-5 h-5 text-info" />
          <span className="text-base-content">{event.organizer}</span>
        </div>
      )}

      {/* Description with Markdown */}
      {event.description && (
        <div className="mt-6 prose prose-sm max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {event.description}
          </ReactMarkdown>
        </div>
      )}
    </div>
  );
};

export default EventInfo;
