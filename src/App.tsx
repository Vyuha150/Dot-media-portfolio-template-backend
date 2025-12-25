import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Works from "./pages/Works";
import About from "./pages/About";
import Media from "./pages/Media";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import DigitalMarketing from "./pages/services/DigitalMarketing";
import PhotoShoots from "./pages/services/PhotoShoots";
import AdFilms from "./pages/services/AdFilms";
import Branding from "./pages/services/Branding";
import ContentStrategy from "./pages/services/ContentStrategy";
import Ecommerce from "./pages/services/Ecommerce";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/works" element={<Works />} />
            <Route path="/about" element={<About />} />
            <Route path="/media" element={<Media />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/services/digital-marketing"
              element={<DigitalMarketing />}
            />
            <Route path="/services/photo-shoots" element={<PhotoShoots />} />
            <Route path="/services/ad-films" element={<AdFilms />} />
            <Route path="/services/branding" element={<Branding />} />
            <Route
              path="/services/content-strategy"
              element={<ContentStrategy />}
            />
            <Route path="/services/ecommerce" element={<Ecommerce />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
          <WhatsAppButton />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
