import { Helmet } from "react-helmet-async";
import { Instagram, Facebook, Youtube } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "/MEDIA/image1.jpg",
    alt: "Professional Photography",
    instagramUrl:
      "https://www.instagram.com/reel/DMpsLqMy7l8/?igsh=ZTByYjkzam9lc2xi",
  },
  {
    id: 2,
    src: "/MEDIA/image2.jpg",
    alt: "Event Coverage",
    instagramUrl:
      "https://www.instagram.com/reel/DMpq82ASqxz/?igsh=MThycmRkejd2MXg5Mw==",
  },
  {
    id: 3,
    src: "/MEDIA/image3.jpg",
    alt: "Lifestyle Shoot",
    instagramUrl:
      "https://www.instagram.com/p/DMIIitaSQAK/?igsh=YWo1Mmt5c2ltZDE=",
  },
];

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/dotmedia.india?igsh=MW42Y3Z5bHc5dm03Zw==",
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <a
                key={image.id}
                href={image.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-lg animate-fade-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </a>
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
              <video
                controls
                className="w-full h-full object-cover"
                poster="/CREATIVES/AQUA the park newspaper sizefront.jpg"
              >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Media;
