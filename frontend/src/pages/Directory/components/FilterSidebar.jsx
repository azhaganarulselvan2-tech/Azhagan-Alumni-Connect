// FilterSidebar - Directory filter sidebar
import { Upload, Download } from "lucide-react";
import { categories } from "../utils/directoryHelpers";

const FilterSidebar = ({ 
  activeFilter, 
  setActiveFilter, 
  stats,
  batches,
  selectedBatch,
  setSelectedBatch,
  role,
  onImport,
  onDownloadTemplate
}) => {
  return (
    <div className="bg-base-100 rounded-2xl shadow-sm p-4 sticky top-6">
      <h2 className="font-semibold text-base-content mb-4">Filter by Role</h2>
      
      <nav className="space-y-1">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeFilter === cat.id;
          const count = cat.id === 'all' ? stats.total : 
                       cat.id === 'alumni' ? stats.alumni :
                       cat.id === 'student' ? stats.students : stats.admins;
          
          return (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all ${
                isActive 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-base-content/70 hover:bg-base-200'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4" />
                {cat.label}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                isActive ? 'bg-primary text-primary-content' : 'bg-base-200'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Batch Filter */}
      {batches.length > 0 && (
        <div className="mt-6 pt-6 border-t border-base-200">
          <h3 className="text-sm font-medium text-base-content/60 mb-3">Passout Year</h3>
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="select select-bordered select-sm w-full"
          >
            <option value="">All Years</option>
            {batches.map(batch => (
              <option key={batch} value={batch}>Class of {batch}</option>
            ))}
          </select>
        </div>
      )}

      {/* Admin Actions */}
      {role === "admin" && (
        <div className="mt-6 pt-6 border-t border-base-200 space-y-2">
          <button
            onClick={onImport}
            className="btn btn-outline btn-sm w-full gap-2"
          >
            <Upload className="w-4 h-4" />
            Import Excel
          </button>
          <button
            onClick={onDownloadTemplate}
            className="btn btn-ghost btn-sm w-full gap-2"
          >
            <Download className="w-4 h-4" />
            Download Template
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;
