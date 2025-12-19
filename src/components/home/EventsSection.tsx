import { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: 1,
    title: "Photography Workshop 2024",
    date: "Jan 15, 2024",
    location: "Mumbai, India",
    description: "Learn advanced photography techniques from industry experts.",
    image: "/BRANDING/cochin.jpg",
  },
  {
    id: 2,
    title: "Brand Summit",
    date: "Feb 20, 2024",
    location: "Delhi, India",
    description: "Annual gathering of marketing and branding professionals.",
    image: "/PHOTOSHOOTS/0I5A8619.jpg",
  },
  {
    id: 3,
    title: "Film Making Masterclass",
    date: "Mar 10, 2024",
    location: "Bangalore, India",
    description: "Deep dive into the art of commercial filmmaking.",
    image: "/PHOTOSHOOTS/0I5A8620.jpg",
  },
];

const EventsSection = () => {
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
      { threshold: 0.2 }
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
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
            Stay Updated
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground">
            UPCOMING <span className="text-primary">EVENTS</span>
          </h2>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div
              key={event.id}
              data-index={index}
              className={`group relative overflow-hidden rounded-lg bg-secondary/30 transform transition-all duration-700 hover-lift ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Calendar size={14} className="text-primary" />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={14} className="text-primary" />
                    {event.location}
                  </span>
                </div>

                <h3 className="text-xl font-display text-foreground mb-3">
                  {event.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  {event.description}
                </p>

                <Button variant="outline" size="sm" className="group/btn">
                  Learn More
                  <ArrowRight
                    size={14}
                    className="ml-2 group-hover/btn:translate-x-1 transition-transform"
                  />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
