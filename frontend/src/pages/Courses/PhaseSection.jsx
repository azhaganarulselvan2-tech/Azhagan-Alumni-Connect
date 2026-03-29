/**
 * PhaseSection - Displays a single learning phase with its courses
 * Reusable component for timeline/flow display
 */

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import CourseCard from "./CourseCard";

const phaseColorMap = {
  1: { badge: "badge-error", border: "border-error/30", bg: "bg-error/5" },
  2: { badge: "badge-warning", border: "border-warning/30", bg: "bg-warning/5" },
  3: { badge: "badge-accent", border: "border-accent/30", bg: "bg-accent/5" },
  4: { badge: "badge-success", border: "border-success/30", bg: "bg-success/5" },
};

const PhaseSection = ({
  phase,
  index,
  totalPhases,
  isLast,
  displayMode = "timeline",
}) => {
  const colors = phaseColorMap[phase.phaseNumber] || phaseColorMap[1];
  const phaseNames = {
    1: "Foundation",
    2: "Intermediate",
    3: "Advanced",
    4: "Capstone",
  };

  if (displayMode === "carousel") {
    // Carousel mode - one phase at a time
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="w-full"
      >
        <div className={`bg-base-100 rounded-2xl border-2 ${colors.border} ${colors.bg} p-8`}>
          <div className="flex items-center gap-3 mb-6">
            <span className={`badge badge-lg ${colors.badge}`}>
              Phase {phase.phaseNumber}
            </span>
            <h2 className="text-2xl font-bold text-base-content">
              {phase.phaseName}
            </h2>
          </div>

          {phase.description && (
            <p className="text-base-content/70 mb-6">{phase.description}</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {phase.courses.map((course, idx) => (
              <CourseCard
                key={course.id}
                course={course}
                level={phaseNames[phase.phaseNumber]}
                index={idx}
              />
            ))}
          </div>

          {phase.courses.length === 0 && (
            <div className="text-center py-8 text-base-content/50">
              <p>No courses added for this phase yet</p>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  // Timeline/Flow mode - all phases visible horizontally
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.2 }}
      viewport={{ once: true, margin: "-100px" }}
      className="flex flex-col items-center"
    >
      {/* Phase Header Badge */}
      <motion.div
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: index * 0.2 + 0.1 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <span className={`badge badge-lg font-bold px-4 py-3 ${colors.badge}`}>
          Phase {phase.phaseNumber}: {phase.phaseName}
        </span>
      </motion.div>

      {/* Phase Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.2 + 0.15 }}
        viewport={{ once: true }}
        className={`bg-gradient-to-br ${colors.bg} border-2 ${colors.border} rounded-2xl p-6 w-full mb-8 relative`}
      >
        {/* Description */}
        {phase.description && (
          <p className="text-sm text-base-content/70 mb-4 italic">
            {phase.description}
          </p>
        )}

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {phase.courses.map((course, idx) => (
            <CourseCard
              key={course.id}
              course={course}
              level={phaseNames[phase.phaseNumber]}
              index={idx}
            />
          ))}
        </div>

        {/* Empty State */}
        {phase.courses.length === 0 && (
          <div className="text-center py-8 text-base-content/40">
            <p className="text-sm">No courses in this phase</p>
          </div>
        )}

        {/* Course Count Badge */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: index * 0.2 + 0.25 }}
          viewport={{ once: true }}
          className="absolute -top-3 -right-3 bg-base-content/10 border-2 border-base-100 rounded-full w-12 h-12 flex items-center justify-center"
        >
          <span className="font-bold text-base-content">{phase.courses.length}</span>
        </motion.div>
      </motion.div>

      {/* Arrow to Next Phase */}
      {!isLast && (
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 mb-8"
        >
          <div className="h-8">
            <ArrowDown size={32} className="text-primary/60" />
          </div>
          <span className="text-xs font-semibold text-base-content/50 uppercase tracking-wider">
            Next Phase
          </span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default PhaseSection;
