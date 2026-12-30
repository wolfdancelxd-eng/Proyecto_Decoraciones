/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { motion, MotionConfig, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Gem,
  Heart,
  MessageCircle,
  Palette,
  Sparkles,
} from 'lucide-react';
import {
  ABOUT_MEDIA,
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  HERO_MEDIA,
  NAV_LINKS,
  PROCESS_STEPS,
  SERVICES,
  VALUES,
  buildWhatsAppUrl,
  type GalleryCategory,
  type ServiceItem,
} from './data/auraData';
import { Navbar } from './components/Navbar';
import { SmartImage } from './components/SmartImage';
import { GalleryFigure } from './components/GalleryFigure';
import { ServiceModal } from './components/ServiceModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { QuoteModal } from './components/QuoteModal';

const HERO_WHATSAPP_URL = buildWhatsAppUrl(
  'Hola Aura Eventos, quiero cotizar mi evento',
);
const FOOTER_WHATSAPP_URL = buildWhatsAppUrl(
  'Hola Aura Eventos, quisiera recibir información sobre sus servicios de decoración',
);

const EASE_AURA = [0.2, 0, 0, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_AURA },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const viewportRepeat = { once: false, amount: 0.15 as const };

function ValueIcon({ icon }: { icon: 'palette' | 'heart' | 'gem' }) {
  if (icon === 'palette') {
    return (
      <Palette
        className="mt-1 h-5 w-5 shrink-0 text-primary"
        aria-hidden="true"
      />
    );
  }
  if (icon === 'heart') {
    return (
      <Heart
        className="mt-1 h-5 w-5 shrink-0 text-primary"
        aria-hidden="true"
      />
    );
  }
  return (
    <Gem className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
  );
}

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null,
  );
  const [galleryCategory, setGalleryCategory] =
    useState<GalleryCategory>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePresetService, setQuotePresetService] = useState<
    string | undefined
  >(undefined);
  const [quotePresetNotes, setQuotePresetNotes] = useState<string | undefined>(
    undefined,
  );

  // Parallax sutil para la imagen principal del Hero
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const visibleGalleryItems =
    galleryCategory === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryCategory);

  const openQuoteModal = (serviceTitle?: string, inspirationNote?: string) => {
    setQuotePresetService(serviceTitle);
    setQuotePresetNotes(inspirationNote);
    setQuoteModalOpen(true);
  };

  const handleOpenGalleryItem = (itemId: string) => {
    const idx = visibleGalleryItems.findIndex((entry) => entry.id === itemId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const leftTall = GALLERY_ITEMS.find((i) => i.layoutSlot === 'left-tall')!;
  const centerTop = GALLERY_ITEMS.find((i) => i.layoutSlot === 'center-top')!;
  const rightTall = GALLERY_ITEMS.find((i) => i.layoutSlot === 'right-tall')!;
  const centerBottom = GALLERY_ITEMS.find(
    (i) => i.layoutSlot === 'center-bottom',
  )!;
  const panoramic = GALLERY_ITEMS.find((i) => i.layoutSlot === 'panoramic')!;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-surface text-on-surface overflow-x-clip">
        <Navbar onOpenQuote={(preset) => openQuoteModal(preset)} />

        <main className="flex-1">
          {/* Hero editorial */}
          <section
            ref={heroRef}
            id="inicio"
            className="relative mx-auto max-w-7xl px-page-margin-mobile pb-section-sm pt-gutter-xl lg:px-page-margin-desktop lg:pb-section-lg lg:pt-section-sm"
          >
            {/* Resplandor ambiental casi imperceptible */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 -z-10 h-96 w-96 rounded-full bg-champagne/40 blur-3xl lg:h-[520px] lg:w-[520px]"
            />

            <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-16">
              {/* Columna texto */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="flex flex-col items-start gap-gutter-md lg:col-span-6 lg:gap-gutter-lg"
              >
                <motion.div
                  variants={fadeUp}
                  className="flex items-center gap-3"
                >
                  <span
                    className="inline-block w-8 border-t border-dorado-suave"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-sm tracking-[0.2em] text-primary uppercase">
                    Atelier de decoración boutique
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-display text-display-lg-mobile leading-[1.08] text-on-surface text-balance lg:text-[64px]"
                >
                  Transformamos tus celebraciones en momentos{' '}
                  <em className="font-normal italic text-primary">
                    inolvidables
                  </em>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="max-w-lg font-body text-body-md text-on-surface-variant text-pretty lg:text-body-lg"
                >
                  Diseñamos espacios únicos con arreglos florales de autor,
                  paletas armoniosas y una ambientación pensada hasta el último
                  detalle.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="flex w-full flex-col items-stretch gap-gutter-sm pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-gutter-md"
                >
                  <a
                    href={HERO_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-gutter-sm rounded-full bg-primary px-7 py-3.5 font-label text-label-lg text-on-primary transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Cotizar por WhatsApp</span>
                  </a>

                  <a
                    href="#galeria"
                    className="inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-2 border-b border-dorado-suave px-2 py-2 font-label text-label-lg text-on-surface transition-colors duration-150 ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave"
                  >
                    <span>Ver nuestros eventos</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </motion.div>
              </motion.div>

              {/* Columna imagen con marco en arco + tarjeta flotante */}
              <motion.div
                initial={{ opacity: 0, x: 32, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: EASE_AURA, delay: 0.12 }}
                className="relative lg:col-span-6 lg:pl-8"
              >
                <motion.div style={{ y: heroImageY }} className="relative">
                  {/* Marco decorativo trasero sutil */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-t-full border border-dorado-suave/60 lg:block"
                  />

                  <div className="relative overflow-hidden rounded-t-full bg-champagne p-2.5 lg:p-3.5">
                    <div className="aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-t-full bg-surface-container-low">
                      <SmartImage
                        src={HERO_MEDIA.src}
                        alt={HERO_MEDIA.alt}
                        className="h-full w-full object-cover"
                        loading="eager"
                      />
                    </div>
                  </div>

                  {/* Tarjeta flotante editorial */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      ease: EASE_AURA,
                      delay: 0.45,
                    }}
                    className="absolute -left-2 bottom-6 flex items-center gap-3 rounded-lg border border-outline-variant/60 bg-surface-container-lowest/95 px-4 py-3 shadow-sm backdrop-blur-sm lg:-left-8 lg:bottom-10 lg:px-5 lg:py-3.5"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-champagne text-primary">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-headline text-title-md leading-tight text-on-surface">
                        Diseño de autor
                      </span>
                      <span className="font-body text-body-sm leading-tight text-on-surface-variant">
                        Cada detalle a tu medida
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* Servicios — editorial sin cajas cerradas */}
          <section
            id="servicios"
            className="border-y border-outline-variant/70 bg-surface-container-low/70 py-section-sm lg:py-section-lg"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-page-margin-mobile lg:px-page-margin-desktop">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={viewportRepeat}
                variants={fadeUp}
                className="flex flex-col justify-between gap-gutter-sm lg:flex-row lg:items-end lg:gap-gutter-lg"
              >
                <div className="flex max-w-2xl flex-col gap-gutter-xs lg:gap-gutter-sm">
                  <span className="font-label text-label-sm tracking-[0.2em] text-primary uppercase">
                    Nuestros servicios
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
                    Escenografías{' '}
                    <em className="font-normal italic text-primary">
                      pensadas
                    </em>{' '}
                    para cada ocasión especial
                  </h2>
                </div>
                <p className="hidden max-w-sm font-body text-body-md text-on-surface-variant text-pretty lg:block">
                  Cada montaje combina diseño floral, mobiliario curado e
                  iluminación cálida para crear atmósferas memorables.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={viewportRepeat}
                variants={staggerContainer}
                className="grid grid-cols-1 items-stretch gap-x-gutter-lg gap-y-gutter-xl sm:grid-cols-2 lg:grid-cols-4"
              >
                {SERVICES.map((service, index) => (
                  <motion.article
                    key={service.id}
                    variants={fadeUp}
                    onClick={() => setSelectedService(service)}
                    className="group flex h-full cursor-pointer flex-col gap-gutter-md"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-champagne">
                      <SmartImage
                        src={service.image}
                        alt={service.alt}
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-2.5 py-0.5 font-label text-label-sm tabular-nums text-on-surface backdrop-blur-xs">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-gutter-sm px-0.5">
                      <div className="flex flex-col gap-1.5">
                        <h3 className="font-headline text-headline-sm text-on-surface transition-colors duration-200 group-hover:text-primary">
                          {service.title}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                          {service.shortDescription}
                        </p>
                      </div>

                      <footer className="pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedService(service);
                          }}
                          className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 font-label text-label-md text-primary transition-colors duration-150 hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave rounded-sm cursor-pointer"
                        >
                          <span>Descubrir servicio</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                      </footer>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Galería de eventos con filtro deslizante */}
          <section
            id="galeria"
            className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-page-margin-mobile py-section-sm lg:gap-gutter-xl lg:px-page-margin-desktop lg:py-section-lg"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportRepeat}
              variants={fadeUp}
              className="flex flex-col items-start gap-gutter-sm lg:mx-auto lg:max-w-2xl lg:items-center lg:text-center"
            >
              <span className="font-label text-label-sm tracking-[0.2em] text-primary uppercase">
                Galería de eventos
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
                Cada celebración tiene su propia{' '}
                <em className="font-normal italic text-primary">magia</em>
              </h2>
              <p className="hidden font-body text-body-md text-on-surface-variant text-pretty lg:block">
                Una selección editorial de bodas íntimas, mesas dulces, cenas a
                la luz de las velas y jardines decorados.
              </p>

              {/* Filtro con píldora animada (layoutId) */}
              <div
                role="group"
                aria-label="Filtrar galería por categoría"
                className="mt-2 inline-flex flex-wrap items-center gap-1 rounded-full border border-outline-variant bg-surface-container-low p-1"
              >
                {GALLERY_FILTERS.map((filter) => {
                  const isActive = galleryCategory === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setGalleryCategory(filter.id);
                        setLightboxIndex(null);
                      }}
                      className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 font-label text-label-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer ${
                        isActive
                          ? 'text-on-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeGalleryFilter"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 -z-0 rounded-full bg-primary"
                        />
                      )}
                      <span className="relative z-10">{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              key={galleryCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_AURA }}
            >
              {galleryCategory === 'todos' ? (
                <>
                  {/* Desktop asymmetric editorial grid */}
                  <div className="hidden grid-cols-12 gap-gutter-lg lg:grid">
                    <GalleryFigure
                      item={leftTall}
                      onOpen={handleOpenGalleryItem}
                      className="col-span-4 row-span-2"
                      buttonClassName="flex-1"
                    />
                    <GalleryFigure
                      item={centerTop}
                      onOpen={handleOpenGalleryItem}
                      className="col-span-4"
                      buttonClassName="aspect-square"
                    />
                    <GalleryFigure
                      item={rightTall}
                      onOpen={handleOpenGalleryItem}
                      className="col-span-4 row-span-2"
                      buttonClassName="flex-1"
                    />
                    <GalleryFigure
                      item={centerBottom}
                      onOpen={handleOpenGalleryItem}
                      className="col-span-4"
                      buttonClassName="aspect-[4/3]"
                    />
                    <GalleryFigure
                      item={panoramic}
                      onOpen={handleOpenGalleryItem}
                      className="col-span-12"
                      buttonClassName="aspect-[21/9]"
                      zoomClassName="group-hover:scale-[1.02]"
                      captionClassName="flex items-center justify-between"
                    >
                      <span>{panoramic.caption}</span>
                      <span className="font-label text-label-sm text-primary">
                        {panoramic.extraLabel}
                      </span>
                    </GalleryFigure>
                  </div>

                  {/* Mobile 2-col grid */}
                  <div className="grid grid-cols-2 gap-gutter-sm lg:hidden">
                    {GALLERY_ITEMS.map((item) => (
                      <figure
                        key={item.id}
                        className={`${
                          item.mobileSpan === 'full' ? 'col-span-2' : 'col-span-1'
                        } overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest`}
                      >
                        <button
                          type="button"
                          onClick={() => handleOpenGalleryItem(item.id)}
                          className="block w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-dorado-suave cursor-pointer"
                          aria-label={`Ampliar imagen: ${item.caption}`}
                        >
                          <SmartImage
                            src={item.src}
                            alt={item.alt}
                            className={`w-full object-cover ${
                              item.mobileAspect ?? 'aspect-square'
                            }`}
                          />
                        </button>
                      </figure>
                    ))}
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:gap-gutter-lg">
                  {visibleGalleryItems.map((item) => (
                    <GalleryFigure
                      key={item.id}
                      item={item}
                      onOpen={handleOpenGalleryItem}
                      buttonClassName="aspect-[4/3] w-full"
                      captionClassName="flex items-center justify-between gap-2"
                    >
                      <span>{item.caption}</span>
                      <span className="shrink-0 text-primary">
                        {item.categoryLabel}
                      </span>
                    </GalleryFigure>
                  ))}
                </div>
              )}
            </motion.div>
          </section>

          {/* Sobre nosotros */}
          <section
            id="nosotros"
            className="border-y border-outline-variant/70 bg-champagne/80 py-section-sm lg:py-section-lg"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-lg px-page-margin-mobile lg:grid-cols-12 lg:gap-gutter-xl lg:px-page-margin-desktop">
              {/* Imagen */}
              <motion.div
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportRepeat}
                transition={{ duration: 0.75, ease: EASE_AURA }}
                className="order-2 lg:order-1 lg:col-span-5"
              >
                <div className="overflow-hidden rounded-t-full bg-surface-container-lowest p-2.5 lg:p-3.5">
                  <div className="aspect-[4/3] overflow-hidden rounded-t-full lg:aspect-[3/4]">
                    <SmartImage
                      src={ABOUT_MEDIA.src}
                      alt={ABOUT_MEDIA.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Texto + Valores */}
              <motion.div
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportRepeat}
                transition={{ duration: 0.75, ease: EASE_AURA, delay: 0.1 }}
                className="order-1 flex flex-col gap-gutter-md lg:order-2 lg:col-span-7 lg:gap-gutter-lg lg:pl-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
                  <span className="font-label text-label-sm tracking-[0.2em] text-primary uppercase">
                    Sobre nosotros
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile text-on-champagne text-balance lg:text-headline-lg">
                    Diseñamos experiencias,{' '}
                    <em className="font-normal italic text-primary">
                      no solo decoraciones
                    </em>
                  </h2>
                </div>

                <p className="max-w-prose font-body text-body-md text-on-champagne text-pretty lg:text-body-lg">
                  <span className="hidden lg:inline">
                    En Aura Eventos creemos que cada celebración merece una
                    atmósfera irrepetible.{' '}
                  </span>
                  Escuchamos tu historia, cuidamos cada flor, tela y punto de
                  luz, y te acompañamos con atención cercana para que disfrutes
                  sin preocupaciones.
                </p>

                {/* Valores en desktop */}
                <div className="hidden grid-cols-1 gap-gutter-md border-t border-dorado-suave/40 pt-gutter-sm lg:grid">
                  {VALUES.map((val, idx) => (
                    <div
                      key={val.id}
                      className={`flex items-start gap-gutter-md py-gutter-sm ${
                        idx > 0 ? 'border-t border-dorado-suave/30' : ''
                      }`}
                    >
                      <ValueIcon icon={val.icon} />
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-headline text-headline-sm text-on-champagne">
                          {val.title}
                        </h3>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {val.desktopDescription}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Valores en mobile */}
              <div className="order-3 flex flex-col gap-gutter-sm border-t border-dorado-suave/40 pt-gutter-md lg:hidden">
                {VALUES.map((val, idx) => (
                  <div
                    key={val.id}
                    className={`flex items-start gap-gutter-sm ${
                      idx > 0 ? 'border-t border-dorado-suave/30 pt-gutter-sm' : ''
                    }`}
                  >
                    <ValueIcon icon={val.icon} />
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-champagne">
                        {val.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {val.mobileDescription}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Proceso de trabajo — línea de tiempo editorial */}
          <section className="mx-auto flex max-w-7xl flex-col gap-12 px-page-margin-mobile py-16 lg:gap-16 lg:px-16 lg:py-28">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportRepeat}
              variants={fadeUp}
              className="flex flex-col items-start gap-2 lg:mx-auto lg:max-w-2xl lg:items-center lg:gap-3 lg:text-center"
            >
              <span className="font-label text-label-sm tracking-[0.2em] text-primary uppercase">
                Proceso de trabajo
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
                Así damos vida a tu evento
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportRepeat}
              variants={staggerContainer}
              className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12"
            >
              {/* Línea conectora horizontal en escritorio */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-7 hidden border-t border-dorado-suave/40 lg:block"
              />

              {PROCESS_STEPS.map((step) => (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="relative flex flex-row items-start gap-5 lg:flex-col lg:gap-5"
                >
                  <span className="relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-surface pr-3 font-display text-3xl italic tabular-nums text-dorado-suave">
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-2 pt-2 lg:pr-2 lg:pt-1">
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-sm leading-relaxed text-on-surface-variant text-pretty">
                      <span className="lg:hidden">{step.mobileDescription}</span>
                      <span className="hidden lg:inline">
                        {step.desktopDescription}
                      </span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* CTA Final */}
          <section
            id="contacto"
            className="bg-rosa-empolvado py-section-sm text-on-rosa-empolvado lg:py-section-lg"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={viewportRepeat}
              transition={{ duration: 0.65, ease: EASE_AURA }}
              className="mx-auto flex max-w-4xl flex-col items-center gap-gutter-md px-page-margin-mobile text-center lg:gap-gutter-lg lg:px-page-margin-desktop"
            >
              <span className="font-label text-label-sm tracking-[0.2em] text-primary uppercase">
                Hablemos de tu idea
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-rosa-empolvado text-balance lg:text-headline-lg">
                Tu próxima celebración merece algo{' '}
                <em className="font-normal italic text-primary">
                  extraordinario
                </em>
              </h2>
              <p className="max-w-prose font-body text-body-md text-on-rosa-empolvado text-pretty lg:text-body-lg">
                Cuéntanos qué tienes en mente y creemos juntos un momento
                inolvidable
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => openQuoteModal()}
                className="inline-flex w-full shrink-0 whitespace-nowrap items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-gutter-md font-label text-label-lg text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface sm:w-auto lg:px-gutter-xl cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Solicitar cotización</span>
              </motion.button>
            </motion.div>
          </section>
        </main>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportRepeat}
          transition={{ duration: 0.6, ease: EASE_AURA }}
          className="border-t border-outline-variant bg-surface py-gutter-xl lg:py-section-sm"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-md px-page-margin-mobile lg:gap-gutter-lg lg:px-page-margin-desktop">
            <div className="grid grid-cols-1 items-start gap-gutter-md lg:grid-cols-12 lg:gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs lg:col-span-4 lg:gap-gutter-sm">
                <span className="font-headline text-headline-sm text-on-surface">
                  Aura Eventos
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Creamos momentos que merecen ser recordados.
                </p>
              </div>

              <nav
                aria-label="Navegación de pie de página"
                className="flex flex-wrap gap-gutter-md lg:col-span-4 lg:gap-gutter-lg"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    className="font-body text-body-sm text-on-surface-variant transition-colors duration-150 hover:text-primary"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-gutter-lg lg:col-span-4 lg:justify-end">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-on-surface transition-colors duration-150 hover:text-primary"
                >
                  Instagram
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-on-surface transition-colors duration-150 hover:text-primary"
                >
                  Facebook
                </a>
                <a
                  href={FOOTER_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary transition-colors duration-150 hover:text-on-surface"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-outline-variant pt-gutter-sm sm:flex-row sm:items-center lg:pt-gutter-md">
              <p className="font-body text-body-sm text-on-surface-variant">
                © 2026 Aura Eventos. Todos los derechos reservados.
              </p>
              <p className="hidden font-body text-body-sm text-on-surface-variant lg:block">
                Agencia boutique de decoración y ambientación social
              </p>
            </div>
          </div>
        </motion.footer>

        {/* Interactive Modals */}
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onRequestQuote={(title) => openQuoteModal(title)}
        />

        <GalleryLightbox
          items={visibleGalleryItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
          onRequestQuoteForStyle={(caption) => openQuoteModal(undefined, caption)}
        />

        <QuoteModal
          isOpen={quoteModalOpen}
          presetService={quotePresetService}
          presetNotes={quotePresetNotes}
          onClose={() => setQuoteModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}