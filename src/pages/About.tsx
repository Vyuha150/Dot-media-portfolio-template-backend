import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Award, Target, Users, Zap, Quote } from "lucide-react";

const milestones = [
  {
    year: "2014",
    title: "Founded",
    description:
      "DotMedia was born with a vision to transform visual storytelling.",
  },
  {
    year: "2016",
    title: "First Major Campaign",
    description:
      "Delivered our first national ad campaign for a leading brand.",
  },
  {
    year: "2018",
    title: "Expanded Services",
    description: "Added digital marketing and full branding services.",
  },
  {
    year: "2020",
    title: "100+ Projects",
    description: "Milestone of completing 100+ successful projects.",
  },
  {
    year: "2022",
    title: "Award Winning",
    description: "Won multiple awards for creative excellence.",
  },
  {
    year: "2024",
    title: "Industry Leader",
    description: "Recognized as a top creative agency in the region.",
  },
];

const projects = [
  {
    title: "Professional Event Coverage",
    client: "Various Clients",
    image: "/CREATIVES/AQUA the park newspaper sizefront.jpg",
  },
  {
    title: "Corporate Brand Photography",
    client: "Leading Brands",
    image: "/PHOTOSHOOTS/0I5A8619.jpg",
  },
  {
    title: "Product Launch Campaign",
    client: "Premium Brands",
    image: "/CREATIVES/Taproom Poster V2.jpg",
  },
];

const testimonials = [
  {
    name: "James Wilson",
    role: "CEO, Fashion House",
    content:
      "DotMedia delivered exceptional work that exceeded our expectations. Their attention to detail is remarkable.",
  },
  {
    name: "Lisa Chen",
    role: "Marketing Head, Tech Inc",
    content:
      "Working with DotMedia was seamless. They understood our brand perfectly and created stunning content.",
  },
];

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us | DotMedia - Our Story & Mission</title>
        <meta
          name="description"
          content="Learn about DotMedia's journey, our milestones, and the team behind the creative magic."
        />
      </Helmet>

      <main className="min-h-screen bg-background pt-32">
        {/* Hero */}
        <section className="container mx-auto px-4 md:px-8 lg:px-16 mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
                About Us
              </p>
              <h1 className="text-5xl md:text-7xl font-display text-foreground mb-6">
                WE ARE <span className="text-primary">DOTMEDIA</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                DotMedia is a full-service creative media production agency
                specializing in photography, ad films, digital marketing, and
                branding. With over a decade of experience, we've helped brands
                tell their stories through compelling visual content.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-display text-foreground">
                      150+
                    </p>
                    <p className="text-muted-foreground text-sm">Projects</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-display text-foreground">50+</p>
                    <p className="text-muted-foreground text-sm">Clients</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-display text-foreground">25+</p>
                    <p className="text-muted-foreground text-sm">Awards</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Zap className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-display text-foreground">10+</p>
                    <p className="text-muted-foreground text-sm">Years</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/PHOTOSHOOTS/022A1082.jpg"
                alt="Our Team"
                className="rounded-lg w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary p-6 rounded-lg">
                <p className="text-5xl font-display text-primary-foreground">
                  10+
                </p>
                <p className="text-primary-foreground/80 text-sm">
                  Years of Excellence
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="bg-card section-padding" ref={sectionRef}>
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
                Our Journey
              </p>
              <h2 className="text-4xl md:text-6xl font-display text-foreground">
                KEY <span className="text-primary">MILESTONES</span>
              </h2>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`flex flex-col md:flex-row items-center gap-8 ${
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    } transform transition-all duration-700 ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div
                      className={`flex-1 ${
                        index % 2 === 0 ? "md:text-left" : "md:text-right"
                      }`}
                    >
                      <p className="text-4xl font-display text-primary mb-2">
                        {milestone.year}
                      </p>
                      <h3 className="text-xl font-display text-foreground mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-primary relative z-10" />
                    <div className="flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Best Projects */}
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
                Featured Work
              </p>
              <h2 className="text-4xl md:text-6xl font-display text-foreground">
                BEST <span className="text-primary">PROJECTS</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="group relative overflow-hidden rounded-lg aspect-[3/4]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-primary text-sm uppercase tracking-wider mb-2">
                      {project.client}
                    </p>
                    <h3 className="text-2xl font-display text-foreground">
                      {project.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section-padding bg-card">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
                Testimonials
              </p>
              <h2 className="text-4xl md:text-6xl font-display text-foreground">
                CLIENT <span className="text-primary">WORDS</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="bg-secondary/30 p-8 rounded-lg relative"
                >
                  <Quote className="absolute top-4 right-4 text-primary/20 w-12 h-12" />
                  <p className="text-foreground text-lg mb-6 italic">
                    "{t.content}"
                  </p>
                  <div>
                    <p className="font-display text-foreground">{t.name}</p>
                    <p className="text-muted-foreground text-sm">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
