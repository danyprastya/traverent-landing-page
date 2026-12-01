import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroAndFleetSection } from '@/components/sections/HeroAndFleetSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { HomeJsonLd } from '@/components/seo/JsonLd';

export default function HomePage() {
  return (
    <>
      <HomeJsonLd />
      <Navbar variant="floating" />
      <main>
        <HeroAndFleetSection />
        <AboutSection />
        <TestimonialsSection />
        <BlogSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
