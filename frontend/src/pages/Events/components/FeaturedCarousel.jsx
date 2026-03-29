// FeaturedCarousel - Featured events carousel
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { formatFullDate } from "../utils/eventsHelpers";

const FeaturedCarousel = ({ events }) => {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 300;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScrollButtons, 300);
    }
  };

  useEffect(() => {
    checkScrollButtons();
  }, [events]);

  if (events.length === 0) return null;

  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-base-content mb-4">Featured Events</h2>
      <div className="relative group/carousel">
        {/* Left Scroll Button */}
        {canScrollLeft && (
          <button 
            onClick={() => scrollCarousel('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-base-100 border border-base-300 shadow-lg flex items-center justify-center hover:bg-base-200 transition-all opacity-0 group-hover/carousel:opacity-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div 
          ref={carouselRef}
          onScroll={checkScrollButtons}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
        >
          {events.map((event) => (
            <Link
              key={event.id}
              to={`/events/${event.id}`}
              className="flex-shrink-0 w-72 bg-base-100 border border-base-300 rounded-xl overflow-hidden hover:shadow-lg transition-all group"
            >
              <div className="flex gap-3 p-3">
                <img
                  src={event.photoUrl}
                  alt={event.title}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base-content line-clamp-2 text-sm group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-base-content/60 mt-1">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{event.location || 'TBD'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-base-content/60 mt-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatFullDate(event.date)}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Right Scroll Button */}
        {canScrollRight && events.length > 3 && (
          <button 
            onClick={() => scrollCarousel('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-base-100 border border-base-300 shadow-lg flex items-center justify-center hover:bg-base-200 transition-all opacity-0 group-hover/carousel:opacity-100"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </section>
  );
};

export default FeaturedCarousel;
