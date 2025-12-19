import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight } from "lucide-react";

const categories = [
  "All",
  "Photo Shoots",
  "Ad Films",
  "Digital Marketing",
  "Branding",
];

const allWorks = [
  {
    id: 1,
    title: "Fashion Editorial Shoot",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/022A0848.jpg",
  },
  {
    id: 2,
    title: "The Park Bangalore - Kumaon Expedition",
    category: "Ad Films",
    image: "/CREATIVES/THE PARK B_LORE - KUMAON EXPEDITION Standee 2x3ft.png",
  },
  {
    id: 3,
    title: "KFC Brand Identity",
    category: "Branding",
    image: "/BRANDING/KFC_Branding.jpg",
  },
  {
    id: 4,
    title: "Food Photography Campaign",
    category: "Digital Marketing",
    image: "/PHOTOSHOOTS/022A1082.jpg",
  },
  {
    id: 5,
    title: "Mangolicious Poster Campaign",
    category: "Ad Films",
    image: "/CREATIVES/MANGOLICIOUS main poster.jpg",
  },
  {
    id: 6,
    title: "Professional Event Coverage",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/022A0919.jpg",
  },
  {
    id: 7,
    title: "Aqua The Park Campaign",
    category: "Digital Marketing",
    image: "/CREATIVES/AQUA the park newspaper sizefront.jpg",
  },
  {
    id: 8,
    title: "Peter England Brand Identity",
    category: "Branding",
    image: "/BRANDING/PeterEngland.jpg",
  },
  {
    id: 9,
    title: "Lifestyle Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/022A1082.jpg",
  },
  {
    id: 10,
    title: "Luxury Hotel Campaign",
    category: "Ad Films",
    image: "/CREATIVES/Luxury redefined - Hotel.jpg",
  },
  {
    id: 11,
    title: "Van Heusen Brand Campaign",
    category: "Digital Marketing",
    image: "/BRANDING/VanHeusen.jpg",
  },
  {
    id: 12,
    title: "Fresh Grind Branding",
    category: "Branding",
    image: "/BRANDING/Logo-FreshGrind.jpg",
  },
];

const Works = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredWorks =
    activeCategory === "All"
      ? allWorks
      : allWorks.filter((work) => work.category === activeCategory);

  useEffect(() => {
    setVisibleItems([]);
    const timer = setTimeout(() => {
      setVisibleItems(filteredWorks.map((_, i) => i));
    }, 100);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  return (
    <>
      <Helmet>
        <title>Our Works | DotMedia - Creative Portfolio</title>
        <meta
          name="description"
          content="Explore DotMedia's portfolio of stunning photography, ad films, digital marketing campaigns, and branding projects."
        />
      </Helmet>

      <main className="min-h-screen bg-background pt-32">
        {/* Header */}
        <section className="container mx-auto px-4 md:px-8 lg:px-16 mb-16">
          <div className="text-center">
            <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
              Portfolio
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-foreground">
              OUR <span className="text-primary">WORKS</span>
            </h1>
          </div>
        </section>

        {/* Filter */}
        <section className="container mx-auto px-4 md:px-8 lg:px-16 mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Works Grid */}
        <section
          className="container mx-auto px-4 md:px-8 lg:px-16 pb-20"
          ref={gridRef}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorks.map((work, index) => (
              <div
                key={work.id}
                className={`group relative overflow-hidden rounded-lg aspect-[4/3] transform transition-all duration-700 cursor-pointer ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <p className="text-primary text-sm uppercase tracking-wider mb-2">
                    {work.category}
                  </p>
                  <h3 className="text-xl font-display text-foreground">
                    {work.title}
                  </h3>
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary/0 border border-foreground/20 flex items-center justify-center transform transition-all duration-500 group-hover:bg-primary group-hover:border-primary">
                    <ArrowUpRight
                      size={18}
                      className="text-foreground/60 group-hover:text-primary-foreground transition-colors"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Works;
