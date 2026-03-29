// Dashboard helper functions
import { Sun, Moon, CloudSun } from "lucide-react";

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return { text: "Good morning", icon: Sun };
  if (hour < 17) return { text: "Good afternoon", icon: CloudSun };
  return { text: "Good evening", icon: Moon };
};

export const formatDate = (dateString) => {
  if (!dateString) return "TBA";
  return new Date(dateString).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(amount);
};

export const getTimeAgo = (timestamp) => {
  if (!timestamp) return "Recently";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const diffHours = Math.floor((new Date() - date) / (1000 * 60 * 60));
  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffHours < 168) return `${Math.floor(diffHours / 24)}d ago`;
  return formatDate(timestamp);
};

export const quickStatsList = (stats) => [
  { label: "Events", value: stats.totalEvents, href: "/events" },
  { label: "Opportunities", value: stats.totalOpportunities, href: "/opportunities" },
  { label: "Campaigns", value: stats.totalCampaigns, href: "/fundraising" },
  { label: "Announcements", value: stats.totalAnnouncements, href: "/announcements" },
];

export const quickActionsList = [
  { label: "Events", href: "/events" },
  { label: "Jobs", href: "/opportunities" },
  { label: "Chat", href: "/chat" },
  { label: "Directory", href: "/directory" },
];
