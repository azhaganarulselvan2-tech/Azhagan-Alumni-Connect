// Announcement helper functions and constants
import { Megaphone, GraduationCap, UserCircle, Shield } from "lucide-react";

export const categories = [
  { id: "all", label: "All Announcements", icon: Megaphone, color: "primary" },
  { id: "student", label: "For Students", icon: GraduationCap, color: "success" },
  { id: "alumni", label: "For Alumni", icon: UserCircle, color: "info" },
  { id: "admin", label: "Admin Only", icon: Shield, color: "error" },
];

export const getCategoryConfig = (targetRole) => {
  return categories.find(c => c.id === targetRole) || categories.find(c => c.id === "all");
};

export const formatDate = (timestamp) => {
  if (!timestamp?.toDate) return "Just now";
  const date = timestamp.toDate();
  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const formatFullDate = (timestamp) => {
  if (!timestamp?.toDate) return "Just now";
  return timestamp.toDate().toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};
