import { Compass, Layers, Ruler, ShieldCheck } from 'lucide-react';
import { aboutData } from '@/data/aboutData';
import { SectionHeading } from '@/components/ui/SectionHeading';

const VALUE_ICONS = [Compass, Layers, Ruler, ShieldCheck];

export function CraftsmanshipValues() {
  const { values } = aboutData;

  return (
    <section className="bg-bg-secondary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <SectionHeading
          eyebrow={values.kicker}
          title={values.title}
          subtitle={values.subtitle}
          align="center"
          theme="light"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {values.items.map((item, index) => {
            const IconComponent = VALUE_ICONS[index % VALUE_ICONS.length];
            return (
              <article
                key={item.id}
                className="bg-surface border border-[#E5E0D8] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-border-subtle">
                    <span className="font-serif text-2xl text-[#B89768] tabular-nums">
                      {item.indexNumber}
                    </span>
                    <IconComponent
                      className="w-5 h-5 text-text-primary/80"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-text-primary mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
