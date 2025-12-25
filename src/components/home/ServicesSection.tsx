import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Camera,
  Film,
  Megaphone,
  Palette,
  ShoppingBasket,
  FileText,
  Target,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Digital Marketing",
    description:
      "Strategic digital campaigns that amplify your reach and convert audiences into customers through data-driven marketing solutions.",
    link: "/services/digital-marketing",
    featured: true,
  },
  {
    icon: FileText,
    title: "Content Strategy",
    description:
      "Compelling content creation and strategy that resonates with your audience and builds lasting brand connections.",
    link: "/services/content-strategy",
    featured: false,
  },
  {
    icon: ShoppingBasket,
    title: "Ecommerce",
    description:
      "End-to-end ecommerce solutions that drive sales and create seamless shopping experiences for your customers.",
    link: "/services/ecommerce",
    featured: false,
  },
  {
    icon: Camera,
    title: "Photo Shoots",
    description:
      "Professional photography that captures the essence of your brand with stunning visuals and creative direction.",
    link: "/services/photo-shoots",
    featured: false,
  },
  {
    icon: Film,
    title: "Ad Films",
    description:
      "Cinematic commercials and brand films that tell compelling stories and drive engagement across all platforms.",
    link: "/services/ad-films",
    featured: false,
  },
  {
    icon: Palette,
    title: "Branding",
    description:
      "Complete brand identity solutions that make your business stand out from the competition with memorable designs.",
    link: "/services/branding",
    featured: false,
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Link
              key={service.title}
              to={service.link}
              data-index={index}
              className={`group relative overflow-hidden rounded-2xl p-8 transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_hsl(0_100%_50%_/_0.3)] ${
                service.featured
                  ? "bg-primary text-white"
                  : "bg-card border border-border hover:bg-primary hover:border-primary"
              } ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Large decorative number in background */}
              <div
                className={`absolute bottom-4 right-4 text-[120px] font-display leading-none opacity-5 transition-colors duration-300 ${
                  service.featured
                    ? "text-white"
                    : "text-primary group-hover:text-white"
                }`}
              >
                {(index + 1).toString().padStart(2, "0")}
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                      service.featured
                        ? "bg-white/20 border-2 border-white/30"
                        : "bg-primary/10 border-2 border-primary/20 group-hover:bg-white/20 group-hover:border-white/30"
                    }`}
                  >
                    <service.icon
                      className={`transition-colors duration-300 ${
                        service.featured
                          ? "text-white"
                          : "text-primary group-hover:text-white"
                      }`}
                      size={28}
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Title */}
                <h3
                  className={`text-2xl md:text-3xl font-display mb-4 transition-colors duration-300 ${
                    service.featured
                      ? "text-white"
                      : "text-foreground group-hover:text-white"
                  }`}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className={`text-sm leading-relaxed mb-6 transition-colors duration-300 ${
                    service.featured
                      ? "text-white/90"
                      : "text-muted-foreground group-hover:text-white/90"
                  }`}
                >
                  {service.description}
                </p>

                {/* Arrow indicator */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span
                    className={`text-sm font-medium uppercase tracking-wider transition-colors duration-300 ${
                      service.featured ? "text-white" : "group-hover:text-white"
                    }`}
                  >
                    Learn More
                  </span>
                  <ArrowRight
                    size={16}
                    className={`transition-all duration-200 group-hover:translate-x-2 ${
                      service.featured ? "text-white" : "group-hover:text-white"
                    }`}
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
