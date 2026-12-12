'use client';

import { memo, useState } from 'react';
import Image from 'next/image';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export const SafeImage = memo(function SafeImage({
  src,
  alt,
  fill = true,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className = 'object-cover',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1C1C1C] via-[#151515] to-[#231F1A] flex flex-col items-center justify-center p-6 text-center text-[#F5F2EC]">
        <Building2 className="w-8 h-8 text-[#C6A77B] mb-3 opacity-80" strokeWidth={1.25} />
        <p className="font-serif text-lg tracking-wide text-[#F5F2EC]/90 max-w-xs">{alt}</p>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 1200}
      height={height || 900}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
});
