// JobOpportunities - Jobs list section
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Briefcase, Building, MapPin, Clock, ChevronRight } from "lucide-react";
import { getTimeAgo } from "../utils/dashboardHelpers";

const JobOpportunities = ({ opportunities }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-base-100 rounded-xl border border-base-300 overflow-hidden"
    >
      <div className="p-5 border-b border-base-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-base-200 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-base-content/50" />
          </div>
          <div>
            <h2 className="font-semibold text-base-content">Opportunities</h2>
            <p className="text-xs text-base-content/40">Latest openings</p>
          </div>
        </div>
        <Link to="/opportunities" className="btn btn-ghost btn-sm gap-1 text-base-content/60">
          View all <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="divide-y divide-base-200">
        {opportunities.length > 0 ? (
          opportunities.slice(0, 3).map((job) => (
            <div key={job.id} className="p-4 hover:bg-base-50 transition-colors group cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
                  <Building className="w-5 h-5 text-base-content/40" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-base-content">{job.title}</h3>
                  <p className="text-sm text-base-content/50">{job.company}</p>
                  <div className="flex items-center gap-3 text-xs text-base-content/40 mt-1">
                    {job.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {getTimeAgo(job.createdAt)}
                    </span>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-base-200 text-base-content/60">
                  {job.type || "Full-time"}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <Briefcase className="w-10 h-10 text-base-content/20 mx-auto mb-2" />
            <p className="text-sm text-base-content/50">No opportunities available</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default JobOpportunities;
