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
    title: "Professional Event Coverage",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/022A0919.jpg",
  },
  {
    id: 3,
    title: "Food Photography Campaign",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/022A1082.jpg",
  },
  {
    id: 4,
    title: "Creative Portrait Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/022A1481.jpg",
  },
  {
    id: 5,
    title: "Food Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/0I5A5423 copy.jpg",
  },
  {
    id: 6,
    title: "Product Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/0I5A5436 copy.jpg",
  },
  {
    id: 7,
    title: "Creative Shoot",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/0I5A5492 copy.jpg",
  },
  {
    id: 8,
    title: "Professional Product Shoot",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/0I5A5625 copy.jpg",
  },
  {
    id: 9,
    title: "Commercial Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/0I5A8619.jpg",
  },
  {
    id: 10,
    title: "Brand Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/0I5A8620.jpg",
  },
  {
    id: 11,
    title: "Professional Event",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/DOT00375.JPG",
  },
  {
    id: 12,
    title: "Event Coverage",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/DOT00571.JPG",
  },
  {
    id: 13,
    title: "Event Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/DOT00800.JPG",
  },
  {
    id: 14,
    title: "Food Product - Idly Podi",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/IDLY PODI IMAGE 2.jpg",
  },
  {
    id: 15,
    title: "Editorial Shoot",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img1.jpg",
  },
  {
    id: 16,
    title: "Creative Direction",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img5.jpg",
  },
  {
    id: 17,
    title: "Studio Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img7.jpg",
  },
  {
    id: 18,
    title: "Professional Event",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img11.jpg",
  },
  {
    id: 19,
    title: "Creative Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img13.jpg",
  },
  {
    id: 20,
    title: "Event Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img15.jpg",
  },
  {
    id: 21,
    title: "Professional Shoot",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img17.jpg",
  },
  {
    id: 22,
    title: "Studio Shoot",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img19.jpg",
  },
  {
    id: 23,
    title: "Creative Event Coverage",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img21.jpg",
  },
  {
    id: 24,
    title: "Professional Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img23.jpg",
  },
  {
    id: 25,
    title: "Event Coverage",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img25.jpg",
  },
  {
    id: 26,
    title: "Studio Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img27.jpg",
  },
  {
    id: 27,
    title: "Creative Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img29.jpg",
  },
  {
    id: 28,
    title: "Professional Event",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/img33.jpg",
  },
  {
    id: 29,
    title: "Event Photography",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/IMG_20211222_084629_029.jpg",
  },
  {
    id: 30,
    title: "Product Photography - Peanut Podi",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/PEANUT PODI (1).jpg",
  },
  {
    id: 31,
    title: "Food Product - Peanut Podi",
    category: "Photo Shoots",
    image: "/PHOTOSHOOTS/Peanut Podi 1 2.jpg",
  },
  {
    id: 32,
    title: "The Park Bangalore - Kumaon Expedition",
    category: "Ad Films",
    image: "/CREATIVES/THE PARK B'LORE - KUMAON EXPEDITION Standee 2x3ft.png",
  },
  {
    id: 33,
    title: "Mangolicious Poster Campaign",
    category: "Ad Films",
    image: "/CREATIVES/MANGOLICIOUS main poster.jpg",
  },
  {
    id: 34,
    title: "Luxury Hotel Campaign",
    category: "Ad Films",
    image: "/CREATIVES/Luxury redefined - Hotel.jpg",
  },
  {
    id: 35,
    title: "Aqua The Park Campaign",
    category: "Digital Marketing",
    image: "/CREATIVES/AQUA the park newspaper sizefront.jpg",
  },
  {
    id: 36,
    title: "Brunch Campaign",
    category: "Digital Marketing",
    image: "/CREATIVES/Brunch 26.05 V2.jpg",
  },
  {
    id: 37,
    title: "Fathers Day Brunch",
    category: "Digital Marketing",
    image: "/CREATIVES/Fathers Day Brunch 1.2.png",
  },
  {
    id: 38,
    title: "Sea Green Design",
    category: "Digital Marketing",
    image: "/CREATIVES/SEA GREEN DESIGN A4 OPTION 2-01.jpg",
  },
  {
    id: 39,
    title: "Taproom Poster",
    category: "Digital Marketing",
    image: "/CREATIVES/Taproom Poster V2.jpg",
  },
  {
    id: 40,
    title: "KFC Brand Identity",
    category: "Branding",
    image: "/BRANDING/KFC_Branding.jpg",
  },
  {
    id: 37,
    title: "Peter England Brand Identity",
    category: "Branding",
    image: "/BRANDING/PeterEngland.jpg",
  },
  {
    id: 38,
    title: "Van Heusen Brand Campaign",
    category: "Branding",
    image: "/BRANDING/VanHeusen.jpg",
  },
  {
    id: 39,
    title: "Fresh Grind Branding",
    category: "Branding",
    image: "/BRANDING/Logo-FreshGrind.jpg",
  },
  {
    id: 40,
    title: "Ayur Bay Novotel Branding",
    category: "Branding",
    image: "/BRANDING/ayur bay novotel.jpeg",
  },
  {
    id: 41,
    title: "Chettinad Brand Identity",
    category: "Branding",
    image: "/BRANDING/chettinad.jpg",
  },
  {
    id: 42,
    title: "Cochin Branding",
    category: "Branding",
    image: "/BRANDING/cochin.jpg",
  },
  {
    id: 43,
    title: "Idly Podi Mockup Front",
    category: "Branding",
    image: "/BRANDING/IDLY PODI MOCKUP FRONT.jpg",
  },
  {
    id: 44,
    title: "Brand Identity Project",
    category: "Branding",
    image: "/BRANDING/IMG_1352.JPG",
  },
  {
    id: 45,
    title: "Creative Branding",
    category: "Branding",
    image: "/BRANDING/IMG_1765.JPG",
  },
  {
    id: 46,
    title: "Kandi Podi Back Mockup",
    category: "Branding",
    image: "/BRANDING/KANDI PODI BACK MOCKUP.jpg",
  },
  {
    id: 47,
    title: "Kandi Podi Front Mockup",
    category: "Branding",
    image: "/BRANDING/KANDI PODI FRONT MOCKUP.jpg",
  },
  {
    id: 48,
    title: "Klik Brand Identity",
    category: "Branding",
    image: "/BRANDING/Klik.jpg",
  },
  {
    id: 49,
    title: "Peanut Podi Packaging",
    category: "Branding",
    image: "/BRANDING/PEANUT PODI (1).jpg",
  },
  {
    id: 50,
    title: "Brand Design Project",
    category: "Branding",
    image: "/BRANDING/WhatsApp Image 2020-11-19 at 6.34.24 PM.jpeg",
  },
  {
    id: 51,
    title: "Creative Brand Identity",
    category: "Branding",
    image: "/BRANDING/WhatsApp Image 2020-11-19 at 7.04.40 PM (1).jpeg",
  },
  {
    id: 52,
    title: "Brand Development",
    category: "Branding",
    image: "/BRANDING/WhatsApp Image 2020-11-19 at 7.04.41 PM.jpeg",
  },
  {
    id: 53,
    title: "Brand Strategy",
    category: "Branding",
    image: "/BRANDING/WhatsApp Image 2020-11-19 at 7.15.23 PM.jpeg",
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
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredWorks.map((work, index) => (
              <div
                key={work.id}
                className={`break-inside-avoid group relative overflow-hidden rounded-lg transform transition-all duration-700 cursor-pointer ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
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
