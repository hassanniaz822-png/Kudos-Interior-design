interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'text-left'} ${className}`.trim()}
    >
      {eyebrow && (
        <p className="text-[12px] uppercase tracking-[0.18em] text-accent-gold font-bold mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-[-0.025em] ${
          isDark ? 'text-white' : 'text-[#202020]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-[15px] md:text-base leading-relaxed max-w-2xl ${
            isCentered ? 'mx-auto' : ''
          } ${isDark ? 'text-[#9B9B9B]' : 'text-[#535353]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
