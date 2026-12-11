'use client';

import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface AdminImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function AdminImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'Preview unavailable',
}: AdminImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || !src.trim() || hasError) {
    return (
      <div className="w-full h-full bg-[#23262D] text-white/75 flex flex-col items-center justify-center p-4 text-center select-none">
        <ImageOff className="w-5 h-5 text-[#DAA14C] mb-1.5" aria-hidden="true" />
        <span className="text-[11px] font-medium text-white/75 line-clamp-2 max-w-[180px]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
