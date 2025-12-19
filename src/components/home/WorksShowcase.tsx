import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const works = [
  {
    id: 1,
    title: "Luxury Hotel Campaign",
    category: "Ad Films",
    image: "/CREATIVES/SEA GREEN DESIGN A4 OPTION 2-01.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Professional Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/022A0848.jpg",
    featured: false,
  },
  {
    id: 3,
    title: "KFC Brand Identity",
    category: "Branding",
    image: "/BRANDING/KFC_Branding.jpg",
    featured: false,
  },
  {
    id: 4,
    title: "Food Photography",
    category: "Digital Marketing",
    image: "/PHOTOSHOOTS/022A1481.jpg",
    featured: true,
  },
  {
    id: 5,
    title: "Mangolicious Campaign",
    category: "Ad Films",
    image: "/CREATIVES/MANGOLICIOUS main poster.jpg",
    featured: false,
  },
  {
    id: 6,
    title: "Event Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/022A0919.jpg",
    featured: false,
  },
];

const WorksShowcase = () => {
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
      { threshold: 0.1 }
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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground">
              BEST OF OUR <span className="text-primary">WORKS</span>
            </h2>
          </div>
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium uppercase tracking-wider group"
          >
            <span>View All</span>
            <ArrowRight
              size={18}
              className="group-hover:translate-x-2 transition-transform"
            />
          </Link>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((work, index) => (
            <Link
              key={work.id}
              to={`/works/${work.id}`}
              data-index={index}
              className={`group relative overflow-hidden rounded-lg ${
                work.featured ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""
              } transform transition-all duration-700 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`relative ${
                  work.featured ? "aspect-square" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <p className="text-primary text-sm uppercase tracking-wider mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">
                    {work.category}
                  </p>
                  <h3 className="text-xl md:text-2xl font-display text-foreground transform transition-transform duration-500 group-hover:-translate-y-2">
                    {work.title}
                  </h3>

                  {/* Arrow */}
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary/0 border border-foreground/20 flex items-center justify-center transform transition-all duration-500 group-hover:bg-primary group-hover:border-primary">
                    <ArrowUpRight
                      size={18}
                      className="text-foreground/60 group-hover:text-primary-foreground transition-colors"
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorksShowcase;
