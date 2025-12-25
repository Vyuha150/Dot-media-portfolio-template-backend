import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Target,
  TrendingUp,
  Users,
  BarChart3,
  Megaphone,
  ArrowRight,
} from "lucide-react";

const DigitalMarketing = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "SEO & SEM",
      description:
        "Boost your search rankings and drive targeted traffic through optimized search strategies.",
    },
    {
      icon: Users,
      title: "Social Media Marketing",
      description:
        "Engage your audience across platforms with compelling social media campaigns.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description:
        "Data-driven insights to measure success and optimize your marketing ROI.",
    },
    {
      icon: Megaphone,
      title: "PPC Campaigns",
      description:
        "Targeted paid advertising campaigns that deliver measurable results and conversions.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Digital Marketing Services | Dot Media Brand Studio</title>
        <meta
          name="description"
          content="Strategic digital marketing campaigns that amplify your reach and convert audiences into customers through data-driven solutions."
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
                  <Target
                    className="text-primary"
                    size={32}
                    strokeWidth={1.5}
                  />
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground mb-6">
                DIGITAL <span className="text-primary">MARKETING</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">
                Strategic digital campaigns that amplify your reach and convert
                audiences into customers through data-driven marketing
                solutions.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Get Started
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
                Why Choose Our{" "}
                <span className="text-primary">Digital Marketing</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We don't just run campaigns—we build digital ecosystems that
                drive sustainable growth. Our team combines creative excellence
                with analytical precision to deliver measurable results that
                exceed your business goals.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From strategy development to execution and optimization, we're
                your partner in navigating the ever-evolving digital landscape
                and staying ahead of the competition.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-card/30">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-6">
              Ready to Grow Your{" "}
              <span className="text-primary">Online Presence?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how our digital marketing strategies can help you
              reach and convert your target audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Start Your Project
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/works?category=digital-marketing"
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

export default DigitalMarketing;
