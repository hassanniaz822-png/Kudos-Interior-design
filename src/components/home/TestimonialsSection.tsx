import Image from 'next/image';
import { homeData } from '@/data/homeData';
import { MEDIA_ASSETS } from '@/data/media';
import { testimonialsData } from '@/data/testimonialsData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TestimonialCard } from '@/components/cards/TestimonialCard';
import { Button } from '@/components/ui/Button';

export function TestimonialsSection() {
  const { testimonialsIntro } = homeData;
  const featuredIds = ['testimonial-cathy-gleeson', 'testimonial-dinesh-hirani'];
  const featuredReviews = testimonialsData.filter((t) =>
    featuredIds.includes(t.id)
  );

  return (
    <section
      className="relative bg-[#23262D] py-16 lg:py-24 border-b border-white/10"
      style={{
        backgroundImage: `url(${MEDIA_ASSETS.brand.bgPattern2})`,
        backgroundPosition: 'top left',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow={testimonialsIntro.kicker}
          title={testimonialsIntro.title}
          align="center"
          theme="dark"
          className="mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          {featuredReviews.map((review) => (
            <div key={review.id} className="flex flex-col gap-5">
              {review.imageUrl && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#30373E] border border-white/10">
                  <Image
                    src={review.imageUrl}
                    alt={review.imageAlt ?? `${review.clientName} project`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              )}
              <TestimonialCard testimonial={review} theme="dark" />
            </div>
          ))}
        </div>

        {testimonialsIntro.ctaLabel && testimonialsIntro.ctaHref && (
          <div className="mt-10 lg:mt-12 text-center">
            <Button
              href={testimonialsIntro.ctaHref}
              variant="outline"
              tone="dark"
              size="md"
            >
              {testimonialsIntro.ctaLabel}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
