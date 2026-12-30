import { Check, MessageCircle, X } from 'lucide-react';
import { type ServiceItem, buildWhatsAppUrl } from '../data/auraData';
import { SmartImage } from './SmartImage';
import { useModal } from '../hooks/useModal';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export function ServiceModal({
  service,
  onClose,
  onRequestQuote,
}: ServiceModalProps) {
  const dialogRef = useModal<HTMLDivElement>(service !== null, onClose);

  if (!service) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hola Aura Eventos, quisiera recibir información y cotización para el servicio de ${service.title}.`,
  );

  return (
    <div
      className="animate-aura-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-on-surface/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="animate-aura-modal relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-outline-variant bg-surface shadow-2xl focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del servicio"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface/95 text-on-surface transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="bg-champagne md:col-span-5">
            <SmartImage
              src={service.image}
              alt={service.alt}
              className="aspect-[4/3] h-full w-full object-cover md:aspect-auto"
              loading="eager"
            />
          </div>

          <div className="flex flex-col justify-between gap-gutter-lg p-gutter-lg md:col-span-7 md:p-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs pr-8">
                <p className="font-body text-body-sm text-on-surface-variant">
                  {service.idealFor} · {service.leadTime}
                </p>
                <h2
                  id="service-modal-title"
                  className="font-headline text-headline-md text-on-surface text-balance"
                >
                  {service.title}
                </h2>
              </div>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {service.fullDescription}
              </p>

              <div className="border-t border-outline-variant pt-gutter-md">
                <h3 className="mb-gutter-sm font-title text-title-md text-on-surface">
                  Qué incluye la propuesta
                </h3>
                <ul className="flex flex-col gap-2">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-body-sm text-on-surface"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-outline-variant pt-gutter-md">
                <p className="mb-2 font-body text-body-sm text-on-surface-variant">
                  Paleta sugerida
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  {service.palette.map((swatch) => (
                    <div key={swatch.name} className="flex items-center gap-2">
                      <span
                        className="h-5 w-5 rounded-full border border-outline-variant"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span className="font-body text-body-sm text-on-surface">
                        {swatch.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  const title = service.title;
                  onClose();
                  onRequestQuote(title);
                }}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
              >
                Cotizar este servicio
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-lg py-3 font-label text-label-lg text-on-surface transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
