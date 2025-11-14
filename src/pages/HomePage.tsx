import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { BrandCarousel } from '../components/BrandCarousel';
import { ProductsSection } from '../components/ProductsSection';
import { DiscountBanner } from '../components/DiscountBanner';
import { SupportSection } from '../components/SupportSection';
import { TopCollectionSection } from '../components/TopCollectionSection';
import { Footer } from '../components/Footer';

export const HomePage = () => {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />
      <HeroSection />
      <BrandCarousel />
      <ProductsSection />
      <DiscountBanner />
      <SupportSection />
      <TopCollectionSection />
      <Footer />
    </div>
  );
};

export default HomePage;