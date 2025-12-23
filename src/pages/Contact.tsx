import { Helmet } from "react-helmet-async";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | DotMedia - Get In Touch</title>
        <meta
          name="description"
          content="Get in touch with DotMedia for business promotions, photoshoot enquiries, or general questions."
        />
      </Helmet>

      <main className="min-h-screen bg-background pt-32">
        {/* Header */}
        <section className="container mx-auto px-4 md:px-8 lg:px-16 mb-16">
          <div className="text-center">
            <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
              Get In Touch
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-foreground">
              CONTACT <span className="text-primary">US</span>
            </h1>
          </div>
        </section>

        {/* Contact Info */}
        <section className="container mx-auto px-4 md:px-8 lg:px-16 pb-20">
          <div className="max-w-3xl mx-auto">
            <div>
              <h2 className="text-3xl font-display text-foreground mb-8">
                LET'S TALK
              </h2>
              <p className="text-muted-foreground mb-10 text-lg">
                Have a project in mind or need more information? We're here to
                help. Reach out to us through any of the channels below.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display text-foreground mb-1">
                      Visit Us
                    </h3>
                    <p className="text-muted-foreground">
                      Plot 97 Vivekanandapuram colony, Sainikipuri <br />
                      Secunderabad Telengana 500094
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display text-foreground mb-1">
                      Call Us
                    </h3>
                    <p className="text-muted-foreground">
                      +91 70757 72733
                      <br />
                      +91 81066 00391
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display text-foreground mb-1">
                      Email Us
                    </h3>
                    <p className="text-muted-foreground">
                      hello@dotmedia.co.in
                      <br />
                      dotmedia.co.in@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display text-foreground mb-1">
                      WhatsApp
                    </h3>
                    <p className="text-muted-foreground mb-3">
                      +91 70757 72733
                    </p>
                    <Button variant="primary" size="sm" asChild>
                      <a
                        href="https://wa.me/917075772733"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Chat on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="h-96 bg-card">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98784368459418!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1629794729807!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{
              border: 0,
              filter: "grayscale(100%) invert(92%) contrast(83%)",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="DotMedia Location"
          />
        </section>
      </main>
    </>
  );
};

export default Contact;
