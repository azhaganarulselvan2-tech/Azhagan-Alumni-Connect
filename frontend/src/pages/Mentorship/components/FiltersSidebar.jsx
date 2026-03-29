// FiltersSidebar - Left sidebar with filters
import { TrendingUp, CheckCircle } from "lucide-react";
import { DOMAINS, TYPES } from "../data/mentorshipData";

const FiltersSidebar = ({ 
  typeFilter, 
  setTypeFilter, 
  domainFilter, 
  setDomainFilter, 
  stats 
}) => {
  return (
    <aside className="hidden lg:block w-56 shrink-0">
      <div className="sticky top-24 space-y-6">
        {/* Type Filter */}
        <div className="bg-base-100 rounded-xl p-4 border border-base-300">
          <h3 className="font-semibold text-sm text-base-content mb-3">Type</h3>
          <div className="space-y-1">
            {TYPES.map((type) => (
              <button
                key={type.value}
                onClick={() => setTypeFilter(type.value)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                  typeFilter === type.value ? "bg-base-content/10 text-base-content font-medium" : "text-base-content/60 hover:bg-base-200"
                }`}
              >
                {type.label}
                {typeFilter === type.value && <CheckCircle className="w-4 h-4 text-base-content/70" />}
              </button>
            ))}
          </div>
        </div>

        {/* Domain Filter */}
        <div className="bg-base-100 rounded-xl p-4 border border-base-300">
          <h3 className="font-semibold text-sm text-base-content mb-3">Domain</h3>
          <div className="space-y-1">
            {DOMAINS.map((domain) => {
              const Icon = domain.icon;
              return (
                <button
                  key={domain.value}
                  onClick={() => setDomainFilter(domain.value)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                    domainFilter === domain.value ? "bg-base-content/10 text-base-content font-medium" : "text-base-content/60 hover:bg-base-200"
                  }`}
                >
                  <Icon className="w-4 h-4 opacity-60" />
                  {domain.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-base-100 rounded-xl p-4 border border-base-300">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-base-content/60" />
            <span className="text-sm font-semibold text-base-content">Overview</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-base-content/60">Full-time</span>
              <span className="font-medium text-base-content">{stats.jobs}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-base-content/60">Internships</span>
              <span className="font-medium text-base-content">{stats.internships}</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FiltersSidebar;
