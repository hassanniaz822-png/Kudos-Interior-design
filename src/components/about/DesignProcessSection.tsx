import { aboutData } from '@/data/aboutData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function DesignProcessSection() {
  const { process } = aboutData;

  return (
    <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <SectionHeading
          eyebrow={process.kicker}
          title={process.title}
          subtitle={process.subtitle}
          align="center"
          theme="light"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
          {process.steps.map((step, index) => {
            const isLast = index === process.steps.length - 1;
            return (
              <article key={step.stepNumber} className="relative flex flex-col">
                {/* Step Numeral & Desktop Connecting Rule */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="inline-flex items-center justify-center w-12 h-12 border border-[#B89768]/60 bg-surface font-serif text-2xl text-[#B89768] tabular-nums shrink-0">
                    {step.stepNumber}
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block h-[1px] flex-1 bg-border-subtle"
                    />
                  )}
                </div>

                <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-2 tabular-nums">
                  {step.duration}
                </p>
                <h3 className="font-serif text-2xl font-normal text-text-primary leading-snug mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
