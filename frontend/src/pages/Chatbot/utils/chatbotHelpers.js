// Chatbot helper functions and constants
import { Calendar, Heart, Briefcase, Users } from "lucide-react";

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
};

export const examplePrompts = [
  { 
    text: "What events are coming up this month?", 
    icon: Calendar,
    desc: "View upcoming events"
  },
  { 
    text: "Show me active fundraising campaigns", 
    icon: Heart,
    desc: "Explore fundraisers"
  },
  { 
    text: "Find internship opportunities", 
    icon: Briefcase,
    desc: "Browse internships"
  },
  { 
    text: "List alumni from my batch", 
    icon: Users,
    desc: "Alumni directory"
  },
];

export const renderHTML = (htmlContent) => {
  return { __html: htmlContent };
};
