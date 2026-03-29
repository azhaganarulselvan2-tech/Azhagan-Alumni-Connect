// DirectoryHeader - Directory page header
import { Search, Plus, LayoutGrid, List } from "lucide-react";

const DirectoryHeader = ({ 
  role, 
  searchTerm, 
  setSearchTerm, 
  viewMode, 
  setViewMode, 
  onAddNew 
}) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-base-content pb-2 border-b-2 border-primary">Alumni Directory</h1>
      <div className="flex items-center gap-3">
        {/* View Toggle */}
        <div className="join">
          <button
            onClick={() => setViewMode("list")}
            className={`btn btn-sm join-item ${viewMode === "list" ? "btn-active" : "btn-ghost"}`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`btn btn-sm join-item ${viewMode === "grid" ? "btn-active" : "btn-ghost"}`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
        
        <div className="h-6 w-px bg-base-300 hidden sm:block"></div>
        
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
          <input
            type="text"
            placeholder="Search members..."
            className="input input-bordered input-sm pl-9 w-48 bg-base-100"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {role === "admin" && (
          <button
            onClick={onAddNew}
            className="btn btn-primary btn-sm gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Member
          </button>
        )}
      </div>
    </div>
  );
};

export default DirectoryHeader;
