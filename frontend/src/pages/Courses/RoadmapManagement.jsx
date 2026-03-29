/**
 * RoadmapManagement - Admin roadmap list and management interface
 * Handles CRUD operations: Create, Read, Update, Delete, Duplicate
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  MoreVertical,
  Edit2,
  Copy,
  Trash2,
  BookOpen,
  AlertCircle,
} from "lucide-react";

const RoadmapManagement = ({
  roadmaps,
  onEdit,
  onDelete,
  onDuplicate,
  onCreate,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);

  const filteredRoadmaps = roadmaps.filter((roadmap) =>
    roadmap.departmentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteConfirm = (id) => {
    onDelete(id);
    setDeletingId(null);
    setOpenDropdown(null);
  };

  return (
    <div className="space-y-6">
      {/* Header with Search and Create Button */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-base-content mb-2">
            Manage Roadmaps
          </h2>
          <p className="text-base-content/60">
            Create, edit, and manage learning pathway roadmaps
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onCreate}
          className="btn btn-primary gap-2"
        >
          <Plus size={20} /> New Roadmap
        </motion.button>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="form-control"
      >
        <input
          type="text"
          placeholder="Search roadmaps by department name..."
          className="input input-bordered w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </motion.div>

      {/* Roadmaps List */}
      <AnimatePresence mode="wait">
        {filteredRoadmaps.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center py-16 bg-base-200 rounded-2xl"
          >
            <BookOpen
              size={48}
              className="mx-auto mb-4 text-base-content/30"
            />
            <h3 className="text-xl font-semibold text-base-content mb-2">
              {roadmaps.length === 0
                ? "No roadmaps yet"
                : "No matching roadmaps"}
            </h3>
            <p className="text-base-content/60 mb-4">
              {roadmaps.length === 0
                ? "Create your first learning pathway roadmap"
                : "Try adjusting your search terms"}
            </p>
            {roadmaps.length === 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onCreate}
                className="btn btn-primary gap-2"
              >
                <Plus size={18} /> Create First Roadmap
              </motion.button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-4"
          >
            {filteredRoadmaps.map((roadmap, idx) => (
              <motion.div
                key={roadmap.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-base-100 border border-base-300 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  {/* Roadmap Info */}
                  <div className="flex-1">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.05 + 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <div
                        className={`p-3 rounded-lg flex-shrink-0 ${
                          idx % 4 === 0
                            ? "bg-primary/10"
                            : idx % 4 === 1
                            ? "bg-secondary/10"
                            : idx % 4 === 2
                            ? "bg-accent/10"
                            : "bg-success/10"
                        }`}
                      >
                        <BookOpen
                          size={24}
                          className={
                            idx % 4 === 0
                              ? "text-primary"
                              : idx % 4 === 1
                              ? "text-secondary"
                              : idx % 4 === 2
                              ? "text-accent"
                              : "text-success"
                          }
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-base-content">
                          {roadmap.departmentName}
                        </h3>
                        <p className="text-base-content/60 text-sm mt-1">
                          {roadmap.shortDescription}
                        </p>

                        {/* Stats Row */}
                        <div className="flex flex-wrap gap-4 mt-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-2xl font-bold text-primary">
                              {roadmap.phases.reduce(
                                (sum, p) => sum + p.courses.length,
                                0
                              )}
                            </span>
                            <span className="text-xs text-base-content/60">
                              Courses
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className="text-2xl font-bold text-secondary">
                              {roadmap.phases.length}
                            </span>
                            <span className="text-xs text-base-content/60">
                              Phases
                            </span>
                          </div>

                          <badge className="badge badge-sm">
                            {roadmap.difficultyLevel}
                          </badge>

                          {roadmap.totalDuration && (
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm text-base-content/60">
                                {roadmap.totalDuration}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Phases Preview */}
                        <div className="flex gap-1.5 mt-3 flex-wrap">
                          {roadmap.phases.map((phase, pIdx) => (
                            <motion.badge
                              key={pIdx}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{
                                delay: idx * 0.05 + pIdx * 0.03,
                              }}
                              className={`badge badge-sm ${
                                pIdx === 0
                                  ? "badge-error"
                                  : pIdx === 1
                                  ? "badge-warning"
                                  : pIdx === 2
                                  ? "badge-accent"
                                  : "badge-success"
                              }`}
                            >
                              {phase.phaseName}
                            </motion.badge>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Action Dropdown */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 + 0.1 }}
                    className="relative flex-shrink-0"
                  >
                    <div className="dropdown dropdown-end">
                      <button
                        tabIndex={0}
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === roadmap.id ? null : roadmap.id
                          )
                        }
                        className="btn btn-ghost btn-circle"
                        aria-label="Actions"
                      >
                        <MoreVertical size={20} />
                      </button>

                      {openDropdown === roadmap.id && (
                        <motion.ul
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          tabIndex={0}
                          className="dropdown-content menu bg-base-100 rounded-box shadow-lg border border-base-300 z-10"
                        >
                          <li>
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              onClick={() => {
                                onEdit(roadmap);
                                setOpenDropdown(null);
                              }}
                              className="flex items-center gap-2"
                            >
                              <Edit2 size={16} />
                              <span>Edit</span>
                            </motion.button>
                          </li>

                          <li>
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              onClick={() => {
                                onDuplicate(roadmap);
                                setOpenDropdown(null);
                              }}
                              className="flex items-center gap-2"
                            >
                              <Copy size={16} />
                              <span>Duplicate</span>
                            </motion.button>
                          </li>

                          <li>
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              onClick={() => setDeletingId(roadmap.id)}
                              className="flex items-center gap-2 text-error"
                            >
                              <Trash2 size={16} />
                              <span>Delete</span>
                            </motion.button>
                          </li>
                        </motion.ul>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Delete Confirmation Modal */}
                <AnimatePresence>
                  {deletingId === roadmap.id && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="mt-4 p-4 bg-error/10 border border-error/30 rounded-lg"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle
                          size={20}
                          className="text-error flex-shrink-0 mt-0.5"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-base-content">
                            Delete "{roadmap.departmentName}"?
                          </h4>
                          <p className="text-sm text-base-content/70 mt-1">
                            This action cannot be undone. All courses and phases
                            will be permanently deleted.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 justify-end mt-3">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setDeletingId(null)}
                          className="btn btn-ghost btn-sm"
                        >
                          Cancel
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() =>
                            handleDeleteConfirm(roadmap.id)
                          }
                          className="btn btn-error btn-sm"
                        >
                          Delete Roadmap
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RoadmapManagement;
