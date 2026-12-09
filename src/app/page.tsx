import { HeroSection } from '@/components/home/HeroSection';
import { BrandIntroSection } from '@/components/home/BrandIntroSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { KitchenFeaturesReelsSection } from '@/components/home/KitchenFeaturesReelsSection';
import { GermanKitchenGallerySection } from '@/components/home/GermanKitchenGallerySection';
import { KitchenRangesQuoteSection } from '@/components/home/KitchenRangesQuoteSection';
import { MeticulousDetailsSection } from '@/components/home/MeticulousDetailsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { HomeBlogSection } from '@/components/home/HomeBlogSection';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <KitchenFeaturesReelsSection />
      <GermanKitchenGallerySection />
      <KitchenRangesQuoteSection />
      <MeticulousDetailsSection />
      <TestimonialsSection />
      <HomeBlogSection />
      <ConsultationBanner />
    </>
  );
}
