import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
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

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-background relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_hsl(var(--primary)/0.2)_0%,_transparent_60%)]" />
      </div>

      <div className="container mx-auto relative z-10">
        <div
          className={`max-w-4xl mx-auto text-center transform transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-6">
            Ready to Start?
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground mb-8">
            LET'S CREATE <span className="text-primary">SOMETHING</span> AMAZING TOGETHER
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear about it. Get in touch with us and let's bring your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero-primary" size="xl" asChild>
              <Link to="/contact">
                Start a Project
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button variant="hero" size="xl" asChild>
              <Link to="/works">View Portfolio</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
