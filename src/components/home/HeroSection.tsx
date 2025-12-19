import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, ChevronDown } from "lucide-react";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video/Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_hsl(var(--primary)/0.15)_0%,_transparent_70%)]" />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30"
          poster="/PHOTOSHOOTS/022A1082.jpg"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-702-large.mp4"
            type="video/mp4"
          />
        </video>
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
