import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ShoppingBasket,
  ShoppingCart,
  CreditCard,
  Package,
  ArrowRight,
} from "lucide-react";

const Ecommerce = () => {
  const features = [
    {
      icon: ShoppingCart,
      title: "Store Development",
      description:
        "Custom ecommerce platforms built for optimal user experience and conversion rates.",
    },
    {
      icon: CreditCard,
      title: "Payment Integration",
      description:
        "Secure payment gateway integration supporting multiple payment methods and currencies.",
    },
    {
      icon: Package,
      title: "Product Management",
      description:
        "Efficient product catalog management, inventory tracking, and order fulfillment systems.",
    },
    {
      icon: ShoppingBasket,
      title: "Marketing & SEO",
      description:
        "Ecommerce-specific marketing strategies to drive traffic and increase sales.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Ecommerce Solutions | Dot Media Brand Studio</title>
        <meta
          name="description"
          content="End-to-end ecommerce solutions that drive sales and create seamless shopping experiences for your customers."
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
                  <ShoppingBasket
                    className="text-primary"
                    size={32}
                    strokeWidth={1.5}
                  />
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground mb-6">
                ECOMMERCE <span className="text-primary">SOLUTIONS</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">
                End-to-end ecommerce solutions that drive sales and create
                seamless shopping experiences for your customers with powerful
                technology.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Launch Your Store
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
                Why Choose Our <span className="text-primary">Ecommerce</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We build ecommerce platforms that do more than just sell—they
                create exceptional shopping experiences that keep customers
                coming back. Our solutions combine cutting-edge technology with
                user-centric design to maximize conversions and customer
                satisfaction.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From small boutiques to large-scale marketplaces, we provide
                scalable solutions that grow with your business and adapt to
                changing market demands.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-card/30">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-6">
              Ready to Grow Your{" "}
              <span className="text-primary">Online Store?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your ecommerce needs and build a platform that
              drives sales and delights customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Get Started
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/works"
                className="inline-flex items-center justify-center gap-2 bg-background border border-border text-foreground px-8 py-4 rounded-full font-medium hover:border-primary transition-colors"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Ecommerce;
