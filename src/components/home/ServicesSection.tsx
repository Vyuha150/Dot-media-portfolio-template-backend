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
              className={`group relative overflow-hidden rounded-lg aspect-[4/3] transform transition-all duration-700 ${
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
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                {/* Icon */}
                <div className="mb-4 transform transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                    <service.icon className="text-primary" size={24} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-display text-foreground mb-3 transform transition-transform duration-500 group-hover:-translate-y-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-4 transform transition-all duration-500 opacity-80 group-hover:opacity-100 group-hover:-translate-y-2">
                  {service.description}
                </p>

                {/* Link - Hidden on mobile */}
                <div className="hidden md:flex items-center gap-2 text-primary font-medium transform transition-all duration-500 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                  <span>View Projects</span>
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-2 transition-transform"
                  />
                </div>
              </div>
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
