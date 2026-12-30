import type { ReactNode } from 'react';
import { Maximize2 } from 'lucide-react';
import { type GalleryItem } from '../data/auraData';
import { SmartImage } from './SmartImage';

interface GalleryFigureProps {
  item: GalleryItem;
  onOpen: (itemId: string) => void;
  /** Clases de posición dentro de la cuadrícula. */
  className?: string;
  /** Proporción o tamaño del área de la imagen. */
  buttonClassName: string;
  zoomClassName?: string;
  captionClassName?: string;
  /** Contenido del pie; por defecto, la leyenda. */
  children?: ReactNode;
}

export function GalleryFigure({
  item,
  onOpen,
  className = '',
  buttonClassName,
  zoomClassName = 'group-hover:scale-[1.04]',
  captionClassName = '',
  children,
}: GalleryFigureProps) {
  return (
    <figure className={`group flex flex-col gap-2.5 ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(item.id)}
        className={`relative overflow-hidden rounded-xl bg-champagne text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer ${buttonClassName}`}
        aria-label={`Ampliar imagen: ${item.caption}`}
      >
        <SmartImage
          src={item.src}
          alt={item.alt}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${zoomClassName}`}
        />

        {/* Overlay editorial al hacer hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#302b2c]/70 via-[#302b2c]/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <div className="flex justify-end">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-on-surface backdrop-blur-xs">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </div>
          <span className="font-headline text-title-md text-white drop-shadow-xs">
            {item.categoryLabel}
          </span>
        </div>
      </button>

      <figcaption
        className={`px-0.5 font-body text-body-sm text-on-surface-variant transition-colors duration-200 group-hover:text-on-surface ${captionClassName}`}
      >
        {children ?? item.caption}
      </figcaption>
    </figure>
  );
}