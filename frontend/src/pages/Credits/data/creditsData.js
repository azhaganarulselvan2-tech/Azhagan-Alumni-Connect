// Credits page data
import { Code2, Palette, Shield, GraduationCap, Cpu, GitCommit, Clock, Rocket, Zap, Star, Target } from "lucide-react";

export const teamMembers = [
  {
    id: "abhishek-vinod",
    name: "Abhishek Vinod",
    role: "Lead Developer",
    team: "Full Stack",
    tech: ["React", "Firebase", "Framer Motion", "Node.js"],
    bio: "Full-stack developer specializing in modern web applications. Passionate about creating seamless user experiences and scalable architectures.",
    avatar: "https://abhishek-vinod.pages.dev/ak.jpeg",
    github: "https://github.com/AbhishekVinod-dev",
    linkedin: "https://linkedin.com/in/abhishek-vinod-",
    icon: Code2,
    color: "from-blue-500 to-cyan-400",
    contributions: "Architecture, Frontend, Backend, Database"
  },
  {
    id: "azhagan",
    name: "A. Azhagan",
    role: "UI/UX Designer",
    team: "Design",
    tech: ["Figma", "Tailwind CSS", "UI/UX", "Prototyping"],
    bio: "Creative designer focused on building intuitive and beautiful interfaces. Believes design should be both functional and delightful.",
    avatar: "/azhagan.jpeg",
    github: "http://github.com/azhaganarulselvan2-tech",
    linkedin: "https://www.linkedin.com/in/azhagan-a-962948386/",
    icon: Palette,
    color: "from-purple-500 to-pink-400",
    contributions: "UI Design, User Experience, Visual Identity"
  },
  {
    id: "vibeesh-velavan",
    name: "Vibeesh Velavan",
    role: "CyberSecurity Lead",
    team: "Security",
    tech: ["Security", "Authentication", "Firestore", "Encryption"],
    bio: "CyberSecurity specialist ensuring system reliability and data protection. Enjoys solving complex security challenges.",
    avatar: "./vibeesh final.png",
    github: "https://github.com/michaelr",
    linkedin: "https://www.linkedin.com/in/vibeesh-velavan-srinivasan-696543388",
    icon: Shield,
    color: "from-emerald-500 to-teal-400",
    contributions: "Security Architecture, Auth Systems, Data Protection"
  },
  {
    id: "ashwini",
    name: "Ashwini C",
    role: "Project Mentor",
    team: "Mentorship",
    tech: ["Project Management", "Architecture", "Code Review"],
    bio: "Mentor with comprehensive understanding of software ecosystems. Guides the team to think in systems, not just components.",
    avatar: "./Ashwini ma'am.png",
    github: null,
    linkedin: "https://www.linkedin.com/in/dr-ashwini-c-b08b8245",
    icon: GraduationCap,
    color: "from-amber-500 to-orange-400",
    contributions: "Technical Guidance, Architecture Review, Mentorship"
  }
];

export const projectStats = [
  { label: "Lines of Code", value: "50000", suffix: "+", icon: Code2 },
  { label: "Components", value: "100", suffix: "+", icon: Cpu },
  { label: "Commits", value: "500", suffix: "+", icon: GitCommit },
  { label: "Hours of Work", value: "1200", suffix: "+", icon: Clock }
];

export const technologies = [
  { name: "React 18", icon: "⚛️", desc: "UI Framework" },
  { name: "Firebase", icon: "🔥", desc: "Backend & Auth" },
  { name: "Tailwind CSS", icon: "🎨", desc: "Styling" },
  { name: "DaisyUI", icon: "🌼", desc: "Components" },
  { name: "Framer Motion", icon: "✨", desc: "Animations" },
  { name: "Vite", icon: "⚡", desc: "Build Tool" }
];

export const milestones = [
  { title: "Project Kickoff", desc: "Initial planning and architecture design", icon: Rocket },
  { title: "Core Features", desc: "Authentication, directory, and events", icon: Zap },
  { title: "Advanced Features", desc: "Chat, fundraising, and mentorship", icon: Star },
  { title: "Launch Ready", desc: "Testing, optimization, and deployment", icon: Target }
];

export const getInitials = (name) => {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
};
