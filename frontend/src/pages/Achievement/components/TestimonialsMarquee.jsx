// TestimonialsMarquee - Scrolling testimonials in two rows
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const getInitials = (name) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
};

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="flex-shrink-0 w-96 mx-3">
      <div className="bg-base-200 rounded-2xl p-5 h-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="avatar placeholder">
            <div className="bg-neutral text-neutral-content rounded-full w-11 h-11">
              <span className="text-sm font-medium">{getInitials(testimonial.name)}</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-base-content text-sm">{testimonial.name}</h4>
            <p className="text-xs text-base-content/60">{testimonial.role}</p>
          </div>
          <span className="ml-auto px-2 py-0.5 rounded bg-base-300 text-xs text-base-content/60">
            '{testimonial.batch.slice(-2)}
          </span>
        </div>
        <p className="text-sm text-base-content/70 leading-relaxed">
          "{testimonial.quote}"
        </p>
        <div className="flex gap-0.5 mt-3">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-warning text-warning" />
          ))}
        </div>
      </div>
    </div>
  );
};

const TestimonialsMarquee = ({ testimonials }) => {
  return (
    <section className="py-16 bg-base-100">
      <div className="max-w-7xl mx-auto px-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-base-content mb-2">
            What Our Alumni Say
          </h2>
          <p className="text-base-content/60">
            Hear from our graduates about their experiences and journeys
          </p>
        </motion.div>
      </div>

      {/* Testimonials Marquee - Row 1 (Left to Right) */}
      <div className="relative overflow-hidden mb-6">
        <div className="flex animate-testimonial-marquee">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard key={`row1-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>

      {/* Testimonials Marquee - Row 2 (Right to Left) */}
      <div className="relative overflow-hidden">
        <div className="flex animate-testimonial-marquee-reverse">
          {[...testimonials.slice().reverse(), ...testimonials.slice().reverse()].map((testimonial, index) => (
            <TestimonialCard key={`row2-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes testimonial-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes testimonial-marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-testimonial-marquee {
          animation: testimonial-marquee 40s linear infinite;
        }
        .animate-testimonial-marquee-reverse {
          animation: testimonial-marquee-reverse 40s linear infinite;
        }
        .animate-testimonial-marquee:hover,
        .animate-testimonial-marquee-reverse:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsMarquee;
