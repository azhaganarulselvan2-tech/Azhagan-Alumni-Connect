/**
 * Course Helper Utilities
 * Helper functions for course management and formatting
 */

import React from "react";
import { Tv, BookOpen, Globe, Monitor } from "lucide-react";

/**
 * Get platform-specific icon component
 * @param {string} platform - Platform name
 * @returns {React.Element} Icon element
 */
export const getPlatformIcon = (platform) => {
  const iconProps = { size: 16, className: "inline mr-1" };

  const platformMap = {
    Udemy: React.createElement(Tv, iconProps),
    Coursera: React.createElement(BookOpen, iconProps),
    "LinkedIn Learning": React.createElement(Globe, iconProps),
    edX: React.createElement(Monitor, iconProps),
    Udacity: React.createElement(Tv, iconProps),
    Codecademy: React.createElement(Globe, iconProps),
  };

  return platformMap[platform] || React.createElement(BookOpen, iconProps);
};

/**
 * Get platform color class
 * @param {string} platform - Platform name
 * @returns {string} Tailwind color class
 */
export const getPlatformColor = (platform) => {
  const colorMap = {
    Udemy: "badge-primary",
    Coursera: "badge-secondary",
    "LinkedIn Learning": "badge-accent",
    edX: "badge-warning",
    Udacity: "badge-error",
    Codecademy: "badge-info",
  };

  return colorMap[platform] || "badge-ghost";
};

/**
 * Validate course URL format
 * @param {string} url - URL to validate
 * @returns {boolean} Is valid URL
 */
export const isValidCourseURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Parse duration string to extract weeks/months
 * @param {string} duration - Duration string (e.g., "6 weeks", "2 months")
 * @returns {number} Duration in weeks
 */
export const parseDurationToWeeks = (duration) => {
  const weekMatch = duration.match(/(\d+)\s*weeks?/i);
  if (weekMatch) return parseInt(weekMatch[1]);

  const monthMatch = duration.match(/(\d+)\s*months?/i);
  if (monthMatch) return parseInt(monthMatch[1]) * 4;

  return 0;
};

/**
 * Calculate total roadmap duration
 * @param {Array} phases - Array of phases with courses
 * @returns {number} Total duration in weeks
 */
export const calculateRoadmapDurationWeeks = (phases) => {
  return phases.reduce((total, phase) => {
    const phaseDuration = phase.courses.reduce((sum, course) => {
      return sum + parseDurationToWeeks(course.duration);
    }, 0);
    return total + phaseDuration;
  }, 0);
};

/**
 * Format weeks to readable format
 * @param {number} weeks - Number of weeks
 * @returns {string} Formatted duration string
 */
export const formatWeeksToDuration = (weeks) => {
  if (weeks < 4) return `${weeks} weeks`;
  if (weeks < 52) return `${Math.round(weeks / 4)} months`;
  return `${(weeks / 52).toFixed(1)} years`;
};

/**
 * Count total courses in roadmap
 * @param {Array} phases - Array of phases
 * @returns {number} Total course count
 */
export const countTotalCourses = (phases) => {
  return phases.reduce((total, phase) => total + phase.courses.length, 0);
};

/**
 * Get difficulty level background color
 * @param {string} difficulty - Difficulty level
 * @returns {string} Tailwind class
 */
export const getDifficultyColor = (difficulty) => {
  const colorMap = {
    Beginner: "bg-success/10 text-success badge-success",
    Intermediate: "bg-warning/10 text-warning badge-warning",
    Advanced: "bg-error/10 text-error badge-error",
  };

  return colorMap[difficulty] || "badge-ghost";
};

/**
 * Get phase color based on phase number
 * @param {number} phaseNumber - Phase number (1-4)
 * @returns {object} Color configuration
 */
export const getPhaseColorConfig = (phaseNumber) => {
  const colorMap = {
    1: {
      badge: "badge-error",
      border: "border-error/30",
      bg: "bg-error/5",
      text: "text-error",
    },
    2: {
      badge: "badge-warning",
      border: "border-warning/30",
      bg: "bg-warning/5",
      text: "text-warning",
    },
    3: {
      badge: "badge-accent",
      border: "border-accent/30",
      bg: "bg-accent/5",
      text: "text-accent",
    },
    4: {
      badge: "badge-success",
      border: "border-success/30",
      bg: "bg-success/5",
      text: "text-success",
    },
  };

  return colorMap[phaseNumber] || colorMap[1];
};

/**
 * Sort courses by platform
 * @param {Array} courses - Array of courses
 * @returns {Array} Sorted courses
 */
export const sortCoursesByPlatform = (courses) => {
  const platformOrder = [
    "Udemy",
    "Coursera",
    "LinkedIn Learning",
    "edX",
    "Udacity",
    "Codecademy",
  ];

  return [...courses].sort(
    (a, b) =>
      platformOrder.indexOf(a.platform) - platformOrder.indexOf(b.platform)
  );
};

/**
 * Filter courses by platform
 * @param {Array} courses - Array of courses
 * @param {string} platform - Platform to filter by
 * @returns {Array} Filtered courses
 */
export const filterCoursesByPlatform = (courses, platform) => {
  return courses.filter((course) => course.platform === platform);
};

/**
 * Filter courses by difficulty
 * @param {Array} courses - Array of courses
 * @param {string} difficulty - Difficulty level
 * @returns {Array} Filtered courses
 */
export const filterCoursesByDifficulty = (courses, difficulty) => {
  return courses.filter((course) => course.difficulty === difficulty);
};

/**
 * Search courses by keyword
 * @param {Array} courses - Array of courses
 * @param {string} keyword - Search keyword
 * @returns {Array} Matching courses
 */
export const searchCourses = (courses, keyword) => {
  const lowerKeyword = keyword.toLowerCase();
  return courses.filter(
    (course) =>
      course.name.toLowerCase().includes(lowerKeyword) ||
      course.description.toLowerCase().includes(lowerKeyword) ||
      (course.topics && course.topics.join(" ").toLowerCase().includes(lowerKeyword)) ||
      course.platform.toLowerCase().includes(lowerKeyword)
  );
};

/**
 * Calculate average course duration
 * @param {Array} courses - Array of courses
 * @returns {number} Average duration in weeks
 */
export const calculateAverageDuration = (courses) => {
  if (courses.length === 0) return 0;
  const totalWeeks = courses.reduce((sum, course) => {
    return sum + parseDurationToWeeks(course.duration);
  }, 0);
  return totalWeeks / courses.length;
};

/**
 * Get courses with certificates
 * @param {Array} courses - Array of courses
 * @returns {Array} Courses with certificates
 */
export const getCoursesWithCertificates = (courses) => {
  return courses.filter((course) => course.hasCertificate);
};

/**
 * Generate course prerequisites chain
 * @param {Array} courses - Array of courses
 * @returns {Array} Prerequisite dependency order
 */
export const getPrerequisiteChain = (courses) => {
  const chainMap = new Map();
  const processed = new Set();

  const buildChain = (course) => {
    if (processed.has(course.name)) {
      return chainMap.get(course.name);
    }

    processed.add(course.name);
    const chain = [course];

    if (course.prerequisites && course.prerequisites !== "None") {
      const prereqCourse = courses.find(
        (c) =>
          c.name.toLowerCase() ===
          course.prerequisites.toLowerCase()
      );
      if (prereqCourse) {
        chain.unshift(...buildChain(prereqCourse));
      }
    }

    chainMap.set(course.name, chain);
    return chain;
  };

  return courses.map((course) => buildChain(course));
};

/**
 * Duplicate roadmap with new ID
 * @param {object} roadmap - Roadmap to duplicate
 * @returns {object} Duplicated roadmap with new ID
 */
export const duplicateRoadmap = (roadmap) => {
  return {
    ...roadmap,
    id: `roadmap-${Date.now()}`,
    departmentName: `${roadmap.departmentName} (Copy)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

/**
 * Export roadmap as CSV
 * @param {object} roadmap - Roadmap to export
 * @returns {string} CSV content
 */
export const exportRoadmapAsCSV = (roadmap) => {
  let csv = `Department: ${roadmap.departmentName}\n`;
  csv += `Description: ${roadmap.shortDescription}\n`;
  csv += `Total Duration: ${roadmap.totalDuration}\n`;
  csv += `Difficulty: ${roadmap.difficultyLevel}\n\n`;

  csv += "Phase,Course Name,Platform,Duration,Has Certificate,Topics\n";

  roadmap.phases.forEach((phase) => {
    phase.courses.forEach((course) => {
      csv += `${phase.phaseName},"${course.name}",${course.platform},${
        course.duration
      },${course.hasCertificate ? "Yes" : "No"},"${(course.topics || []).join("; ")}"\n`;
    });
  });

  return csv;
};

/**
 * Export roadmap as JSON
 * @param {object} roadmap - Roadmap to export
 * @returns {string} JSON string
 */
export const exportRoadmapAsJSON = (roadmap) => {
  return JSON.stringify(roadmap, null, 2);
};

/**
 * Download file
 * @param {string} content - File content
 * @param {string} filename - Filename
 * @param {string} type - MIME type
 */
export const downloadFile = (content, filename, type) => {
  const element = document.createElement("a");
  element.setAttribute(
    "href",
    `data:${type};charset=utf-8,${encodeURIComponent(content)}`
  );
  element.setAttribute("download", filename);
  element.style.display = "none";
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

/**
 * Validate roadmap structure
 * @param {object} roadmap - Roadmap to validate
 * @returns {object} Validation result with errors array
 */
export const validateRoadmap = (roadmap) => {
  const errors = [];

  if (!roadmap.departmentName || roadmap.departmentName.trim() === "") {
    errors.push("Department name is required");
  }

  if (!roadmap.phases || roadmap.phases.length === 0) {
    errors.push("At least one phase is required");
  }

  const hasAnyCourse = roadmap.phases?.some((p) => p.courses?.length > 0);
  if (!hasAnyCourse) {
    errors.push("At least one course is required");
  }

  roadmap.phases?.forEach((phase, idx) => {
    phase.courses?.forEach((course) => {
      if (!course.name || course.name.trim() === "") {
        errors.push(`Phase ${idx + 1}: Course name is required`);
      }
      if (!course.link || !isValidCourseURL(course.link)) {
        errors.push(`Phase ${idx + 1}: Valid course URL is required`);
      }
      if (!course.platform || course.platform.trim() === "") {
        errors.push(`Phase ${idx + 1}: Course platform is required`);
      }
    });
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export default {
  getPlatformIcon,
  getPlatformColor,
  isValidCourseURL,
  parseDurationToWeeks,
  calculateRoadmapDurationWeeks,
  formatWeeksToDuration,
  countTotalCourses,
  getDifficultyColor,
  getPhaseColorConfig,
  sortCoursesByPlatform,
  filterCoursesByPlatform,
  filterCoursesByDifficulty,
  searchCourses,
  calculateAverageDuration,
  getCoursesWithCertificates,
  getPrerequisiteChain,
  duplicateRoadmap,
  exportRoadmapAsCSV,
  exportRoadmapAsJSON,
  downloadFile,
  validateRoadmap,
};
