// Achievement page data
import { Users, Building, Award, Globe } from "lucide-react";

export const alumniAchievements = [
  {
    name: "Rahul Sharma",
    achievement: "Contributed to large-scale cloud solutions at Amazon",
    company: "Amazon",
    src: "src/assets/amazon.png",
    quote: "My education here prepared me for the challenges of working at a top tech company.",
    year: "2018",
    role: "Senior Cloud Architect"
  },
  {
    name: "Priya Verma",
    achievement: "Pursuing MS in AI at Stanford University",
    company: "Stanford University",
    src: "src/assets/tcs.jpeg",
    quote: "The research opportunities I got were invaluable for my academic journey.",
    year: "2019",
    role: "Research Scholar"
  },
  {
    name: "Arjun Nair",
    achievement: "Founded a Robotics Startup (AI Innovators Pvt Ltd.)",
    company: "AI Innovators",
    src: "src/assets/oracle.png",
    quote: "The entrepreneurial ecosystem here helped me turn my ideas into reality.",
    year: "2017",
    role: "Founder & CEO"
  },
  {
    name: "Sneha Patel",
    achievement: "Awarded 'Best Innovator 2024' at TCS",
    company: "TCS",
    src: "src/assets/tcs.jpeg",
    quote: "The industry connections I made during my studies were crucial for my career.",
    year: "2020",
    role: "Innovation Lead"
  },
];

export const companies = [
  { name: "TCS", src: "src/assets/tcs.jpeg" },
  { name: "Amazon", src: "src/assets/amazon.png" },
  { name: "Autodesk", src: "src/assets/autodesk.png" },
  { name: "Oracle", src: "src/assets/oracle.png" },
  { name: "State Street", src: "src/assets/state street.png" },
  { name: "L&T", src: "src/assets/L&T.png" },
  { name: "TCS", src: "src/assets/tcs.jpeg" },
  { name: "Amazon", src: "src/assets/amazon.png" },
  { name: "Autodesk", src: "src/assets/autodesk.png" },
  { name: "Oracle", src: "src/assets/oracle.png" },
];

export const testimonials = [
  {
    name: "Vikram Mehta",
    role: "Senior Engineer at Google",
    batch: "2016",
    quote: "The alumni network has been instrumental in my career growth. The connections I made here opened doors I never imagined possible.",
    rating: 5
  },
  {
    name: "Ananya Reddy",
    role: "Data Scientist at Microsoft",
    batch: "2019",
    quote: "The practical exposure and industry collaborations during my studies gave me a competitive edge in the job market.",
    rating: 5
  },
  {
    name: "Rajiv Kapoor",
    role: "Founder of TechVentures",
    batch: "2015",
    quote: "The mentorship and resources available to students are exceptional. They truly prepare you for real-world challenges.",
    rating: 5
  },
  {
    name: "Meera Krishnan",
    role: "Product Manager at Meta",
    batch: "2018",
    quote: "The diverse curriculum and hands-on projects gave me a strong foundation for my career in tech.",
    rating: 5
  },
  {
    name: "Aditya Singh",
    role: "CTO at FinTech Startup",
    batch: "2014",
    quote: "The entrepreneurship cell and startup culture here inspired me to build my own company.",
    rating: 5
  },
  {
    name: "Pooja Sharma",
    role: "AI Research Lead at NVIDIA",
    batch: "2017",
    quote: "The research labs and faculty mentorship were crucial in shaping my career in artificial intelligence.",
    rating: 5
  },
];

export const stats = [
  { number: "5000+", label: "Alumni Worldwide", icon: Users, color: "primary" },
  { number: "200+", label: "Partner Companies", icon: Building, color: "secondary" },
  { number: "95%", label: "Placement Rate", icon: Award, color: "accent" },
  { number: "50+", label: "Countries", icon: Globe, color: "info" },
];
