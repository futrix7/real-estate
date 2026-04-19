import Hero from '@/components/Hero';
import PropertyTypes from '@/components/PropertyTypes';
import FeaturedProperties from '@/components/FeaturedProperties';
import Features from '@/components/Features';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <PropertyTypes />
      <FeaturedProperties />
      <Features />
      <ContactSection />
      <Footer />
    </main>
  );
}
