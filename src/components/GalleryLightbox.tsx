import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type GalleryItem } from '../data/auraData';
import { SmartImage } from './SmartImage';
import { useModal } from '../hooks/useModal';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onRequestQuoteForStyle: (caption: string) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
  onRequestQuoteForStyle,
}: GalleryLightboxProps) {
  const item = activeIndex !== null ? items[activeIndex] : null;

  const dialogRef = useModal<HTMLDivElement>(item !== null, onClose);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onNavigate]);

  if (!item || activeIndex === null) return null;

  const handlePrev = () => {
    onNavigate((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onNavigate((activeIndex + 1) % items.length);
  };

  return (
    <div
      className="animate-aura-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-on-surface/85 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="animate-aura-modal relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface shadow-2xl focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-outline-variant bg-surface px-gutter-md py-gutter-sm lg:px-gutter-lg">
          <div className="flex items-center gap-2 text-body-sm text-on-surface-variant">
            <span>{item.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar galería"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-surface-container-low">
          {/* key: reinicia el estado de carga/error al cambiar de foto */}
          <SmartImage
            key={item.src}
            src={item.src}
            alt={item.alt}
            className="max-h-[65vh] w-full object-contain"
            loading="eager"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Fotografía anterior"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-outline-variant bg-surface/95 text-on-surface shadow-sm transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente fotografía"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-outline-variant bg-surface/95 text-on-surface shadow-sm transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption & action */}
        <div className="flex flex-col justify-between gap-gutter-md border-t border-outline-variant bg-surface px-gutter-md py-gutter-md sm:flex-row sm:items-center lg:px-gutter-lg">
          <div className="flex flex-col gap-0.5">
            <p className="font-headline text-headline-sm text-on-surface">
              {item.caption}
            </p>
            {item.extraLabel && (
              <p className="font-body text-body-sm text-on-surface-variant">
                {item.extraLabel}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuoteForStyle(item.caption);
            }}
            className="inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
          >
            Cotizar este estilo
          </button>
        </div>
      </div>
    </div>
  );
}
