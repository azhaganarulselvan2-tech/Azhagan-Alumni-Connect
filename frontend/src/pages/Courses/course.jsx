/**
 * Course Roadmap Page
 * Main page component for course specialization roadmaps
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Plus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import CourseRoadmapDisplay from "./CourseRoadmapDisplay";
import AdminPanel from "./AdminPanel";
import RoadmapModal from "./RoadmapModal";
import { defaultRoadmaps } from "./data/course-roadmaps-data";

export default function Course() {
  const { role } = useAuth();

  // State Management
  const [roadmaps, setRoadmaps] = useState(defaultRoadmaps);
  const [selectedRoadmapId, setSelectedRoadmapId] = useState(defaultRoadmaps[0]?.id || null);
  const [showModal, setShowModal] = useState(false);
  const [editingRoadmap, setEditingRoadmap] = useState(null);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [displayMode, setDisplayMode] = useState("timeline");

  const [form, setForm] = useState({
    departmentName: "",
    shortDescription: "",
    totalDuration: "1 year",
    difficultyLevel: "Mixed",
    targetAudience: "",
    phases: [
      { phaseNumber: 1, phaseName: "Foundation", description: "", courses: [] },
      { phaseNumber: 2, phaseName: "Intermediate", description: "", courses: [] },
      { phaseNumber: 3, phaseName: "Advanced", description: "", courses: [] },
      { phaseNumber: 4, phaseName: "Capstone", description: "", courses: [] },
    ],
  });

  const selectedRoadmap = roadmaps.find((r) => r.id === selectedRoadmapId);

  // Clear messages after 5 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleOpenModal = (roadmap = null) => {
    if (roadmap) {
      setEditingRoadmap(roadmap);
      setForm(roadmap);
    } else {
      setEditingRoadmap(null);
      setForm({
        departmentName: "",
        shortDescription: "",
        totalDuration: "1 year",
        difficultyLevel: "Mixed",
        targetAudience: "",
        phases: [
          { phaseNumber: 1, phaseName: "Foundation", description: "", courses: [] },
          { phaseNumber: 2, phaseName: "Intermediate", description: "", courses: [] },
          { phaseNumber: 3, phaseName: "Advanced", description: "", courses: [] },
          { phaseNumber: 4, phaseName: "Capstone", description: "", courses: [] },
        ],
      });
    }
    setError(null);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingRoadmap(null);
    setError(null);
  };

  const handleSaveRoadmap = async (e) => {
    e.preventDefault();
    setError(null);

    if (!form.departmentName.trim()) {
      setError("Department name is required");
      return;
    }

    const hasAnyCourse = form.phases.some((phase) => phase.courses.length > 0);
    if (!hasAnyCourse) {
      setError("Add at least one course to any phase");
      return;
    }

    try {
      if (editingRoadmap) {
        setRoadmaps((prev) =>
          prev.map((r) =>
            r.id === editingRoadmap.id
              ? {
                  ...form,
                  id: r.id,
                  updatedAt: new Date().toISOString(),
                }
              : r
          )
        );
        setSuccessMessage(`${form.departmentName} roadmap updated successfully!`);
      } else {
        const newRoadmap = {
          ...form,
          id: `roadmap-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        };
        setRoadmaps((prev) => [...prev, newRoadmap]);
        setSelectedRoadmapId(newRoadmap.id);
        setSuccessMessage(`${form.departmentName} roadmap created successfully!`);
      }

      handleCloseModal();
    } catch (err) {
      console.error("Error saving roadmap:", err);
      setError("Failed to save roadmap. Please try again.");
    }
  };

  const handleDeleteRoadmap = (id) => {
    if (window.confirm("Are you sure you want to delete this roadmap?")) {
      try {
        setRoadmaps((prev) => prev.filter((r) => r.id !== id));
        if (selectedRoadmapId === id) {
          setSelectedRoadmapId(roadmaps[0]?.id || null);
        }
        setSuccessMessage("Roadmap deleted successfully");
      } catch (error) {
        console.error("Error deleting roadmap:", error);
        setError("Failed to delete roadmap");
      }
    }
  };

  const handleDuplicateRoadmap = (roadmap) => {
    const duplicated = {
      ...roadmap,
      id: `roadmap-${Date.now()}`,
      departmentName: `${roadmap.departmentName} (Copy)`,
      createdAt: new Date().toISOString(),
    };
    setRoadmaps((prev) => [...prev, duplicated]);
    setSuccessMessage(`${roadmap.departmentName} duplicated successfully`);
  };

  // Non-admin user view
  if (!role || role !== "admin") {
    return (
      <div className="min-h-screen bg-base-100">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary to-secondary text-primary-content py-12 px-4"
        >
          <div className="container mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen size={40} />
              <h1 className="text-4xl font-bold">Learning Roadmaps</h1>
            </div>
            <p className="text-lg opacity-90">
              Explore structured learning paths for your specialization
            </p>
          </div>
        </motion.div>

        <div className="container mx-auto px-4 py-12">
          <CourseRoadmapDisplay
            roadmaps={roadmaps}
            selectedRoadmapId={selectedRoadmapId}
            onSelectRoadmap={setSelectedRoadmapId}
            displayMode={displayMode}
          />
        </div>
      </div>
    );
  }

  // Admin user view
  return (
    <div className="min-h-screen bg-base-100">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary to-secondary text-primary-content py-12 px-4"
      >
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen size={40} />
            <h1 className="text-4xl font-bold">Course Roadmaps</h1>
          </div>
          <p className="text-lg opacity-90">
            Manage learning pathways for different specializations
          </p>
        </div>
      </motion.div>

      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 alert alert-success shadow-lg z-50 max-w-sm"
          >
            <span>{successMessage}</span>
          </motion.div>
        )}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 alert alert-error shadow-lg z-50 max-w-sm"
          >
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 py-12">
        <AdminPanel
          roadmaps={roadmaps}
          selectedRoadmapId={selectedRoadmapId}
          onSelectRoadmap={setSelectedRoadmapId}
          displayMode={displayMode}
          onDisplayModeChange={setDisplayMode}
          onEdit={handleOpenModal}
          onDelete={handleDeleteRoadmap}
          onDuplicate={handleDuplicateRoadmap}
          onCreate={() => handleOpenModal()}
        />
      </div>

      <RoadmapModal
        isOpen={showModal}
        roadmap={editingRoadmap}
        onClose={handleCloseModal}
        onSave={handleSaveRoadmap}
      />
    </div>
  );
}
