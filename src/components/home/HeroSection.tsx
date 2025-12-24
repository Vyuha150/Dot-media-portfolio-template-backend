import { useEffect, useState } from "react";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_hsl(var(--primary)/0.15)_0%,_transparent_70%)] z-10" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Heading */}
          <div className="overflow-hidden mb-8">
            <h1
              className={`text-6xl md:text-8xl lg:text-[10rem] font-display leading-none text-foreground transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              } transition-all duration-1000 delay-300`}
            >
              YOUR
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1
              className={`text-6xl md:text-8xl lg:text-[10rem] font-display leading-none transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              } transition-all duration-1000 delay-500`}
            >
              <span className="text-primary">BRAND</span> PARTNER
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
