import { useEffect, useRef, useState } from 'react';
import { Linkedin, Twitter, Instagram } from 'lucide-react';

const leaders = [
  {
    id: 1,
    name: 'Alex Thompson',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    socials: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    id: 2,
    name: 'Jessica Williams',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
    socials: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    id: 3,
    name: 'David Park',
    role: 'Head of Production',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
    socials: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    id: 4,
    name: 'Maria Santos',
    role: 'Marketing Lead',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
    socials: { linkedin: '#', twitter: '#', instagram: '#' },
  },
];

const LeadershipSection = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleItems((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = sectionRef.current?.querySelectorAll('[data-index]');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding bg-card relative overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">Our Team</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground">
            MEET THE <span className="text-primary">LEADERSHIP</span>
          </h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={leader.id}
              data-index={index}
              className={`group relative transform transition-all duration-700 ${
                visibleItems.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-lg mb-6 aspect-[3/4]">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />

                {/* Social Links */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-3 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <a
                    href={leader.socials.linkedin}
                    className="w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={leader.socials.twitter}
                    className="w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                  <a
                    href={leader.socials.instagram}
                    className="w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="text-xl font-display text-foreground mb-1">{leader.name}</h3>
                <p className="text-muted-foreground text-sm uppercase tracking-wider">{leader.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
