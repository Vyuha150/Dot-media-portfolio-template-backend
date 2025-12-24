import { useEffect, useState } from "react";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-screen flex items-start justify-center overflow-hidden pt-32 md:pt-40">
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
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Heading */}
          <div className="overflow-hidden">
            {/* <h1
              className={`text-4xl md:text-6xl lg:text-[6rem] font-display leading-none text-foreground transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              } transition-all duration-1000 delay-300`}
            >
              YOUR BRAND PARTNER
            </h1> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
