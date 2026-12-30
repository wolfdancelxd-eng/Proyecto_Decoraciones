import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/auraData';

interface NavbarProps {
  onOpenQuote: (presetService?: string) => void;
}

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollPos = window.scrollY + 140;
      let current = 'inicio';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleMobileNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);

    const target = document.getElementById(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 260);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-outline-variant/80 bg-surface/90 shadow-xs backdrop-blur-md'
          : 'border-b border-outline-variant/40 bg-surface/75 backdrop-blur-sm'
      }`}
    >
      {/* Desktop & Mobile single row bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-page-margin-mobile py-gutter-sm max-[359px]:px-2 lg:gap-8 lg:px-page-margin-desktop lg:py-gutter-md">
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 whitespace-nowrap font-headline text-headline-sm tracking-tight text-on-surface max-[359px]:text-title-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave rounded-sm"
        >
          Aura <em className="font-normal italic text-primary">Eventos</em>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-gutter-xl md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative shrink-0 whitespace-nowrap py-1 font-body text-body-md transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave rounded-sm ${
                  isActive ? 'text-on-surface' : 'text-on-surface-variant'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] rounded-full bg-dorado-suave"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-gutter-sm">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            className="inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-primary px-gutter-md py-gutter-sm font-label text-label-sm text-on-primary max-[359px]:px-2.5 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave focus-visible:ring-offset-2 focus-visible:ring-offset-surface lg:px-gutter-lg lg:text-label-lg cursor-pointer"
          >
            Solicitar cotización
          </motion.button>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer con animación */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Navegación móvil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            className="overflow-hidden border-t border-outline-variant bg-surface-container-low/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-gutter-sm px-page-margin-mobile py-gutter-md">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleMobileNavClick(e, link.id)}
                    className={`py-gutter-xs font-body text-body-md transition-colors duration-150 ${
                      isActive ? 'font-bold text-primary' : 'text-on-surface'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}