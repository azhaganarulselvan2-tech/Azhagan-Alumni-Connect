// EventsHeader - Header with filters
import { Search, Plus } from "lucide-react";
import { filterOptions } from "../utils/eventsHelpers";

const EventsHeader = ({ 
  role, 
  search, 
  setSearch, 
  activeFilter, 
  setActiveFilter, 
  onAddNew 
}) => {
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 mt-12">
        <h1 className="text-2xl font-bold text-base-content pb-2 border-b-2 border-primary">All Events</h1>
        
        {role === "admin" && (
          <button
            onClick={onAddNew}
            className="btn btn-primary btn-sm gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Event
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {/* Status Filters */}
        <div className="flex gap-1">
          {filterOptions.map((filter) => (
            <button 
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeFilter === filter.id
                  ? "bg-base-200 text-base-content"
                  : "text-base-content/60 hover:bg-base-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="h-6 w-px bg-base-300"></div>

        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
          <input
            type="text"
            placeholder="Search by event name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input input-bordered input-sm w-full pl-9 bg-base-100"
          />
        </div>
      </div>
    </>
  );
};

export default EventsHeader;
