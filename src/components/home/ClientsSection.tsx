import { useEffect, useRef, useState } from 'react';

const clients = [
  { name: 'Brand One', logo: 'BRAND' },
  { name: 'Corp Two', logo: 'CORP' },
  { name: 'Media Three', logo: 'MEDIA' },
  { name: 'Tech Four', logo: 'TECH' },
  { name: 'Style Five', logo: 'STYLE' },
  { name: 'Creative Six', logo: 'CREATE' },
];

const usps = [
  { number: '150+', label: 'Projects Completed' },
  { number: '50+', label: 'Happy Clients' },
  { number: '10+', label: 'Years Experience' },
  { number: '25+', label: 'Awards Won' },
];

const ClientsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-background relative overflow-hidden">
      {/* USPs */}
      <div className="container mx-auto mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {usps.map((usp, index) => (
            <div
              key={usp.label}
              className={`text-center transform transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <p className="text-5xl md:text-7xl font-display text-primary mb-2">{usp.number}</p>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">{usp.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Clients Marquee */}
      <div className="border-y border-border py-12 overflow-hidden">
        <div className="flex animate-marquee">
          {[...clients, ...clients].map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="flex-shrink-0 px-12 flex items-center justify-center"
            >
              <span className="text-3xl md:text-4xl font-display text-muted-foreground/50 hover:text-foreground transition-colors cursor-pointer">
                {client.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
