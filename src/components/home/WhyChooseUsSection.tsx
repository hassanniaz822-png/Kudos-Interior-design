import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function WhyChooseUsSection() {
  const { whyChooseUs } = homeData;

  return (
    <section className="bg-[#191C20] text-[#FAF9F6] py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <SectionHeading
          eyebrow={whyChooseUs.kicker}
          title={whyChooseUs.title}
          subtitle={whyChooseUs.subtitle}
          align="center"
          theme="dark"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {whyChooseUs.features.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col bg-[#1F2327] border border-white/10 p-7 lg:p-8 transition-colors duration-300 hover:border-[#C69749]/65"
            >
              <span className="font-serif text-3xl text-[#C69749] tabular-nums mb-5 block">
                {feature.indexNumber}
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#FAF9F6] mb-3 leading-snug">
                {feature.title}
              </h3>
              <p className="text-sm text-[#D8D3CB] leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
