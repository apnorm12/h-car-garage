import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { ReviewsSection } from '@/components/reviews-section';
import { ServicesSection } from '@/components/services-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="bg-white" data-testid="home-page">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ReviewsSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
