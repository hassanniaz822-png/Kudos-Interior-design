import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/cards/ServiceCard';

export function ServicesSection() {
  const { servicesIntro, featuredServiceCards } = homeData;

  return (
    <section className="bg-bg-secondary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <SectionHeading
          eyebrow={servicesIntro.kicker}
          title={servicesIntro.title}
          subtitle={servicesIntro.subtitle}
          align="center"
          theme="light"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {featuredServiceCards.map((card) => (
            <ServiceCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
