/**
 * RoadmapModal - Add/Edit roadmap modal with complete form
 * Handles creation and editing of course roadmaps with multi-phase support
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2, ChevronDown } from "lucide-react";

const RoadmapModal = ({
  isOpen,
  onClose,
  onSave,
  roadmap = null,
  platforms = [
    "Udemy",
    "Coursera",
    "LinkedIn Learning",
    "edX",
    "Udacity",
    "Codecademy",
  ],
}) => {
  const [formData, setFormData] = useState({
    departmentName: "",
    shortDescription: "",
    totalDuration: "",
    difficultyLevel: "Beginner",
    targetAudience: "",
    phases: [
      { phaseNumber: 1, phaseName: "Foundation", description: "", courses: [] },
      {
        phaseNumber: 2,
        phaseName: "Intermediate",
        description: "",
        courses: [],
      },
      { phaseNumber: 3, phaseName: "Advanced", description: "", courses: [] },
      {
        phaseNumber: 4,
        phaseName: "Certification",
        description: "",
        courses: [],
      },
    ],
  });

  const [expandedPhase, setExpandedPhase] = useState(null);
  const [errors, setErrors] = useState({});

  // Initialize form if editing
  useEffect(() => {
    if (roadmap) {
      setFormData(roadmap);
      setExpandedPhase(0);
    }
  }, [roadmap, isOpen]);

  const handleBasicFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const handlePhaseFieldChange = (phaseIdx, field, value) => {
    setFormData((prev) => ({
      ...prev,
      phases: prev.phases.map((phase, idx) =>
        idx === phaseIdx ? { ...phase, [field]: value } : phase
      ),
    }));
  };

  const handleCourseChange = (phaseIdx, courseIdx, field, value) => {
    setFormData((prev) => ({
      ...prev,
      phases: prev.phases.map((phase, pIdx) => {
        if (pIdx === phaseIdx) {
          return {
            ...phase,
            courses: phase.courses.map((course, cIdx) =>
              cIdx === courseIdx ? { ...course, [field]: value } : course
            ),
          };
        }
        return phase;
      }),
    }));
  };

  const addCourseToPhase = (phaseIdx) => {
    setFormData((prev) => ({
      ...prev,
      phases: prev.phases.map((phase, idx) => {
        if (idx === phaseIdx) {
          return {
            ...phase,
            courses: [
              ...phase.courses,
              {
                name: "",
                link: "",
                platform: "",
                duration: "",
                difficulty: "Beginner",
                description: "",
                topics: [],
                prerequisites: "",
                outcomes: [],
                hasCertificate: false,
              },
            ],
          };
        }
        return phase;
      }),
    }));
  };

  const removeCourseFromPhase = (phaseIdx, courseIdx) => {
    setFormData((prev) => ({
      ...prev,
      phases: prev.phases.map((phase, pIdx) => {
        if (pIdx === phaseIdx) {
          return {
            ...phase,
            courses: phase.courses.filter((_, cIdx) => cIdx !== courseIdx),
          };
        }
        return phase;
      }),
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.departmentName.trim()) {
      newErrors.departmentName = "Department name is required";
    }
    if (!formData.shortDescription.trim()) {
      newErrors.shortDescription = "Description is required";
    }
    if (!formData.totalDuration.trim()) {
      newErrors.totalDuration = "Total duration is required";
    }

    const hasAnyCourse = formData.phases.some((p) => p.courses.length > 0);
    if (!hasAnyCourse) {
      newErrors.courses = "Add at least one course to the roadmap";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
      setFormData({
        departmentName: "",
        shortDescription: "",
        totalDuration: "",
        difficultyLevel: "Beginner",
        targetAudience: "",
        phases: [
          { phaseNumber: 1, phaseName: "Foundation", description: "", courses: [] },
          {
            phaseNumber: 2,
            phaseName: "Intermediate",
            description: "",
            courses: [],
          },
          { phaseNumber: 3, phaseName: "Advanced", description: "", courses: [] },
          {
            phaseNumber: 4,
            phaseName: "Certification",
            description: "",
            courses: [],
          },
        ],
      });
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-base-100 rounded-2xl shadow-2xl w-full max-w-4xl my-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-base-300 sticky top-0 bg-base-100 rounded-t-2xl">
            <motion.h2 className="text-2xl font-bold text-base-content">
              {roadmap ? "Edit Roadmap" : "Create New Roadmap"}
            </motion.h2>
            <button
              onClick={onClose}
              className="btn btn-ghost btn-circle"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-200px)]">
            {/* Error Alert */}
            {Object.keys(errors).length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="alert alert-error"
              >
                <div>
                  <h3 className="font-bold">Validation Error</h3>
                  <div className="text-sm">
                    {Object.values(errors).map((err, i) => (
                      <div key={i}>• {err}</div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Basic Information */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 bg-base-200/50 rounded-xl p-4"
            >
              <h3 className="font-bold text-lg text-base-content">
                Basic Information
              </h3>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Department Name</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Computer Science Engineering"
                  className={`input input-bordered w-full ${
                    errors.departmentName ? "input-error" : ""
                  }`}
                  value={formData.departmentName}
                  onChange={(e) =>
                    handleBasicFieldChange("departmentName", e.target.value)
                  }
                />
                {errors.departmentName && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.departmentName}
                    </span>
                  </label>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Description</span>
                </label>
                <textarea
                  placeholder="Brief description of this roadmap"
                  className={`textarea textarea-bordered w-full h-24 ${
                    errors.shortDescription ? "textarea-error" : ""
                  }`}
                  value={formData.shortDescription}
                  onChange={(e) =>
                    handleBasicFieldChange("shortDescription", e.target.value)
                  }
                />
                {errors.shortDescription && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.shortDescription}
                    </span>
                  </label>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Duration</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 6 months"
                    className={`input input-bordered w-full ${
                      errors.totalDuration ? "input-error" : ""
                    }`}
                    value={formData.totalDuration}
                    onChange={(e) =>
                      handleBasicFieldChange("totalDuration", e.target.value)
                    }
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Difficulty</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    value={formData.difficultyLevel}
                    onChange={(e) =>
                      handleBasicFieldChange("difficultyLevel", e.target.value)
                    }
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Target Audience
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., CS Students"
                    className="input input-bordered w-full"
                    value={formData.targetAudience}
                    onChange={(e) =>
                      handleBasicFieldChange("targetAudience", e.target.value)
                    }
                  />
                </div>
              </div>
            </motion.div>

            {/* Phases and Courses */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3"
            >
              <h3 className="font-bold text-lg text-base-content">
                Learning Phases
              </h3>

              {formData.phases.map((phase, phaseIdx) => (
                <motion.div
                  key={phase.phaseNumber}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * phaseIdx }}
                  className="bg-base-200/50 rounded-xl overflow-hidden border border-base-300"
                >
                  {/* Phase Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPhase(
                        expandedPhase === phaseIdx ? null : phaseIdx
                      )
                    }
                    className="w-full px-4 py-4 flex items-center justify-between hover:bg-base-200 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`badge badge-lg ${
                          phaseIdx === 0
                            ? "badge-error"
                            : phaseIdx === 1
                            ? "badge-warning"
                            : phaseIdx === 2
                            ? "badge-accent"
                            : "badge-success"
                        }`}
                      >
                        Phase {phase.phaseNumber}
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-base-content">
                          {phase.phaseName}
                        </div>
                        <div className="text-sm text-base-content/60">
                          {phase.courses.length} course
                          {phase.courses.length !== 1 ? "s" : ""}
                        </div>
                      </div>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`transition-transform ${
                        expandedPhase === phaseIdx ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Phase Content */}
                  <AnimatePresence>
                    {expandedPhase === phaseIdx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-base-300 px-4 py-4 space-y-4 bg-base-100"
                      >
                        {/* Phase Name & Description */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="form-control">
                            <label className="label">
                              <span className="label-text text-sm">
                                Phase Name
                              </span>
                            </label>
                            <input
                              type="text"
                              className="input input-bordered input-sm w-full"
                              value={phase.phaseName}
                              onChange={(e) =>
                                handlePhaseFieldChange(
                                  phaseIdx,
                                  "phaseName",
                                  e.target.value
                                )
                              }
                            />
                          </div>

                          <div className="form-control">
                            <label className="label">
                              <span className="label-text text-sm">
                                Description
                              </span>
                            </label>
                            <input
                              type="text"
                              placeholder="What students learn in this phase"
                              className="input input-bordered input-sm w-full"
                              value={phase.description}
                              onChange={(e) =>
                                handlePhaseFieldChange(
                                  phaseIdx,
                                  "description",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>

                        {/* Courses List */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-base-content">
                              Courses
                            </span>
                            <button
                              type="button"
                              onClick={() => addCourseToPhase(phaseIdx)}
                              className="btn btn-sm btn-primary gap-1"
                            >
                              <Plus size={16} /> Add Course
                            </button>
                          </div>

                          {phase.courses.length === 0 ? (
                            <div className="text-center py-6 bg-base-200 rounded-lg">
                              <p className="text-base-content/50 text-sm">
                                No courses added yet
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {phase.courses.map((course, courseIdx) => (
                                <motion.div
                                  key={courseIdx}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: -10 }}
                                  className="bg-base-200/50 rounded-lg p-3 space-y-2 border border-base-300"
                                >
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    <input
                                      type="text"
                                      placeholder="Course name"
                                      className="input input-bordered input-sm w-full"
                                      value={course.name}
                                      onChange={(e) =>
                                        handleCourseChange(
                                          phaseIdx,
                                          courseIdx,
                                          "name",
                                          e.target.value
                                        )
                                      }
                                    />
                                    <input
                                      type="url"
                                      placeholder="Course URL"
                                      className="input input-bordered input-sm w-full"
                                      value={course.link}
                                      onChange={(e) =>
                                        handleCourseChange(
                                          phaseIdx,
                                          courseIdx,
                                          "link",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                    <select
                                      className="select select-bordered select-sm w-full"
                                      value={course.platform}
                                      onChange={(e) =>
                                        handleCourseChange(
                                          phaseIdx,
                                          courseIdx,
                                          "platform",
                                          e.target.value
                                        )
                                      }
                                    >
                                      <option value="">Select Platform</option>
                                      {platforms.map((p) => (
                                        <option key={p} value={p}>
                                          {p}
                                        </option>
                                      ))}
                                    </select>

                                    <input
                                      type="text"
                                      placeholder="Duration (e.g., 6 weeks)"
                                      className="input input-bordered input-sm w-full"
                                      value={course.duration}
                                      onChange={(e) =>
                                        handleCourseChange(
                                          phaseIdx,
                                          courseIdx,
                                          "duration",
                                          e.target.value
                                        )
                                      }
                                    />

                                    <label className="flex items-center gap-2 cursor-pointer">
                                      <input
                                        type="checkbox"
                                        className="checkbox checkbox-sm"
                                        checked={course.hasCertificate}
                                        onChange={(e) =>
                                          handleCourseChange(
                                            phaseIdx,
                                            courseIdx,
                                            "hasCertificate",
                                            e.target.checked
                                          )
                                        }
                                      />
                                      <span className="text-sm">
                                        Has Certificate
                                      </span>
                                    </label>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeCourseFromPhase(phaseIdx, courseIdx)
                                    }
                                    className="btn btn-ghost btn-xs gap-1 text-error w-full"
                                  >
                                    <Trash2 size={14} /> Remove Course
                                  </button>
                                </motion.div>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          </form>

          {/* Footer */}
          <div className="flex gap-3 p-6 border-t border-base-300 justify-end bg-base-100 rounded-b-2xl sticky bottom-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onClose}
              className="btn btn-ghost"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={handleSubmit}
              className="btn btn-primary gap-2"
            >
              <Plus size={18} />
              {roadmap ? "Update Roadmap" : "Create Roadmap"}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RoadmapModal;
