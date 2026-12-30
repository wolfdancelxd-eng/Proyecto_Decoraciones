import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/auraData';
import { useModal } from '../hooks/useModal';

interface QuoteSubmission {
  id: string;
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'aura_eventos_quote_history_v1';

interface QuoteModalProps {
  isOpen: boolean;
  presetService?: string;
  presetNotes?: string;
  onClose: () => void;
}

export function QuoteModal({
  isOpen,
  presetService,
  presetNotes,
  onClose,
}: QuoteModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState<string>(SERVICES[0].title);
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('40');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<QuoteSubmission | null>(
    null,
  );
  const [recentCount, setRecentCount] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    setError(null);
    setSubmittedQuote(null);
    if (presetService) {
      setEventType(presetService);
    }
    if (presetNotes) {
      setNotes(`Me inspiró la referencia: ${presetNotes}`);
    } else if (!presetService) {
      setNotes('');
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as QuoteSubmission[];
        setRecentCount(Array.isArray(parsed) ? parsed.length : 0);
      }
    } catch {
      setRecentCount(0);
    }
  }, [isOpen, presetService, presetNotes]);

  const dialogRef = useModal<HTMLDivElement>(isOpen, onClose);

  if (!isOpen) return null;

  // Fecha local en formato YYYY-MM-DD, el mismo que usa <input type="date">.
  const today = new Date().toLocaleDateString('en-CA');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Por favor ingresa tu nombre para preparar la cotización.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setError('Por favor ingresa un teléfono o WhatsApp válido.');
      return;
    }

    if (!eventDate) {
      setError('Selecciona una fecha tentativa para tu celebración.');
      return;
    }

    if (eventDate < today) {
      setError('La fecha tentativa no puede estar en el pasado.');
      return;
    }

    const newSubmission: QuoteSubmission = {
      id: `AE-${Date.now().toString().slice(-5)}`,
      name: trimmedName,
      phone: trimmedPhone,
      eventType,
      eventDate,
      guests,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('es-PE', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    };

    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing = existingRaw
        ? (JSON.parse(existingRaw) as QuoteSubmission[])
        : [];
      const updated = [newSubmission, ...existing].slice(0, 5);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setRecentCount(updated.length);
    } catch {
      // Ignore storage quota errors gracefully
    }

    setError(null);
    setSubmittedQuote(newSubmission);
  };

  const whatsappMessage = submittedQuote
    ? `Hola Aura Eventos, envié la solicitud ${submittedQuote.id}. Soy ${submittedQuote.name}, busco ambientación para ${submittedQuote.eventType} el ${submittedQuote.eventDate} (${submittedQuote.guests} invitados).${submittedQuote.notes ? ` Detalles: ${submittedQuote.notes}` : ''}`
    : `Hola Aura Eventos, quisiera solicitar una cotización para ${eventType}.`;

  const resetAndClose = () => {
    setSubmittedQuote(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="animate-aura-backdrop fixed inset-0 z-[80] flex items-center justify-center bg-on-surface/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={resetAndClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="animate-aura-modal relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-outline-variant bg-surface p-gutter-lg shadow-2xl md:p-gutter-xl focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Cerrar formulario de cotización"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {submittedQuote ? (
          <div className="flex flex-col items-center gap-gutter-md py-4 text-center">
            <CheckCircle2
              className="h-12 w-12 text-primary"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                Solicitud guardada · Ref. {submittedQuote.id}
              </p>
              <h2
                id="quote-modal-title"
                className="font-headline text-headline-md text-on-surface"
              >
                ¡Gracias, {submittedQuote.name}!
              </h2>
              <p className="mx-auto max-w-md font-body text-body-md text-on-surface-variant text-pretty">
                Registramos tu solicitud para{' '}
                <strong className="font-bold text-on-surface">
                  {submittedQuote.eventType}
                </strong>{' '}
                el {submittedQuote.eventDate}. Puedes enviarla directamente por
                WhatsApp para recibir tu propuesta más rápido.
              </p>
            </div>

            <div className="w-full rounded-md border border-outline-variant bg-surface-container-low p-gutter-md text-left font-body text-body-sm text-on-surface">
              <div className="flex justify-between gap-4 border-b border-outline-variant pb-2">
                <span className="text-on-surface-variant">Invitados aprox.</span>
                <span className="font-bold tabular-nums">
                  {submittedQuote.guests} personas
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-2">
                <span className="text-on-surface-variant">WhatsApp de contacto</span>
                <span className="font-bold tabular-nums">
                  {submittedQuote.phone}
                </span>
              </div>
            </div>

            <div className="flex w-full flex-col gap-gutter-sm pt-2 sm:flex-row">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-rosa-empolvado px-gutter-lg py-3 font-label text-label-lg text-on-rosa-empolvado transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enviar por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-lg py-3 font-label text-label-lg text-on-surface transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
              >
                Volver al inicio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            <div className="flex flex-col gap-gutter-xs pr-8">
              <p className="font-body text-body-sm text-primary">
                Atención personalizada
                {recentCount > 0 ? ` · ${recentCount} solicitud(es) guardada(s)` : ''}
              </p>
              <h2
                id="quote-modal-title"
                className="font-headline text-headline-md text-on-surface"
              >
                Solicitar cotización
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Cuéntanos los detalles esenciales y preparamos una propuesta visual con presupuesto claro.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-sm border border-primary/40 bg-primary-soft px-gutter-md py-2.5 font-body text-body-sm text-on-primary-soft"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Nombre completo
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Camila Mendoza"
                  className="rounded-sm border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-dorado-suave/40"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Teléfono o WhatsApp
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+51 999 000 111"
                  className="rounded-sm border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-dorado-suave/40"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Tipo de celebración
              </span>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="rounded-sm border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-dorado-suave/40"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Evento corporativo boutique">
                  Evento corporativo boutique
                </option>
              </select>
            </label>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Fecha tentativa
                </span>
                <input
                  type="date"
                  required
                  min={today}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="rounded-sm border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-dorado-suave/40"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Invitados aproximados
                </span>
                <input
                  type="number"
                  min={5}
                  max={500}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="rounded-sm border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md tabular-nums text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-dorado-suave/40"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Paleta o inspiración inicial (opcional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Cuéntanos sobre los colores, lugar o detalles que sueñas para tu evento..."
                className="rounded-sm border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-dorado-suave/40"
              />
            </label>

            <div className="flex flex-col gap-gutter-sm pt-2 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave cursor-pointer"
              >
                Enviar solicitud
              </button>
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-lg py-3 font-label text-label-lg text-on-surface transition-colors duration-150 hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dorado-suave"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Directo por WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
