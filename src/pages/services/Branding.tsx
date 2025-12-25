import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Palette, Sparkles, Layers, PenTool, ArrowRight } from "lucide-react";

const Branding = () => {
  const features = [
    {
      icon: PenTool,
      title: "Logo Design",
      description:
        "Memorable logos that capture your brand essence and make a lasting impression.",
    },
    {
      icon: Layers,
      title: "Brand Identity",
      description:
        "Complete brand identity systems including colors, typography, and visual guidelines.",
    },
    {
      icon: Sparkles,
      title: "Brand Strategy",
      description:
        "Strategic positioning and messaging that differentiates your brand in the market.",
    },
    {
      icon: Palette,
      title: "Visual Design",
      description:
        "Cohesive visual design across all touchpoints for consistent brand experiences.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Branding & Identity Services | Dot Media Brand Studio</title>
        <meta
          name="description"
          content="Complete brand identity solutions that make your business stand out from the competition with memorable designs."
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
                  <Palette
                    className="text-primary"
                    size={32}
                    strokeWidth={1.5}
                  />
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground mb-6">
                BRAND <span className="text-primary">IDENTITY</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">
                Complete brand identity solutions that make your business stand
                out from the competition with memorable designs and strategic
                positioning.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Build Your Brand
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="section-padding bg-card/30">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-12 text-center">
              Our <span className="text-primary">Expertise</span>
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
                Why Choose Our <span className="text-primary">Branding</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Your brand is more than a logo—it's the complete experience your
                customers have with your business. We create cohesive brand
                identities that resonate emotionally, communicate clearly, and
                drive recognition across every touchpoint.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From startups to established enterprises, we bring strategic
                thinking and creative excellence to build brands that stand the
                test of time and outshine the competition.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-card/30">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-6">
              Ready to Build a{" "}
              <span className="text-primary">Memorable Brand?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your branding needs and create an identity that sets
              you apart.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Start Your Brand
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/works?category=branding"
                className="inline-flex items-center justify-center gap-2 bg-background border border-border text-foreground px-8 py-4 rounded-full font-medium hover:border-primary transition-colors"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Branding;
