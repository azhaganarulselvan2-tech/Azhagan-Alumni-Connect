/**
 * AdminPanel - Admin dashboard tab navigation with display mode selector
 * Manages switching between View and Manage tabs with display options
 */

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Settings, Layout, LayoutList, TreePine } from "lucide-react";
import CourseRoadmapDisplay from "./CourseRoadmapDisplay";
import RoadmapManagement from "./RoadmapManagement";

const AdminPanel = ({
  roadmaps,
  selectedRoadmapId,
  onSelectRoadmap,
  displayMode,
  onDisplayModeChange,
  onEdit,
  onDelete,
  onDuplicate,
  onCreate,
}) => {
  const [activeTab, setActiveTab] = React.useState("view");

  const displayModes = [
    { id: "timeline", label: "Timeline", icon: LayoutList },
    { id: "carousel", label: "Carousel", icon: Layout },
    { id: "tree", label: "Tree", icon: TreePine },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4"
      >
        {/* Tabs */}
        <div className="tabs tabs-bordered">
          {[
            { id: "view", label: "View Roadmaps", icon: Eye },
            { id: "manage", label: "Manage Roadmaps", icon: Settings },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id)}
              className={`tab gap-2 ${activeTab === tab.id ? "tab-active" : ""}`}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Display Mode Selector (View Tab Only) */}
        {activeTab === "view" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-base-200/50 rounded-xl p-4 flex flex-wrap items-center gap-2"
          >
            <span className="font-semibold text-base-content text-sm">
              Display Mode:
            </span>

            <div className="flex gap-2 flex-wrap">
              {displayModes.map((mode) => {
                const Icon = mode.icon;
                return (
                  <motion.button
                    key={mode.id}
                    whileHover={!mode.disabled ? { scale: 1.05 } : {}}
                    whileTap={!mode.disabled ? { scale: 0.95 } : {}}
                    onClick={() => {
                      if (!mode.disabled) onDisplayModeChange(mode.id);
                    }}
                    disabled={mode.disabled}
                    className={`btn btn-sm gap-2 ${
                      displayMode === mode.id
                        ? "btn-primary"
                        : mode.disabled
                        ? "btn-disabled"
                        : "btn-ghost"
                    }`}
                    title={
                      mode.disabled
                        ? `${mode.label} display coming soon`
                        : undefined
                    }
                  >
                    <Icon size={16} />
                    <span>{mode.label}</span>

                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "view" && (
          <motion.div
            key="view-tab"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <CourseRoadmapDisplay
              roadmaps={roadmaps}
              selectedRoadmapId={selectedRoadmapId}
              onSelectRoadmap={onSelectRoadmap}
              displayMode={displayMode}
            />
          </motion.div>
        )}

        {activeTab === "manage" && (
          <motion.div
            key="manage-tab"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <RoadmapManagement
              roadmaps={roadmaps}
              onEdit={onEdit}
              onDelete={onDelete}
              onDuplicate={onDuplicate}
              onCreate={onCreate}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminPanel;
