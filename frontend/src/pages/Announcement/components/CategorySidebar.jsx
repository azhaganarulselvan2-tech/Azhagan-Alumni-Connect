// CategorySidebar - Left sidebar with categories and quick stats
import { categories } from "../utils/announcementHelpers";

const CategorySidebar = ({ 
  activeFilter, 
  setActiveFilter, 
  messages, 
  pinnedCount 
}) => {
  const getCategoryCount = (categoryId) => {
    if (categoryId === "all") return messages.length;
    return messages.filter(m => m.targetRole === categoryId).length;
  };

  return (
    <div className="lg:col-span-3">
      <div className="bg-base-100 rounded-2xl shadow-sm p-4 sticky top-6">
        <h2 className="font-semibold text-base-content mb-4">Category</h2>
        
        <nav className="space-y-1">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const count = getCategoryCount(cat.id);
            const isActive = activeFilter === cat.id;
            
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
                  <Icon className={`w-4 h-4 ${isActive ? `text-${cat.color}` : ''}`} />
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

        {/* Quick Stats */}
        <div className="mt-6 pt-6 border-t border-base-200">
          <h3 className="text-sm font-medium text-base-content/60 mb-3">Quick Stats</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-base-content/60">Total Posts</span>
              <span className="font-medium">{messages.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-base-content/60">Urgent</span>
              <span className="font-medium text-error">{pinnedCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategorySidebar;
