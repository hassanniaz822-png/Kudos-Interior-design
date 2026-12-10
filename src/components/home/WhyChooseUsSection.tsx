import { Award, LayoutGrid, Layers, Ruler } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';

function renderFeatureIcon(iconName: 'layers' | 'grid' | 'ruler' | 'badge') {
  switch (iconName) {
    case 'layers':
      return <Layers className="w-6 h-6 text-[#DAA14C]" aria-hidden="true" />;
    case 'grid':
      return <LayoutGrid className="w-6 h-6 text-[#DAA14C]" aria-hidden="true" />;
    case 'ruler':
      return <Ruler className="w-6 h-6 text-[#DAA14C]" aria-hidden="true" />;
    case 'badge':
      return <Award className="w-6 h-6 text-[#DAA14C]" aria-hidden="true" />;
  }
}

export function WhyChooseUsSection() {
  const { whyChooseUs } = homeData;

  return (
    <section className="bg-[#23262D] py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow={whyChooseUs.kicker}
          title={whyChooseUs.title}
          align="center"
          theme="dark"
          className="mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {whyChooseUs.features.map((feature) => (
            <div
              key={feature.id}
              className="bg-[#30373E] border border-white/10 p-7 lg:p-8 flex flex-col transition-colors duration-300 hover:border-[#DAA14C]"
            >
              <div className="w-14 h-14 rounded-full bg-[#32343B] border border-white/10 flex items-center justify-center mb-6">
                {renderFeatureIcon(feature.iconName)}
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>

              <p className="text-[14px] text-[#C4C8CF] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
