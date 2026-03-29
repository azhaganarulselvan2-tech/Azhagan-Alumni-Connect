// MentorshipHeader - Header with search
import { Search, Briefcase, Plus, LayoutGrid, List } from "lucide-react";

const MentorshipHeader = ({ 
  stats, 
  search, 
  setSearch, 
  viewMode, 
  setViewMode, 
  role, 
  onAddNew 
}) => {
  return (
    <div className="bg-base-100 border-b border-base-300 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Title & Stats */}
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-base-content/10 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-base-content" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-base-content">Opportunities</h1>
                <p className="text-xs text-base-content/50">{stats.total} openings • {stats.new} new this week</p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
              <input
                type="text"
                placeholder="Search jobs, companies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input input-bordered input-sm w-full pl-10 bg-base-200/50"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="join border border-base-300 rounded-lg">
              <button onClick={() => setViewMode("list")} className={`btn btn-sm join-item border-0 ${viewMode === "list" ? "bg-base-content/10" : "bg-transparent"}`}>
                <List className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode("grid")} className={`btn btn-sm join-item border-0 ${viewMode === "grid" ? "bg-base-content/10" : "bg-transparent"}`}>
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            {(role === "admin" || role === "alumni") && (
              <button onClick={onAddNew} className="btn btn-neutral btn-sm gap-2">
                <Plus className="w-4 h-4" />
                Post
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorshipHeader;
