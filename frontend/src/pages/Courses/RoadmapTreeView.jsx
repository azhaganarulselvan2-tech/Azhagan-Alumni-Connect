/*
*
 * RoadmapTreeView - Interactive tree visualization for course roadmaps
 * Displays phases as branches and courses as leaf nodes
 */

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ExternalLink,
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
  X,
  CheckCircle,
  GitBranch,
} from "lucide-react";

/** Phase color tokens matching existing phaseColorMap */
const PHASE_COLORS = {
  1: {
    node: "bg-error text-error-content border-error",
    ring: "ring-error/40",
    line: "#f87272",
    glow: "shadow-error/30",
    badge: "badge-error",
    bg: "bg-error/5",
    border: "border-error/30",
    light: "bg-error/10",
  },
  2: {
    node: "bg-warning text-warning-content border-warning",
    ring: "ring-warning/40",
    line: "#fbbf24",
    glow: "shadow-warning/30",
    badge: "badge-warning",
    bg: "bg-warning/5",
    border: "border-warning/30",
    light: "bg-warning/10",
  },
  3: {
    node: "bg-accent text-accent-content border-accent",
    ring: "ring-accent/40",
    line: "#a78bfa",
    glow: "shadow-accent/30",
    badge: "badge-accent",
    bg: "bg-accent/5",
    border: "border-accent/30",
    light: "bg-accent/10",
  },
  4: {
    node: "bg-success text-success-content border-success",
    ring: "ring-success/40",
    line: "#4ade80",
    glow: "shadow-success/30",
    badge: "badge-success",
    bg: "bg-success/5",
    border: "border-success/30",
    light: "bg-success/10",
  },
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
  Udemy: "🎬",
  "LinkedIn Learning": "💼",
  edX: "🏛️",
  Udacity: "🚀",
  Codecademy: "👨‍💻",
};

/* ────────────────────────────────────────────────────────── */
/* Course Detail Modal                                        */
/* ────────────────────────────────────────────────────────── */
const CourseModal = ({ course, phase, onClose }) => {
  if (!course) return null;
  const colors = PHASE_COLORS[phase.phaseNumber] || PHASE_COLORS[1];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className={`bg-base-100 rounded-2xl border-2 ${colors.border} shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className={`p-5 ${colors.bg} border-b ${colors.border} rounded-t-2xl`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <span className={`badge badge-sm ${colors.badge} mb-2`}>
                  Phase {phase.phaseNumber}: {phase.phaseName}
                </span>
                <h3 className="text-lg font-bold text-base-content leading-tight">
                  {course.name}
                </h3>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="btn btn-sm btn-circle btn-ghost shrink-0"
              >
                <X size={16} />
              </motion.button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-5 space-y-4">
            {/* Metadata row */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="flex items-center gap-1 text-sm text-base-content/70">
                <Clock size={14} />
                {course.duration}
              </span>
              <span className="text-sm bg-base-200 px-2 py-0.5 rounded">
                {platformIconMap[course.platform] || "📌"} {course.platform}
              </span>
              {course.hasCertificate && (
                <span className="flex items-center gap-1 text-sm text-success">
                  <Award size={14} />
                  Certificate
                </span>
              )}
            </div>

            {/* Description */}
            <div>
              <h5 className="font-semibold text-sm mb-1 text-base-content">About</h5>
              <p className="text-sm text-base-content/70 leading-relaxed">
                {course.fullDescription || course.description}
              </p>
            </div>

            {/* Topics */}
            {course.topics && course.topics.length > 0 && (
              <div>
                <h5 className="font-semibold text-sm mb-2 text-base-content flex items-center gap-1">
                  <BookOpen size={14} />
                  Topics Covered
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {course.topics.map((topic, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-base-200 text-base-content/70 px-2 py-1 rounded-lg"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Outcomes */}
            {course.outcomes && course.outcomes.length > 0 && (
              <div>
                <h5 className="font-semibold text-sm mb-2 text-base-content">
                  What You'll Learn
                </h5>
                <ul className="space-y-1">
                  {course.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-base-content/70">
                      <CheckCircle size={14} className="mt-0.5 text-success shrink-0" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Certificate banner */}
            {course.hasCertificate && (
              <div className="bg-success/10 border border-success/20 rounded-xl p-3 flex items-center gap-2 text-success text-sm">
                <Award size={16} />
                Industry-recognized certification included
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="p-5 pt-0">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={course.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full gap-2"
            >
              <ExternalLink size={16} />
              Start Course
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* ────────────────────────────────────────────────────────── */
/* Course Leaf Node                                           */
/* ────────────────────────────────────────────────────────── */
const CourseLeaf = ({ course, phaseNumber, index, onSelect }) => {
  const colors = PHASE_COLORS[phaseNumber] || PHASE_COLORS[1];
  const icon = platformIconMap[course.platform] || "📌";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -8 }}
      transition={{ delay: index * 0.04, type: "spring", stiffness: 260, damping: 20 }}
      className="relative"
    >
      {/* Vertical connector line */}
      <div
        className="absolute -top-4 left-1/2 -translate-x-1/2 w-px h-4"
        style={{ backgroundColor: colors.line, opacity: 0.5 }}
      />

      <motion.button
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onSelect(course)}
        className={`group relative bg-base-100 border ${colors.border} rounded-xl p-3 text-left w-full 
          hover:shadow-lg transition-shadow duration-200 hover:${colors.light}`}
      >
        {/* Platform icon */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-base leading-none">{icon}</span>
          <span className="text-[10px] text-base-content/50 font-medium truncate max-w-[80px]">
            {course.platform}
          </span>
        </div>

        {/* Course name */}
        <p className="text-xs font-semibold text-base-content line-clamp-2 group-hover:text-primary transition-colors">
          {course.name}
        </p>

        {/* Duration + cert */}
        <div className="flex items-center gap-1.5 mt-2">
          <span className="text-[10px] text-base-content/50 flex items-center gap-0.5">
            <Clock size={10} />
            {course.duration}
          </span>
          {course.hasCertificate && (
            <Award size={10} className="text-success" />
          )}
        </div>

        {/* Hover CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center rounded-xl bg-base-100/80 backdrop-blur-sm"
        >
          <span className="text-xs font-semibold text-primary flex items-center gap-1">
            <BookOpen size={12} />
            View Details
          </span>
        </motion.div>
      </motion.button>
    </motion.div>
  );
};

/* ────────────────────────────────────────────────────────── */
/* Phase Branch Node                                          */
/* ────────────────────────────────────────────────────────── */
const PhaseBranch = ({ phase, index, totalPhases, onCourseSelect }) => {
  const [expanded, setExpanded] = useState(true);
  const colors = PHASE_COLORS[phase.phaseNumber] || PHASE_COLORS[1];
  const isLast = index === totalPhases - 1;

  return (
    <div className="flex flex-col items-center" style={{ minWidth: 180, maxWidth: 220, flex: 1 }}>
      {/* Vertical stem from root connector */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.3 + index * 0.08, duration: 0.3, transformOrigin: "top" }}
        className="w-px h-8 origin-top"
        style={{ backgroundColor: colors.line, opacity: 0.6 }}
      />

      {/* Phase Node */}
      <motion.button
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35 + index * 0.08, type: "spring", stiffness: 280, damping: 20 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setExpanded(!expanded)}
        className={`relative z-10 flex flex-col items-center gap-1 p-3 rounded-2xl border-2 
          ${colors.node} shadow-lg ${colors.glow} w-full
          ring-4 ${colors.ring} cursor-pointer select-none`}
      >
        <div className="font-bold text-sm">Phase {phase.phaseNumber}</div>
        <div className="text-xs opacity-80 font-medium">{phase.phaseName}</div>
        <div className="flex items-center gap-1 mt-1 text-[10px] opacity-70">
          <BookOpen size={10} />
          {phase.courses.length} course{phase.courses.length !== 1 ? "s" : ""}
          <motion.span
            animate={{ rotate: expanded ? 0 : -90 }}
            transition={{ duration: 0.2 }}
          >
            {expanded ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
          </motion.span>
        </div>
      </motion.button>

      {/* Course Leaves Container */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full overflow-hidden"
          >
            <div className="pt-4 flex flex-col items-center gap-3 w-full px-1">
              {phase.courses.length > 0 ? (
                phase.courses.map((course, idx) => (
                  <CourseLeaf
                    key={course.id || idx}
                    course={course}
                    phaseNumber={phase.phaseNumber}
                    index={idx}
                    onSelect={(c) => onCourseSelect(c, phase)}
                  />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-6 text-base-content/30 text-xs"
                >
                  No courses yet
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ────────────────────────────────────────────────────────── */
/* Main Tree View                                             */
/* ────────────────────────────────────────────────────────── */
const RoadmapTreeView = ({ roadmap }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedPhase, setSelectedPhase] = useState(null);

  const handleCourseSelect = useCallback((course, phase) => {
    setSelectedCourse(course);
    setSelectedPhase(phase);
  }, []);

  const handleModalClose = useCallback(() => {
    setSelectedCourse(null);
    setSelectedPhase(null);
  }, []);

  const totalCourses = roadmap.phases.reduce((sum, p) => sum + p.courses.length, 0);

  return (
    <>
      {/* Tree Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full overflow-x-auto pb-8"
      >
        <div className="min-w-[800px] w-full max-w-6xl mx-auto px-4">
          {/* Root Node */}
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
              className="bg-gradient-to-br from-primary to-secondary text-primary-content 
                rounded-2xl px-8 py-4 shadow-xl flex items-center gap-3 border-2 border-primary/30"
            >
              <GitBranch size={24} />
              <div className="text-center">
                <div className="font-bold text-lg leading-tight">{roadmap.departmentName}</div>
                <div className="text-xs opacity-75 mt-0.5">
                  {totalCourses} courses · {roadmap.phases.length} phases · {roadmap.totalDuration}
                </div>
              </div>
            </motion.div>

            {/* Horizontal branch bar */}
            <div className="relative flex items-start w-full mt-0">
              {/* Vertical stem from root */}
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.25, duration: 0.3, transformOrigin: "top" }}
                className="absolute left-1/2 -translate-x-1/2 w-px bg-base-content/20 origin-top"
                style={{ height: 28, top: 0 }}
              />

              {/* Horizontal connector line spanning all phase nodes */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.28, duration: 0.35, transformOrigin: "center" }}
                className="absolute bg-base-content/20 origin-center"
                style={{
                  height: 1,
                  top: 27,
                  left: `calc(${100 / (roadmap.phases.length * 2)}%)`,
                  right: `calc(${100 / (roadmap.phases.length * 2)}%)`,
                }}
              />

              {/* Phases row */}
              <div className="flex w-full gap-4 pt-7 px-4">
                {roadmap.phases.map((phase, idx) => (
                  <PhaseBranch
                    key={phase.phaseNumber}
                    phase={phase}
                    index={idx}
                    totalPhases={roadmap.phases.length}
                    onCourseSelect={handleCourseSelect}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-wrap justify-center gap-3 text-xs text-base-content/50"
          >
            <span className="flex items-center gap-1">
              <BookOpen size={12} />
              Click a phase to expand/collapse
            </span>
            <span>·</span>
            <span>Click a course card to see details</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Course Detail Modal */}
      {selectedCourse && selectedPhase && (
        <CourseModal
          course={selectedCourse}
          phase={selectedPhase}
          onClose={handleModalClose}
        />
      )}
    </>
  );
};

export default RoadmapTreeView;
