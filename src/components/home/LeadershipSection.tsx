import { useEffect, useRef, useState } from "react";
import { Linkedin, Twitter, Instagram } from "lucide-react";

const leaders = [
  {
    id: 1,
    name: "Alex Thompson",
    role: "Founder & CEO",
    image: "/PHOTOSHOOTS/DOT00375.JPG",
    socials: { linkedin: "#", twitter: "#", instagram: "#" },
  },
  {
    id: 2,
    name: "Jessica Williams",
    role: "Creative Director",
    image: "/PHOTOSHOOTS/DOT00571.JPG",
    socials: { linkedin: "#", twitter: "#", instagram: "#" },
  },
  {
    id: 3,
    name: "David Park",
    role: "Head of Production",
    image: "/PHOTOSHOOTS/DOT00800.JPG",
    socials: { linkedin: "#", twitter: "#", instagram: "#" },
  },
  {
    id: 4,
    name: "Maria Santos",
    role: "Marketing Lead",
    image: "/PHOTOSHOOTS/022A1481.jpg",
    socials: { linkedin: "#", twitter: "#", instagram: "#" },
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
            const index = parseInt(
              entry.target.getAttribute("data-index") || "0"
            );
            setVisibleItems((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = sectionRef.current?.querySelectorAll("[data-index]");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section-padding bg-card relative overflow-hidden"
      ref={sectionRef}
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
            Our Team
          </p>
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
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-lg mb-6 aspect-[3/4]">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                {/* Overlay - darkens on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Name and Role - appears on hover */}
                <div className="absolute inset-0 p-6 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <h3 className="text-2xl font-display text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 drop-shadow-lg">
                    {leader.name}
                  </h3>
                  <p className="text-primary text-sm uppercase tracking-wider font-semibold mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {leader.role}
                  </p>

                  {/* Divider */}
                  <div className="w-16 h-0.5 bg-primary mb-6 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>

                {/* Social Links */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <a
                    href={leader.socials.linkedin}
                    className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:scale-110 transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={leader.socials.twitter}
                    className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:scale-110 transition-all duration-300"
                    aria-label="Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                  <a
                    href={leader.socials.instagram}
                    className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:scale-110 transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} />
                  </a>
                </div>

                {/* Decorative border on hover */}
                <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/60 rounded-lg transition-all duration-500" />
              </div>

              {/* Info - visible by default */}
              <div className="text-center transform transition-all duration-500 group-hover:-translate-y-2">
                <h3 className="text-xl font-display text-foreground mb-1 transition-colors duration-300 group-hover:text-primary">
                  {leader.name}
                </h3>
                <p className="text-muted-foreground text-sm uppercase tracking-wider transition-colors duration-300 group-hover:text-foreground">
                  {leader.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
