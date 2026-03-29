// Achievement.jsx - Product Grade Alumni Achievements
import {
  HeroSection,
  StatsSection,
  CompanyMarquee,
  FeaturedAlumni,
  TestimonialsMarquee,
  PlacementPartners,
  CTASection
} from "./components";
import { 
  alumniAchievements, 
  companies, 
  testimonials, 
  stats 
} from "./data/achievementData";

const Achievement = () => {
  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <StatsSection stats={stats} />

      {/* Company Marquee */}
      <CompanyMarquee companies={companies} />

      {/* Featured Achievements */}
      <FeaturedAlumni alumni={alumniAchievements} />

      {/* Testimonials Marquee Section */}
      <TestimonialsMarquee testimonials={testimonials} />

      {/* Placement Partners */}
      <PlacementPartners companies={companies} />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Achievement;
