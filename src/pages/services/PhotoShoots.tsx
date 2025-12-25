import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Camera,
  Aperture,
  Sparkles,
  Image as ImageIcon,
  ArrowRight,
} from "lucide-react";

const PhotoShoots = () => {
  const features = [
    {
      icon: Aperture,
      title: "Product Photography",
      description:
        "Stunning product shots that showcase your offerings in the best light and drive sales.",
    },
    {
      icon: Sparkles,
      title: "Fashion & Editorial",
      description:
        "Creative fashion photography and editorial shoots that capture style and personality.",
    },
    {
      icon: ImageIcon,
      title: "Event Coverage",
      description:
        "Professional event photography that captures every important moment with artistic precision.",
    },
    {
      icon: Camera,
      title: "Commercial Shoots",
      description:
        "High-quality commercial photography for advertising, marketing, and brand campaigns.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Professional Photography Services | Dot Media Brand Studio
        </title>
        <meta
          name="description"
          content="Professional photography services that capture the essence of your brand with stunning visuals and creative direction."
        />
      </Helmet>

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="section-padding pt-32 md:pt-40 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-[120px]" />
          </div>

          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                  <Camera
                    className="text-primary"
                    size={32}
                    strokeWidth={1.5}
                  />
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground mb-6">
                PROFESSIONAL <span className="text-primary">PHOTOGRAPHY</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">
                Professional photography that captures the essence of your brand
                with stunning visuals and creative direction that tells your
                unique story.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Book a Shoot
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="section-padding bg-card/30">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-12 text-center">
              Our <span className="text-primary">Services</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-background border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_40px_hsl(0_100%_50%_/_0.1)]"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center mb-6">
                    <feature.icon
                      className="text-primary"
                      size={24}
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="text-2xl font-display text-foreground mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-display text-foreground mb-8">
                Why Choose Our <span className="text-primary">Photography</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our photography goes beyond just taking pictures—we create
                visual narratives that resonate with your audience. With
                state-of-the-art equipment and a keen eye for detail, we deliver
                images that elevate your brand and leave lasting impressions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether it's product photography, fashion editorials, or event
                coverage, we bring creativity, professionalism, and technical
                excellence to every shoot.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-card/30">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-6">
              Ready to Capture <span className="text-primary">Your Story?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your photography needs and create stunning visuals
              that showcase your brand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Book Now
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/works?category=photo-shoots"
                className="inline-flex items-center justify-center gap-2 bg-background border border-border text-foreground px-8 py-4 rounded-full font-medium hover:border-primary transition-colors"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default PhotoShoots;
