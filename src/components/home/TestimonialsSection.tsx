import { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, Fashion Brand",
    content:
      "DotMedia transformed our brand vision into stunning reality. Their creative team understood our needs perfectly and delivered beyond expectations.",
    image: "/PHOTOSHOOTS/0I5A5423 copy.jpg",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Marketing Director, Tech Corp",
    content:
      "The ad film they created for our product launch was phenomenal. Professional, creative, and incredibly impactful. Highly recommend!",
    image: "/PHOTOSHOOTS/0I5A5436 copy.jpg",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Founder, Lifestyle Brand",
    content:
      "Working with DotMedia was a game-changer for our digital presence. Their photography and branding work helped us stand out in a crowded market.",
    image: "/PHOTOSHOOTS/0I5A5492 copy.jpg",
  },
];

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-background relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground">
            WHAT CLIENTS <span className="text-primary">SAY</span>
          </h2>
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          <div
            className={`relative transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {/* Quote Icon */}
            <Quote className="absolute -top-4 -left-4 md:-top-8 md:-left-8 text-primary/20 w-16 h-16 md:w-24 md:h-24" />

            {/* Content */}
            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`transition-all duration-700 absolute inset-0 ${
                    index === activeIndex
                      ? "opacity-100 translate-y-0 z-10"
                      : "opacity-0 translate-y-10 z-0"
                  }`}
                >
                  <blockquote className="text-xl md:text-3xl lg:text-4xl font-light text-foreground leading-relaxed text-center mb-12">
                    "{testimonial.content}"
                  </blockquote>

                  <div className="flex flex-col items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                    />
                    <div className="text-center">
                      <p className="text-lg font-display text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Spacer for layout */}
              <div className="invisible">
                <blockquote className="text-xl md:text-3xl lg:text-4xl font-light leading-relaxed text-center mb-12">
                  "{testimonials[0].content}"
                </blockquote>
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16" />
                  <div className="text-center">
                    <p className="text-lg">&nbsp;</p>
                    <p className="text-sm">&nbsp;</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-12">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "bg-primary w-8"
                      : "bg-foreground/20 hover:bg-foreground/40"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
