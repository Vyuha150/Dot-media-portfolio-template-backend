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

const getCategorySlug = (category: string) => {
  return category.toLowerCase().replace(/\s+/g, "-");
};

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
              OUR <span className="text-primary">WORKS</span>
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

        {/* Bento-Box Style Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Row 1 */}
          <Link
            to={`/works?category=${getCategorySlug(works[0].category)}`}
            data-index={0}
            className={`group relative overflow-hidden rounded-lg col-span-2 row-span-2 transform transition-all duration-150 hover:scale-105 ${
              visibleItems.includes(0)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <div className="relative w-full h-full min-h-[400px] md:min-h-[500px]">
              <img
                src={works[0].image}
                alt={works[0].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-primary text-sm uppercase tracking-wider mb-2 transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg font-semibold">
                  {works[0].category}
                </p>
                <h3 className="text-xl md:text-2xl font-display text-white transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg mb-4">
                  {works[0].title}
                </h3>
                <div className="flex items-center gap-2 transform transition-all duration-150 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:-translate-y-3">
                  <span className="text-white bg-primary px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 group-hover:bg-white group-hover:text-primary">
                    View Details
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-white transition-all duration-150 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
                  />
                </div>
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center transform transition-all duration-150 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary group-hover:scale-110 group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight
                    size={20}
                    className="text-primary transition-colors duration-150 group-hover:text-white"
                  />
                </div>
              </div>
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-all duration-150" />
            </div>
          </Link>

          <Link
            to={`/works?category=${getCategorySlug(works[1].category)}`}
            data-index={1}
            className={`group relative overflow-hidden rounded-lg col-span-1 transform transition-all duration-150 hover:scale-105 ${
              visibleItems.includes(1)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <div className="relative w-full h-full min-h-[240px]">
              <img
                src={works[1].image}
                alt={works[1].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-primary text-xs uppercase tracking-wider mb-2 transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg font-semibold">
                  {works[1].category}
                </p>
                <h3 className="text-lg font-display text-white transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg mb-4">
                  {works[1].title}
                </h3>
                <div className="flex items-center gap-2 transform transition-all duration-150 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:-translate-y-3">
                  <span className="text-white bg-primary px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 group-hover:bg-white group-hover:text-primary">
                    View
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-white transition-all duration-150 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
                  />
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center transform transition-all duration-150 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary group-hover:scale-110">
                  <ArrowUpRight
                    size={18}
                    className="text-primary transition-colors duration-150 group-hover:text-white"
                  />
                </div>
              </div>
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-all duration-150" />
            </div>
          </Link>

          <Link
            to={`/works?category=${getCategorySlug(works[2].category)}`}
            data-index={2}
            className={`group relative overflow-hidden rounded-lg col-span-1 transform transition-all duration-150 hover:scale-105 ${
              visibleItems.includes(2)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <div className="relative w-full h-full min-h-[240px]">
              <img
                src={works[2].image}
                alt={works[2].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-primary text-xs uppercase tracking-wider mb-2 transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg font-semibold">
                  {works[2].category}
                </p>
                <h3 className="text-lg font-display text-white transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg mb-4">
                  {works[2].title}
                </h3>
                <div className="flex items-center gap-2 transform transition-all duration-150 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:-translate-y-3">
                  <span className="text-white bg-primary px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 group-hover:bg-white group-hover:text-primary">
                    View
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-white transition-all duration-150 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
                  />
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center transform transition-all duration-150 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary group-hover:scale-110">
                  <ArrowUpRight
                    size={18}
                    className="text-primary transition-colors duration-150 group-hover:text-white"
                  />
                </div>
              </div>
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-all duration-150" />
            </div>
          </Link>

          {/* Row 2 */}
          <Link
            to={`/works?category=${getCategorySlug(works[3].category)}`}
            data-index={3}
            className={`group relative overflow-hidden rounded-lg col-span-1 transform transition-all duration-150 hover:scale-105 ${
              visibleItems.includes(3)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <div className="relative w-full h-full min-h-[240px]">
              <img
                src={works[3].image}
                alt={works[3].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-primary text-xs uppercase tracking-wider mb-2 transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg font-semibold">
                  {works[3].category}
                </p>
                <h3 className="text-lg font-display text-white transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg mb-4">
                  {works[3].title}
                </h3>
                <div className="flex items-center gap-2 transform transition-all duration-150 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:-translate-y-3">
                  <span className="text-white bg-primary px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 group-hover:bg-white group-hover:text-primary">
                    View
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-white transition-all duration-150 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
                  />
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center transform transition-all duration-150 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary group-hover:scale-110">
                  <ArrowUpRight
                    size={18}
                    className="text-primary transition-colors duration-150 group-hover:text-white"
                  />
                </div>
              </div>
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-all duration-150" />
            </div>
          </Link>

          <Link
            to={`/works?category=${getCategorySlug(works[4].category)}`}
            data-index={4}
            className={`group relative overflow-hidden rounded-lg col-span-2 md:col-span-1 row-span-2 transform transition-all duration-150 hover:scale-105 ${
              visibleItems.includes(4)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <div className="relative w-full h-full min-h-[400px] md:min-h-[500px]">
              <img
                src={works[4].image}
                alt={works[4].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-primary text-sm uppercase tracking-wider mb-2 transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg font-semibold">
                  {works[4].category}
                </p>
                <h3 className="text-xl md:text-2xl font-display text-white transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg mb-4">
                  {works[4].title}
                </h3>
                <div className="flex items-center gap-2 transform transition-all duration-150 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:-translate-y-3">
                  <span className="text-white bg-primary px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 group-hover:bg-white group-hover:text-primary">
                    View Details
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-white transition-all duration-150 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
                  />
                </div>
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center transform transition-all duration-150 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary group-hover:scale-110 group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight
                    size={20}
                    className="text-primary transition-colors duration-150 group-hover:text-white"
                  />
                </div>
              </div>
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-all duration-150" />
            </div>
          </Link>

          <Link
            to={`/works?category=${getCategorySlug(works[5].category)}`}
            data-index={5}
            className={`group relative overflow-hidden rounded-lg col-span-2 transform transition-all duration-150 hover:scale-105 ${
              visibleItems.includes(5)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <div className="relative w-full h-full min-h-[240px]">
              <img
                src={works[5].image}
                alt={works[5].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-primary text-sm uppercase tracking-wider mb-2 transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg font-semibold">
                  {works[5].category}
                </p>
                <h3 className="text-xl md:text-2xl font-display text-white transform transition-all duration-150 translate-y-0 group-hover:-translate-y-3 drop-shadow-lg mb-4">
                  {works[5].title}
                </h3>
                <div className="flex items-center gap-2 transform transition-all duration-150 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:-translate-y-3">
                  <span className="text-white bg-primary px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 group-hover:bg-white group-hover:text-primary">
                    View Details
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-white transition-all duration-150 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
                  />
                </div>
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center transform transition-all duration-150 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary group-hover:scale-110 group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight
                    size={20}
                    className="text-primary transition-colors duration-150 group-hover:text-white"
                  />
                </div>
              </div>
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-all duration-150" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WorksShowcase;
