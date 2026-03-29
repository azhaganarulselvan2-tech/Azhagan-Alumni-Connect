// Chat helper functions and constants

export const REACTIONS = [
  { emoji: "👍", label: "Like" },
  { emoji: "❤️", label: "Love" },
  { emoji: "😂", label: "Haha" },
  { emoji: "🔥", label: "Fire" },
];

export const formatTime = (timestamp) => {
  if (!timestamp) return "";
  return timestamp.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

export const formatDate = (timestamp) => {
  if (!timestamp) return "";
  const date = timestamp.toDate();
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
};

export const getInitials = (name) => {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
};

export const getRoleStyle = (role) => {
  switch (role?.toLowerCase()) {
    case "admin": return { bg: "bg-error", text: "text-error", label: "Admin" };
    case "alumni": return { bg: "bg-primary", text: "text-primary", label: "Alumni" };
    case "student": return { bg: "bg-success", text: "text-success", label: "Student" };
    default: return { bg: "bg-neutral", text: "text-neutral", label: "Member" };
  }
};
