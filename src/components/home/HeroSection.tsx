import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const backgroundImages = [
  "/PHOTOSHOOTS/022A1082.jpg",
  "/BRANDING/Logo-FreshGrind.jpg",
  "/PHOTOSHOOTS/022A1481.jpg",
];

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Automatic carousel - changes image every 5 seconds
  useEffect(() => {
    const autoPlayInterval = setInterval(() => {
      if (!isTransitioning) {
        setDirection("next");
        setPrevIndex(currentIndex);
        setIsTransitioning(true);
        setCurrentIndex((prev) => (prev + 1) % backgroundImages.length);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 800);
      }
    }, 1000); // Change every 5 seconds

    return () => clearInterval(autoPlayInterval);
  }, [currentIndex, isTransitioning]);

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  const handleNext = () => {
    if (isTransitioning) return;
    setDirection("next");
    setPrevIndex(currentIndex);
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % backgroundImages.length);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setDirection("prev");
    setPrevIndex(currentIndex);
    setIsTransitioning(true);
    setCurrentIndex(
      (prev) => (prev - 1 + backgroundImages.length) % backgroundImages.length
    );
    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images with Animations */}
      <div className="absolute inset-0 z-0">
        {backgroundImages.map((img, index) => {
          const isCurrent = index === currentIndex;
          const isPrev = index === prevIndex;
          const isIncoming = isCurrent && isTransitioning;
          const isOutgoing = isPrev && isTransitioning;

          return (
            <div
              key={img}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                isCurrent && !isTransitioning
                  ? "opacity-100 z-20"
                  : isIncoming
                  ? direction === "next"
                    ? "opacity-100 z-30 animate-slideInFromRight"
                    : "opacity-100 z-30 animate-slideInFromLeft"
                  : isOutgoing
                  ? direction === "next"
                    ? "opacity-0 z-10 animate-slideOutToTop"
                    : "opacity-0 z-10 animate-slideOutToBottom"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_hsl(var(--primary)/0.15)_0%,_transparent_70%)] z-10" />
              <img
                src={img}
                alt={`Background ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Tagline */}
          <div
            className={`overflow-hidden mb-6 transition-all duration-1000 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <p
              className={`text-primary uppercase tracking-[0.3em] text-sm md:text-base font-medium transform ${
                isVisible ? "translate-y-0" : "translate-y-full"
              } transition-transform duration-700 delay-200`}
            >
              Creative Media Production
            </p>
          </div>

          {/* Main Heading */}
          <div className="overflow-hidden mb-8">
            <h1
              className={`text-6xl md:text-8xl lg:text-[10rem] font-display leading-none text-foreground transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              } transition-all duration-1000 delay-300`}
            >
              WE CREATE
            </h1>
          </div>
          <div className="overflow-hidden mb-8">
            <h1
              className={`text-6xl md:text-8xl lg:text-[10rem] font-display leading-none transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              } transition-all duration-1000 delay-500`}
            >
              <span className="text-primary">VISUAL</span> MAGIC
            </h1>
          </div>

          {/* Subtitle */}
          <p
            className={`text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            } transition-all duration-700 delay-700`}
          >
            From stunning photography to captivating ad films, we transform your
            brand's vision into unforgettable visual stories.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            } transition-all duration-700 delay-900`}
          >
            <Button variant="hero-primary" size="xl" asChild>
              <Link to="/works">Explore Works</Link>
            </Button>
            <Button variant="hero" size="xl" className="group" asChild>
              <Link to="/about">
                <Play
                  className="mr-2 group-hover:scale-110 transition-transform"
                  size={20}
                />
                Watch Showreel
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-foreground/60 hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </button>

      {/* Navigation Buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 bg-background/20 backdrop-blur-sm hover:bg-background/40 text-foreground p-3 md:p-4 rounded-full transition-all hover:scale-110"
        aria-label="Previous image"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 bg-background/20 backdrop-blur-sm hover:bg-background/40 text-foreground p-3 md:p-4 rounded-full transition-all hover:scale-110"
        aria-label="Next image"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (isTransitioning || index === currentIndex) return;
              setDirection(index > currentIndex ? "next" : "prev");
              setPrevIndex(currentIndex);
              setIsTransitioning(true);
              setCurrentIndex(index);
              setTimeout(() => {
                setIsTransitioning(false);
              }, 800);
            }}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? "w-8 bg-primary"
                : "w-2 bg-foreground/30 hover:bg-foreground/50"
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>

      {/* Side Text */}
      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 z-20">
        <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase transform -rotate-90 origin-left whitespace-nowrap">
          Scroll to explore
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
