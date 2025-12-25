import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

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
    title: "Ad Film Campaign 1",
    category: "Ad Films",
    image: "/ADFLIMS/image1.png",
    instagramLink: "https://www.instagram.com/dotmedia.india/reel/DMHni1LyDLO/",
  },
  {
    id: 33,
    title: "Ad Film Campaign 2",
    category: "Ad Films",
    image: "/ADFLIMS/image2.png",
    instagramLink: "https://www.instagram.com/dotmedia.india/reel/DDFFmdGIZtV/",
  },
  {
    id: 34,
    title: "Ad Film Campaign 3",
    category: "Ad Films",
    image: "/ADFLIMS/image3.png",
    instagramLink: "https://www.instagram.com/dotmedia.india/reel/DAY0Zj7q1Ax/",
  },
  {
    id: 35,
    title: "Ad Film Campaign 4",
    category: "Ad Films",
    image: "/ADFLIMS/image4.png",
    instagramLink: "https://www.instagram.com/dotmedia.india/reel/DAWVp7YKatx/",
  },
  {
    id: 36,
    title: "Ad Film Campaign 5",
    category: "Ad Films",
    image: "/ADFLIMS/image5.png",
    instagramLink: "https://www.instagram.com/dotmedia.india/reel/DAVwlm7qhWb/",
  },
  {
    id: 37,
    title: "Aqua The Park Campaign",
    category: "Digital Marketing",
    image: "/CREATIVES/AQUA the park newspaper sizefront.jpg",
  },
  {
    id: 38,
    title: "Brunch Campaign",
    category: "Digital Marketing",
    image: "/CREATIVES/Brunch 26.05 V2.jpg",
  },
  {
    id: 39,
    title: "Fathers Day Brunch",
    category: "Digital Marketing",
    image: "/CREATIVES/Fathers Day Brunch 1.2.png",
  },
  {
    id: 40,
    title: "Taproom Poster",
    category: "Digital Marketing",
    image: "/CREATIVES/Taproom Poster V2.jpg",
  },
  {
    id: 41,
    title: "KFC Brand Identity",
    category: "Branding",
    image: "/BRANDING/KFC_Branding.jpg",
  },
  {
    id: 42,
    title: "Peter England Brand Identity",
    category: "Branding",
    image: "/BRANDING/Peter England.jpg",
  },
  {
    id: 43,
    title: "Van Heusen Brand Campaign",
    category: "Branding",
    image: "/BRANDING/VanHeusen.jpg",
  },
  {
    id: 44,
    title: "Fresh Grind Branding",
    category: "Branding",
    image: "/BRANDING/Logo-FreshGrind.jpg",
  },
  {
    id: 45,
    title: "Ayur Bay Novotel Branding",
    category: "Branding",
    image: "/BRANDING/ayur bay novotel.jpeg",
  },
  {
    id: 46,
    title: "Chettinad Brand Identity",
    category: "Branding",
    image: "/BRANDING/chettinad.jpg",
  },
  {
    id: 47,
    title: "Cochin Branding",
    category: "Branding",
    image: "/BRANDING/cochin.jpg",
  },
  {
    id: 48,
    title: "Idly Podi Mockup Front",
    category: "Branding",
    image: "/BRANDING/IDLY PODI MOCKUP FRONT.jpg",
  },
  {
    id: 49,
    title: "Brand Identity Project",
    category: "Branding",
    image: "/BRANDING/IMG_1352.JPG",
  },
  {
    id: 50,
    title: "Creative Branding",
    category: "Branding",
    image: "/BRANDING/IMG_1765.JPG",
  },
  {
    id: 51,
    title: "Kandi Podi Back Mockup",
    category: "Branding",
    image: "/BRANDING/KANDI PODI BACK MOCKUP.jpg",
  },
  {
    id: 53,
    title: "Klik Brand Identity",
    category: "Branding",
    image: "/BRANDING/Klik.jpg",
  },
  {
    id: 54,
    title: "Peanut Podi Packaging",
    category: "Branding",
    image: "/BRANDING/PEANUT PODI (1).jpg",
  },
  {
    id: 55,
    title: "Brand Design Project",
    category: "Branding",
    image: "/BRANDING/WhatsApp Image 2020-11-19 at 6.34.24 PM.jpeg",
  },
  {
    id: 56,
    title: "Creative Brand Identity",
    category: "Branding",
    image: "/BRANDING/WhatsApp Image 2020-11-19 at 7.04.40 PM (1).jpeg",
  },
  {
    id: 57,
    title: "Brand Development",
    category: "Branding",
    image: "/BRANDING/WhatsApp Image 2020-11-19 at 7.04.41 PM.jpeg",
  },
  {
    id: 58,
    title: "Brand Strategy",
    category: "Branding",
    image: "/BRANDING/WhatsApp Image 2020-11-19 at 7.15.23 PM.jpeg",
  },
];

const Works = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  // Convert URL slug to category name
  const getCategoryFromSlug = (slug: string | null) => {
    if (!slug) return "All";
    const categoryMap: { [key: string]: string } = {
      "photo-shoots": "Photo Shoots",
      "ad-films": "Ad Films",
      "digital-marketing": "Digital Marketing",
      branding: "Branding",
    };
    return categoryMap[slug] || "All";
  };

  const [activeCategory, setActiveCategory] = useState(() =>
    getCategoryFromSlug(categoryParam)
  );
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  // Update active category when URL changes
  useEffect(() => {
    const category = getCategoryFromSlug(categoryParam);
    setActiveCategory(category);
  }, [categoryParam]);

  const filteredWorks =
    activeCategory === "All"
      ? allWorks
      : allWorks.filter((work) => work.category === activeCategory);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? filteredWorks.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) =>
      prev === filteredWorks.length - 1 ? 0 : prev + 1
    );
  };

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, filteredWorks.length]);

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
            {filteredWorks.map((work, index) => {
              const isAdFilm =
                work.category === "Ad Films" && work.instagramLink;
              const CardWrapper = isAdFilm ? "a" : "div";
              const linkProps = isAdFilm
                ? {
                    href: work.instagramLink,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : {};

              return (
                <CardWrapper
                  key={work.id}
                  {...linkProps}
                  onClick={(e) => {
                    if (!isAdFilm) {
                      e.preventDefault();
                      openLightbox(index);
                    }
                  }}
                  className={`break-inside-avoid group relative overflow-hidden rounded-lg transform transition-all duration-150 cursor-pointer hover:scale-105 block ${
                    visibleItems.includes(index)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: "0ms" }}
                >
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-150" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <p className="text-primary text-sm uppercase tracking-wider mb-2">
                      {work.category}
                    </p>
                    <h3 className="text-xl font-display text-foreground">
                      {work.title}
                    </h3>
                    <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary/0 border border-foreground/20 flex items-center justify-center transform transition-all duration-150 group-hover:bg-primary group-hover:border-primary">
                      <ArrowUpRight
                        size={18}
                        className="text-foreground/60 group-hover:text-primary-foreground transition-colors duration-150"
                      />
                    </div>
                  </div>
                </CardWrapper>
              );
            })}
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxOpen && filteredWorks[currentImageIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-all duration-150 z-10"
            aria-label="Close"
          >
            <X size={24} className="text-white" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-all duration-150"
            aria-label="Previous"
          >
            <ChevronLeft size={28} className="text-white" />
          </button>

          {/* Image */}
          <div
            className="max-w-[90vw] max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredWorks[currentImageIndex].image}
              alt={filteredWorks[currentImageIndex].title}
              className="max-w-full max-h-[90vh] object-contain"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-all duration-150"
            aria-label="Next"
          >
            <ChevronRight size={28} className="text-white" />
          </button>

          {/* Image Info */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <p className="text-white text-sm mb-1">
              {currentImageIndex + 1} / {filteredWorks.length}
            </p>
            <h3 className="text-white text-xl font-display">
              {filteredWorks[currentImageIndex].title}
            </h3>
            <p className="text-primary text-sm uppercase tracking-wider mt-1">
              {filteredWorks[currentImageIndex].category}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Works;
