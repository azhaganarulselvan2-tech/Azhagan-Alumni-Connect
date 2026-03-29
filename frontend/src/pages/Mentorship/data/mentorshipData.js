// Mentorship page data
import { Globe, Code, Banknote, Heart, FlaskConical, BookOpen, Palette } from "lucide-react";

export const DOMAINS = [
  { value: "All", label: "All Domains", icon: Globe },
  { value: "Technology", label: "Technology", icon: Code },
  { value: "Finance", label: "Finance", icon: Banknote },
  { value: "Healthcare", label: "Healthcare", icon: Heart },
  { value: "Research", label: "Research", icon: FlaskConical },
  { value: "Education", label: "Education", icon: BookOpen },
  { value: "Design", label: "Design", icon: Palette },
];

export const TYPES = [
  { value: "All", label: "All" },
  { value: "Job", label: "Full-time" },
  { value: "Internship", label: "Internship" },
  { value: "Hackathon", label: "Hackathon" },
  { value: "Fellowship", label: "Fellowship" },
  { value: "Scholarship", label: "Scholarship" },
];

export const getDomainIcon = (domain) => 
  DOMAINS.find((d) => d.value.toLowerCase() === domain?.toLowerCase())?.icon || Globe;

export const formatDate = (timestamp) => {
  if (!timestamp) return "Recently";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const diff = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (diff < 7) return `${diff}d ago`;
  if (diff < 30) return `${Math.floor(diff / 7)}w ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export const calculateStats = (posts) => ({
  total: posts.length,
  jobs: posts.filter((p) => p.type?.toLowerCase() === "job").length,
  internships: posts.filter((p) => p.type?.toLowerCase() === "internship").length,
  new: posts.filter((p) => {
    if (!p.createdAt) return false;
    const date = p.createdAt.toDate ? p.createdAt.toDate() : new Date(p.createdAt);
    return (new Date() - date) / (1000 * 60 * 60 * 24) < 7;
  }).length,
});
