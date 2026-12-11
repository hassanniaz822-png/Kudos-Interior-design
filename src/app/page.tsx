import { getWorkspaceState } from '@/lib/cms/store';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandIntroSection } from '@/components/home/BrandIntroSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { KitchenFeaturesReelsSection } from '@/components/home/KitchenFeaturesReelsSection';
import { GermanKitchenGallerySection } from '@/components/home/GermanKitchenGallerySection';
import { KitchenRangesQuoteSection } from '@/components/home/KitchenRangesQuoteSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { MeticulousDetailsSection } from '@/components/home/MeticulousDetailsSection';
import { HomeBlogSection } from '@/components/home/HomeBlogSection';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { workspace } = await getWorkspaceState();
  const activeSlides = workspace.slides.filter((slide) => slide.isActive);

  return (
    <div className="bg-[#23262D]">
      <HeroSection slides={activeSlides.length > 0 ? activeSlides : undefined} />
      <BrandIntroSection storyOverride={workspace.siteContent.brandStory} />
      <ServicesSection />
      <WhyChooseUsSection />
      <KitchenFeaturesReelsSection />
      <GermanKitchenGallerySection />
      <KitchenRangesQuoteSection />
      <TestimonialsSection />
      <MeticulousDetailsSection />
      <HomeBlogSection />
      <ConsultationBanner />
    </div>
  );
}
