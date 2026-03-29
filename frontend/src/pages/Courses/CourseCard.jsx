/**
 * CourseCard - Individual course card component
 * Displays course details with expandable information and external link
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Clock,
  BookOpen,
  Award,
  CheckCircle,
} from "lucide-react";
import { getPlatformIcon } from "./utils/course-helpers";

const CourseCard = ({ course, level, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const difficultyColors = {
    Foundation: "badge-error",
    Intermediate: "badge-warning",
    Advanced: "badge-accent",
    Certification: "badge-success",
  };

  const platformIconMap = {
    Coursera: "🎓",
    NPTEL: "📚",
    AWS: "☁️",
    Google: "🔍",
    Microsoft: "🪟",
    Azure: "☁️",
    Cisco: "🔗",
    IBM: "🖥️",
    Arduino: "⚙️",
    freeCodeCamp: "📖",
  };

  const platformIcon =
    platformIconMap[course.platform] || getPlatformIcon(course.platform);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      className="bg-base-100 rounded-xl border border-base-300 hover:border-primary transition-all hover:shadow-lg group overflow-hidden"
    >
      {/* Card Header */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <motion.h4
              layoutId={`course-title-${course.id}`}
              className="font-semibold text-base-content line-clamp-2 group-hover:text-primary cursor-pointer"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {course.name}
            </motion.h4>
          </div>
          <span className="text-xl shrink-0 opacity-60 group-hover:opacity-100">
            {platformIcon}
          </span>
        </div>

        <p className="text-sm text-base-content/60 line-clamp-2 mb-3">
          {course.description}
        </p>

        {/* Metadata Row */}
        <div className="flex items-center gap-3 flex-wrap mb-3">
          <span className={`badge ${difficultyColors[level] || "badge-primary"}`}>
            {level}
          </span>
          <span className="flex items-center gap-1 text-xs text-base-content/60">
            <Clock size={14} />
            {course.duration}
          </span>
          <span className="text-xs text-base-content/60 px-2 py-1 bg-base-200 rounded">
            {course.platform}
          </span>
          {course.hasCertificate && (
            <span className="flex items-center gap-1 text-xs text-success">
              <Award size={14} />
              Certificate
            </span>
          )}
        </div>

        {/* Topics Preview */}
        {course.topics && course.topics.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {course.topics.slice(0, 2).map((topic, idx) => (
              <span key={idx} className="text-xs bg-base-200 text-base-content/70 px-2 py-1 rounded">
                {topic}
              </span>
            ))}
            {course.topics.length > 2 && (
              <span className="text-xs text-base-content/50 px-2 py-1">
                +{course.topics.length - 2} more
              </span>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(course.link, "_blank")}
            className="btn btn-sm btn-primary flex-1 gap-1"
          >
            <ExternalLink size={16} />
            Start Course
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="btn btn-sm btn-outline"
          >
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={16} />
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-base-300 bg-base-content/[0.01] p-4 space-y-3"
          >
            {/* Full Description */}
            <div>
              <h5 className="font-semibold text-sm mb-2 text-base-content">
                About This Course
              </h5>
              <p className="text-sm text-base-content/70 leading-relaxed">
                {course.fullDescription || course.description}
              </p>
            </div>

            {/* All Topics */}
            {course.topics && course.topics.length > 0 && (
              <div>
                <h5 className="font-semibold text-sm mb-2 text-base-content flex items-center gap-1">
                  <BookOpen size={14} />
                  Topics Covered
                </h5>
                <div className="flex flex-wrap gap-2">
                  {course.topics.map((topic, idx) => (
                    <span key={idx} className="text-xs bg-base-200 text-base-content/70 px-2 py-1 rounded">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Prerequisites */}
            {course.prerequisites && course.prerequisites.length > 0 && (
              <div>
                <h5 className="font-semibold text-sm mb-2 text-base-content">
                  Prerequisites
                </h5>
                <ul className="text-sm text-base-content/70 space-y-1">
                  {course.prerequisites.map((prerequisite, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle size={14} className="mt-0.5 text-success flex-shrink-0" />
                      {prerequisite}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Key Learning Outcomes */}
            {course.outcomes && course.outcomes.length > 0 && (
              <div>
                <h5 className="font-semibold text-sm mb-2 text-base-content">
                  What You'll Learn
                </h5>
                <ul className="text-sm text-base-content/70 space-y-1">
                  {course.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle size={14} className="mt-0.5 text-success flex-shrink-0" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Certificate Info */}
            {course.hasCertificate && (
              <div className="bg-success/10 border border-success/20 rounded-lg p-3">
                <div className="flex items-center gap-2 text-success text-sm">
                  <Award size={16} />
                  <span>Industry-recognized certification included</span>
                </div>
              </div>
            )}

            {/* Course Link Display */}
            <div className="bg-base-200/50 rounded-lg p-3">
              <p className="text-xs text-base-content/60 mb-1">Course Link:</p>
              <a
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:underline break-all flex items-center gap-1"
              >
                {course.link}
                <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CourseCard;
