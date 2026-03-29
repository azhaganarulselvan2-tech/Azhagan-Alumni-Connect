// PinnedSidebar - Right sidebar with pinned announcements
import { Pin, MoreHorizontal, ChevronRight } from "lucide-react";
import { getCategoryConfig } from "../utils/announcementHelpers";

const PinnedSidebar = ({ pinnedAnnouncements, onSelect }) => {
  return (
    <div className="lg:col-span-3">
      <div className="bg-base-100 rounded-2xl shadow-sm p-4 sticky top-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-base-content">Pinned Announcements</h2>
          <button className="btn btn-ghost btn-xs btn-square">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
        
        {pinnedAnnouncements.length === 0 ? (
          <div className="text-center py-8">
            <Pin className="w-8 h-8 text-base-content/20 mx-auto mb-2" />
            <p className="text-sm text-base-content/50">No pinned announcements</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pinnedAnnouncements.map((m) => {
              const category = getCategoryConfig(m.targetRole);
              const Icon = category.icon;
              
              return (
                <div 
                  key={m.id}
                  className="group cursor-pointer"
                  onClick={() => onSelect(m)}
                >
                  <div className="flex items-start gap-3">
                    <div className="avatar placeholder shrink-0">
                      <div className={`bg-${category.color}/10 text-${category.color} rounded-full w-9`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-medium text-base-content truncate">Admin</span>
                        <span className="badge badge-warning badge-xs shrink-0">
                          <Pin className="w-2 h-2 mr-0.5" />
                          Pinned
                        </span>
                      </div>
                      <span className={`text-xs text-${category.color}`}>
                        {category.label}
                      </span>
                      <h4 className="font-semibold text-sm text-base-content mt-1.5 line-clamp-2 group-hover:text-primary transition-colors">
                        {m.subject}
                      </h4>
                      <p className="text-xs text-base-content/60 mt-1 line-clamp-2">
                        {m.body}
                      </p>
                      <button className="text-xs text-primary font-medium mt-2 flex items-center gap-1 group-hover:underline">
                        View post
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="border-b border-base-200 mt-4"></div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PinnedSidebar;
