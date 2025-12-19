import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Instagram, Facebook, Youtube, X } from "lucide-react";

const galleryImages = [
  { id: 1, src: "/PHOTOSHOOTS/022A0848.jpg", alt: "Professional Photography" },
  { id: 2, src: "/PHOTOSHOOTS/022A0919.jpg", alt: "Event Coverage" },
  { id: 3, src: "/PHOTOSHOOTS/022A1082.jpg", alt: "Lifestyle Shoot" },
  { id: 4, src: "/PHOTOSHOOTS/0I5A5423 copy.jpg", alt: "Food Photography" },
  { id: 5, src: "/PHOTOSHOOTS/0I5A5436 copy.jpg", alt: "Product Photography" },
  { id: 6, src: "/PHOTOSHOOTS/0I5A5492 copy.jpg", alt: "Creative Shoot" },
  { id: 7, src: "/PHOTOSHOOTS/img7.jpg", alt: "Studio Photography" },
  { id: 8, src: "/PHOTOSHOOTS/img11.jpg", alt: "Professional Event" },
  { id: 9, src: "/PHOTOSHOOTS/0I5A8619.jpg", alt: "Commercial Photography" },
  { id: 10, src: "/PHOTOSHOOTS/0I5A8620.jpg", alt: "Brand Photography" },
  { id: 11, src: "/PHOTOSHOOTS/img1.jpg", alt: "Editorial Shoot" },
  { id: 12, src: "/PHOTOSHOOTS/img5.jpg", alt: "Creative Direction" },
];

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com",
    handle: "@dotmedia",
    followers: "50K",
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://facebook.com",
    handle: "DotMedia",
    followers: "35K",
  },
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://youtube.com",
    handle: "DotMedia",
    followers: "25K",
  },
];

const Media = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <Helmet>
        <title>Media & Gallery | DotMedia</title>
        <meta
          name="description"
          content="Explore DotMedia's gallery of stunning photography and connect with us on social media."
        />
      </Helmet>

      <main className="min-h-screen bg-background pt-32">
        {/* Header */}
        <section className="container mx-auto px-4 md:px-8 lg:px-16 mb-16">
          <div className="text-center">
            <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
              Gallery
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-foreground">
              MEDIA & <span className="text-primary">GALLERY</span>
            </h1>
          </div>
        </section>

        {/* Gallery */}
        <section className="container mx-auto px-4 md:px-8 lg:px-16 mb-20">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className="break-inside-avoid group relative overflow-hidden rounded-lg cursor-pointer animate-fade-up"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-foreground font-display text-lg">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Social Links */}
        <section className="section-padding bg-card">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
                Connect With Us
              </p>
              <h2 className="text-4xl md:text-6xl font-display text-foreground">
                FOLLOW <span className="text-primary">US</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-secondary/30 p-8 rounded-lg text-center hover:bg-primary transition-all duration-500"
                >
                  <social.icon className="w-12 h-12 mx-auto mb-4 text-primary group-hover:text-primary-foreground transition-colors" />
                  <h3 className="text-xl font-display text-foreground group-hover:text-primary-foreground mb-2">
                    {social.name}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-primary-foreground/80 text-sm mb-1">
                    {social.handle}
                  </p>
                  <p className="text-primary group-hover:text-primary-foreground font-display">
                    {social.followers} Followers
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* YouTube Embed */}
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
                Watch
              </p>
              <h2 className="text-4xl md:text-6xl font-display text-foreground">
                OUR <span className="text-primary">SHOWREEL</span>
              </h2>
            </div>
            <div className="max-w-4xl mx-auto aspect-video rounded-lg overflow-hidden bg-card">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1&rel=0"
                title="DotMedia Showreel"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-foreground hover:text-primary"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage}
              alt="Gallery"
              className="max-w-full max-h-[90vh] rounded-lg"
            />
          </div>
        )}
      </main>
    </>
  );
};

export default Media;
