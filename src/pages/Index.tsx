import { Helmet } from 'react-helmet-async';
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import WorksShowcase from '@/components/home/WorksShowcase';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import LeadershipSection from '@/components/home/LeadershipSection';
import ClientsSection from '@/components/home/ClientsSection';
import EventsSection from '@/components/home/EventsSection';
import CTASection from '@/components/home/CTASection';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>DotMedia | Creative Media Production Agency</title>
        <meta
          name="description"
          content="DotMedia is a leading creative media production agency specializing in photography, ad films, digital marketing, and branding. Transform your vision into visual magic."
        />
        <meta name="keywords" content="media production, photography, ad films, digital marketing, branding, creative agency" />
      </Helmet>

      <main>
        <HeroSection />
        <ServicesSection />
        <WorksShowcase />
        <TestimonialsSection />
        <LeadershipSection />
        <ClientsSection />
        <EventsSection />
        <CTASection />
      </main>
    </>
  );
};

export default Index;
