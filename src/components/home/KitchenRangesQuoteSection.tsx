import { ArrowRight, Quote } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { Button } from '@/components/ui/Button';

export function KitchenRangesQuoteSection() {
  const { kitchenRangesQuote } = homeData;

  return (
    <section className="bg-[#1C1B1A] text-[#FAF9F6] py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 xl:px-10 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 border border-[#C69749]/40 text-[#C69749] mb-6">
          <Quote className="w-5 h-5" aria-hidden="true" />
        </div>

        <p className="text-xs uppercase tracking-[0.26em] text-[#C69749] font-medium mb-3">
          {kitchenRangesQuote.kicker}
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF9F6] leading-tight mb-7">
          {kitchenRangesQuote.title}
        </h2>

        <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[26px] text-[#EAE5DD] leading-relaxed max-w-3xl mx-auto mb-6">
          &ldquo;{kitchenRangesQuote.quoteStatement}&rdquo;
        </blockquote>

        <p className="text-base text-[#D8D3CB] leading-relaxed max-w-2xl mx-auto mb-10">
          {kitchenRangesQuote.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            href={kitchenRangesQuote.ctaHref}
            variant="primary"
            size="lg"
            className="bg-[#C69749] border-[#C69749] text-[#1C1B1A] hover:bg-[#B89768] hover:border-[#B89768] font-semibold"
          >
            <span>{kitchenRangesQuote.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button
            href={kitchenRangesQuote.secondaryCtaHref}
            variant="outline"
            tone="dark"
            size="lg"
          >
            {kitchenRangesQuote.secondaryCtaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
