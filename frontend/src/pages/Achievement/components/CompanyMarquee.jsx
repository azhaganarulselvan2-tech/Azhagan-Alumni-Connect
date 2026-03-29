// CompanyMarquee - Scrolling company logos
const CompanyMarquee = ({ companies }) => {
  return (
    <section className="py-12 bg-base-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <p className="text-center text-base-content/50 text-sm uppercase tracking-wider">
          Our alumni work at leading companies worldwide
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-marquee">
          {[...companies, ...companies].map((company, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-8 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all"
            >
              <img
                src={company.src}
                alt={company.name}
                className="h-10 w-auto object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                }}
              />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default CompanyMarquee;
