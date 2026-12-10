import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';

export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonTone = 'light' | 'dark';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  className?: string;
}

type LinkButtonProps = BaseButtonProps & {
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>;

type NativeButtonProps = BaseButtonProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3.5 text-[12px]',
  lg: 'px-8 py-4 text-[12px]',
};

function getVariantClasses(variant: ButtonVariant, tone: ButtonTone): string {
  if (variant === 'primary') {
    return 'bg-accent-gold text-white border border-accent-gold hover:bg-accent-gold-hover hover:border-accent-gold-hover';
  }

  if (variant === 'outline') {
    if (tone === 'dark') {
      return 'bg-transparent text-white border border-white/60 hover:bg-accent-gold hover:border-accent-gold hover:text-white';
    }
    return 'bg-transparent text-text-primary border border-text-primary hover:bg-accent-gold hover:border-accent-gold hover:text-white';
  }

  if (tone === 'dark') {
    return 'bg-transparent text-white px-0 py-1 hover:text-accent-gold';
  }
  return 'bg-transparent text-text-primary px-0 py-1 hover:text-accent-gold';
}

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    tone = 'light',
    size = 'md',
    className = '',
    ...rest
  } = props;

  const baseClasses =
    'inline-flex items-center justify-center gap-2 tracking-[0.11em] uppercase font-extrabold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variantClasses = getVariantClasses(variant, tone);
  const appliedSize = variant === 'ghost' ? 'text-[12px]' : sizeClasses[size];
  const combinedClassName = `${baseClasses} ${variantClasses} ${appliedSize} ${className}`.trim();

  if ('href' in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<LinkButtonProps, keyof BaseButtonProps>;
    return (
      <Link href={href} className={combinedClassName} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<NativeButtonProps, keyof BaseButtonProps>;
  return (
    <button
      type={buttonRest.type ?? 'button'}
      className={combinedClassName}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
