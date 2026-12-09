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
        <p className="text-xs uppercase tracking-[0.25em] text-[#B89768] font-medium mb-3.5">
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl md:text-4xl lg:text-5xl font-normal leading-tight ${
          isDark ? 'text-[#FAF9F6]' : 'text-[#1C1B1A]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed max-w-2xl ${
            isCentered ? 'mx-auto' : ''
          } ${isDark ? 'text-[#D0CBC2]' : 'text-[#5C5A57]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
