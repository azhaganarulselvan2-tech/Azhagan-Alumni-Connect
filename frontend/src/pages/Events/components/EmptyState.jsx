// EmptyState - No events found
import { Calendar } from "lucide-react";

const EmptyState = () => {
  return (
    <div className="text-center py-16">
      <Calendar className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-base-content mb-2">No events found</h3>
      <p className="text-base-content/60 text-sm">
        Try adjusting your search or filters
      </p>
    </div>
  );
};

export default EmptyState;
