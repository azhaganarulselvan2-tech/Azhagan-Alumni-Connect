/**
 * CourseRoadmapDisplay - Student-facing roadmap view
 * Displays selected specialization roadmap with courses organized by phase
 */

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Clock, Users } from "lucide-react";
import PhaseSection from "./PhaseSection";
import RoadmapTreeView from "./RoadmapTreeView";

const CourseRoadmapDisplay = ({
  roadmaps,
  selectedRoadmapId,
  onSelectRoadmap,
  displayMode = "timeline",
}) => {
  const selectedRoadmap = roadmaps.find((r) => r.id === selectedRoadmapId);

  if (!selectedRoadmap) {
    return (
      <div className="text-center py-12 bg-base-200 rounded-xl">
        <BookOpen size={48} className="mx-auto mb-4 text-base-content/30" />
        <p className="text-base-content/50">No roadmap selected</p>
      </div>
    );
  }

  // Calculate statistics
  const totalCourses = selectedRoadmap.phases.reduce(
    (sum, phase) => sum + phase.courses.length,
    0
  );
  const avgDuration =
    totalCourses > 0
      ? selectedRoadmap.phases.reduce(
          (sum, phase) =>
            sum +
            phase.courses.reduce(
              (courseSum, course) =>
                courseSum + parseInt(course.duration.match(/\d+/)?.[0] || 0),
              0
            ),
          0
        ) / totalCourses
      : 0;

  return (
    <div className="space-y-8">
      {/* Roadmap Selector Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-base-100 rounded-2xl border border-base-300 p-6 shadow-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Selector */}
          <div>
            <label className="label">
              <span className="label-text font-semibold">
                Select Specialization
              </span>
            </label>
            <select
              value={selectedRoadmapId || ""}
              onChange={(e) => onSelectRoadmap(e.target.value)}
              className="select select-bordered w-full"
            >
              {roadmaps.map((roadmap) => (
                <option key={roadmap.id} value={roadmap.id}>
                  {roadmap.departmentName}
                </option>
              ))}
            </select>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="bg-primary/10 rounded-lg p-4 text-center border border-primary/20"
            >
              <div className="text-2xl font-bold text-primary">{totalCourses}</div>
              <div className="text-xs text-base-content/60 mt-1">Total Courses</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 }}
              className="bg-secondary/10 rounded-lg p-4 text-center border border-secondary/20"
            >
              <div className="flex items-center justify-center gap-1">
                <Clock size={20} className="text-secondary" />
              </div>
              <div className="text-xs text-base-content/60 mt-1">
                {avgDuration.toFixed(0)} weeks avg
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-accent/10 rounded-lg p-4 text-center border border-accent/20"
            >
              <div className="text-2xl font-bold text-accent">
                {selectedRoadmap.phases.length}
              </div>
              <div className="text-xs text-base-content/60 mt-1">Phases</div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Roadmap Description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-base-100 to-base-200 rounded-2xl border border-base-300 p-6"
      >
        <h2 className="text-2xl font-bold text-base-content mb-2">
          {selectedRoadmap.departmentName}
        </h2>
        <p className="text-base-content/70 mb-4">
          {selectedRoadmap.shortDescription}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-base-content">Duration:</span>
            <span className="text-base-content/70">{selectedRoadmap.totalDuration}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-base-content">Level:</span>
            <span className="badge badge-sm badge-primary">
              {selectedRoadmap.difficultyLevel}
            </span>
          </div>
          {selectedRoadmap.targetAudience && (
            <div className="flex items-center gap-2">
              <Users size={16} className="text-base-content/60" />
              <span className="text-base-content/70">
                {selectedRoadmap.targetAudience}
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Learning Path Title */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="text-center mb-8"
      >
        <h3 className="text-3xl font-bold text-base-content mb-2">
          Your Learning Journey
        </h3>
        <p className="text-base-content/60">
          Progress from foundational to advanced concepts through structured phases
        </p>

        {/* Progress Indicator */}
        <div className="mt-6 flex justify-center gap-2">
          {selectedRoadmap.phases.map((_, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 + idx * 0.05 }}
              className="h-2 w-8 bg-base-300 rounded-full"
            />
          ))}
        </div>
      </motion.div>

      {/* Phases Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`phases-${selectedRoadmapId}-${displayMode}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-8"
        >
          {displayMode === "tree" ? (
            <RoadmapTreeView roadmap={selectedRoadmap} />
          ) : displayMode === "carousel" ? (
            // Carousel mode - phases as accordion/tabs
            <div className="space-y-4">
              {selectedRoadmap.phases.map((phase, idx) => (
                <PhaseSection
                  key={phase.phaseNumber}
                  phase={phase}
                  index={idx}
                  totalPhases={selectedRoadmap.phases.length}
                  isLast={idx === selectedRoadmap.phases.length - 1}
                  displayMode={displayMode}
                />
              ))}
            </div>
          ) : (
            // Timeline mode - vertical flow
            <div className="relative">
              {/* Vertical connecting line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-secondary to-accent opacity-20" />

              {/* Phases */}
              <div className="relative space-y-12">
                {selectedRoadmap.phases.map((phase, idx) => (
                  <PhaseSection
                    key={phase.phaseNumber}
                    phase={phase}
                    index={idx}
                    totalPhases={selectedRoadmap.phases.length}
                    isLast={idx === selectedRoadmap.phases.length - 1}
                    displayMode={displayMode}
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Completion Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-success/10 border-2 border-success/30 rounded-2xl p-8 text-center"
      >
        <h3 className="text-2xl font-bold text-success mb-3">
          Complete Your Certification
        </h3>
        <p className="text-base-content/70 mb-4 max-w-2xl mx-auto">
          Complete all {totalCourses} courses across {selectedRoadmap.phases.length} phases
          to master {selectedRoadmap.departmentName} and earn industry-recognized
          certifications.
        </p>

        <div className="flex justify-center gap-8 mt-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <div className="text-3xl font-bold text-success">{totalCourses}</div>
            <div className="text-sm text-base-content/60">Courses</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.55 }}
            className="text-center"
          >
            <div className="text-3xl font-bold text-success">
              {selectedRoadmap.phases.length}
            </div>
            <div className="text-sm text-base-content/60">Phases</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <div className="text-3xl font-bold text-success">
              {selectedRoadmap.totalDuration}
            </div>
            <div className="text-sm text-base-content/60">Duration</div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default CourseRoadmapDisplay;
