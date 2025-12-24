import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Works", path: "/works" },
  { name: "About", path: "/about" },
  { name: "Media", path: "/media" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? "bg-background backdrop-blur-lg py-4 shadow-lg"
          : "bg-background md:bg-transparent py-4 md:py-6 backdrop-blur-lg md:backdrop-blur-none"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="DotMedia Logo"
              className="h-8 w-8 md:h-10 md:w-10 object-contain brightness-0 invert"
            />
            <span className="text-3xl md:text-4xl font-display tracking-wider text-foreground">
              DOT<span className="text-primary">MEDIA</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium uppercase tracking-widest transition-colors duration-300 animated-underline ${
                  location.pathname === link.path
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button variant="primary" size="sm" asChild>
              <a
                href="https://wa.me/917075772733"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground p-2 hover:bg-foreground/10 rounded-lg transition-colors z-50 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-black transition-all duration-300 z-10  ${
          isMobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 h-full w-[280px] bg-black shadow-2xl transition-transform duration-300 ease-out border-l border-white/10  ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col h-full pt-24 px-6 pb-8">
            {/* Navigation Links */}
            <div className="flex flex-col gap-6 items-center flex-1 bg-black text-center">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xl font-display tracking-wider transition-all duration-300 py-2 border-b border-foreground/10 ${
                    location.pathname === link.path
                      ? "text-primary border-primary"
                      : "text-foreground hover:text-primary hover:border-primary/50"
                  }`}
                  style={{
                    animationDelay: `${index * 0.05}s`,
                    opacity: isMobileMenuOpen ? 1 : 0,
                    transform: isMobileMenuOpen
                      ? "translateX(0)"
                      : "translateX(20px)",
                    transition: `all 0.3s ease-out ${index * 0.05}s`,
                  }}
                >
                  {link.name}
                </Link>
              ))}
              <Button
                variant="primary"
                size="lg"
                className="w-fit my-2"
                asChild
              >
                <a
                  href="https://wa.me/917075772733"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect
                </a>
              </Button>
            </div>

            {/* CTA Button */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
