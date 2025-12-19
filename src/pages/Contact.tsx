import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Mail, Phone, MapPin, Send, Camera, Briefcase } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"business" | "photoshoot">(
    "business"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
  };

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

        {/* Contact Info & Forms */}
        <section className="container mx-auto px-4 md:px-8 lg:px-16 pb-20">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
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
              </div>
            </div>

            {/* Forms */}
            <div className="bg-card p-8 md:p-10 rounded-lg">
              {/* Tabs */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setActiveTab("business")}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === "business"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  <Briefcase size={18} />
                  Business Inquiry
                </button>
                <button
                  onClick={() => setActiveTab("photoshoot")}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === "photoshoot"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  <Camera size={18} />
                  Photoshoot Inquiry
                </button>
              </div>

              {/* Business Form */}
              {activeTab === "business" && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Company Name
                      </label>
                      <Input
                        placeholder="Your company"
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Name
                      </label>
                      <Input
                        placeholder="Your name"
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone
                      </label>
                      <Input
                        type="tel"
                        placeholder="+1 234 567 890"
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Service Interested In
                    </label>
                    <select className="w-full bg-secondary border border-border rounded-md px-4 py-3 text-foreground">
                      <option>Select a service</option>
                      <option>Ad Films</option>
                      <option>Digital Marketing</option>
                      <option>Branding</option>
                      <option>Social Media</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Project Details
                    </label>
                    <Textarea
                      placeholder="Tell us about your project..."
                      rows={4}
                      className="bg-secondary border-border"
                    />
                  </div>
                  <Button variant="primary" size="lg" className="w-full">
                    Send Inquiry <Send size={18} className="ml-2" />
                  </Button>
                </form>
              )}

              {/* Photoshoot Form */}
              {activeTab === "photoshoot" && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Name
                      </label>
                      <Input
                        placeholder="Your name"
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone
                      </label>
                      <Input
                        type="tel"
                        placeholder="+1 234 567 890"
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Preferred Date
                      </label>
                      <Input
                        type="date"
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Type of Photoshoot
                    </label>
                    <select className="w-full bg-secondary border border-border rounded-md px-4 py-3 text-foreground">
                      <option>Select type</option>
                      <option>Portrait</option>
                      <option>Product</option>
                      <option>Event</option>
                      <option>Wedding</option>
                      <option>Fashion</option>
                      <option>Corporate</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Location
                    </label>
                    <Input
                      placeholder="Where should we shoot?"
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Additional Details
                    </label>
                    <Textarea
                      placeholder="Tell us more about what you're looking for..."
                      rows={4}
                      className="bg-secondary border-border"
                    />
                  </div>
                  <Button variant="primary" size="lg" className="w-full">
                    Book Consultation <Send size={18} className="ml-2" />
                  </Button>
                </form>
              )}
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
