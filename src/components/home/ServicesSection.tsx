import { homeData } from '@/data/homeData';
import { MEDIA_ASSETS } from '@/data/media';
import { ServiceCard } from '@/components/cards/ServiceCard';

export function ServicesSection() {
  return (
    <section
      className="relative bg-[#23262D] py-16 lg:py-24 border-b border-white/10"
      style={{
        backgroundImage: `url(${MEDIA_ASSETS.brand.bgPattern1})`,
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {homeData.featuredServiceCards.map((card) => (
            <ServiceCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
