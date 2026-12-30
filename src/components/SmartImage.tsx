import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-champagne via-surface-container-high to-rosa-empolvado/40 p-6 text-center text-primary ${className}`}
      >
        <Flower2 className="h-8 w-8 stroke-[1.5] text-dorado-suave" aria-hidden="true" />
        <span className="max-w-[22ch] font-headline text-body-md font-semibold text-on-surface-variant">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      // Si ya hay una transición (zoom en hover), no la sobrescribimos.
      className={`${className} ${
        className.includes('transition-') ? '' : 'transition-opacity duration-300'
      } ${
        isLoaded ? 'opacity-100' : 'opacity-90'
      }`}
    />
  );
}
