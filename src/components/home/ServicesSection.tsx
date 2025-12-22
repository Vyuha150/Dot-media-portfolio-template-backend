import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Film, Megaphone, Palette, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "Photo Shoots",
    description:
      "Professional photography that captures the essence of your brand with stunning visuals.",
    image: "/PHOTOSHOOTS/022A0848.jpg",
    link: "/works?category=photo-shoots",
  },
  {
    icon: Film,
    title: "Ad Films",
    description:
      "Cinematic commercials and brand films that tell compelling stories and drive engagement.",
    image: "/PHOTOSHOOTS/022A1481.jpg",
    link: "/works?category=ad-films",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Strategic digital campaigns that amplify your reach and convert audiences into customers.",
    image: "/CREATIVES/AQUA the park newspaper sizefront.jpg",
    link: "/works?category=digital-marketing",
  },
  {
    icon: Palette,
    title: "Branding",
    description:
      "Complete brand identity solutions that make your business stand out from the competition.",
    image: "/BRANDING/KFC_Branding.jpg",
    link: "/works?category=branding",
  },
];

const ServicesSection = () => {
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
      className="section-padding bg-background relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
            What We Do
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground">
            OUR <span className="text-primary">SERVICES</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Link
              key={service.title}
              to={service.link}
              data-index={index}
              className={`group relative overflow-hidden rounded-lg aspect-[4/3] md:aspect-[4/3] transform transition-all duration-700 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Background Image */}
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
              />

              {/* Base Gradient Overlay - stronger on mobile for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30 md:from-black/70 md:via-black/30 md:to-transparent" />

              {/* Overlay - appears on hover */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content Container - centered on mobile, bottom on desktop */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-center md:justify-end">
                {/* Icon - always visible, moves up on hover */}
                <div className="mb-3 md:mb-4 transform transition-all duration-500 group-hover:-translate-y-3">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center backdrop-blur-sm transition-all duration-500 group-hover:bg-primary group-hover:border-primary group-hover:scale-110">
                    <service.icon
                      className="text-primary transition-colors duration-500 group-hover:text-white"
                      size={20}
                    />
                  </div>
                </div>

                {/* Title - always visible, moves up and changes on hover */}
                <h3 className="text-xl md:text-2xl lg:text-3xl font-display text-white mb-2 md:mb-3 transform transition-all duration-500 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg">
                  {service.title}
                </h3>

                {/* Description - visible on mobile, slides up on desktop hover */}
                <p className="text-white/90 text-sm md:text-base mb-3 md:mb-4 line-clamp-2 md:line-clamp-none transform transition-all duration-500 md:translate-y-8 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:-translate-y-3">
                  {service.description}
                </p>

                {/* View Projects Link - hidden on mobile, slides up on desktop hover */}
                <div className="hidden md:flex items-center gap-2 text-primary font-medium transform transition-all duration-500 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:-translate-y-3">
                  <span className="text-white bg-primary px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 group-hover:bg-white group-hover:text-primary">
                    View Projects
                  </span>
                  <ArrowRight
                    size={18}
                    className="text-white transition-all duration-300 group-hover:translate-x-2 group-hover:text-primary"
                  />
                </div>
              </div>

              {/* Decorative border on hover */}
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-all duration-500" />
            </Link>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium uppercase tracking-wider"
          >
            <span>View All Services</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
