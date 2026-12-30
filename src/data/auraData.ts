export const WHATSAPP_NUMBER = '51999000111';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'galeria', label: 'Galería', href: '#galeria' },
  { id: 'nosotros', label: 'Nosotros', href: '#nosotros' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
] as const;

export const HERO_MEDIA = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrAkvIGxJ-PS-kTPC4HdeedTnv5CsE7wsNazV6L4bWdcNG6b7LAFR7XCCjeYsIROtH6yOeLJaX7puAKfplTctQQ_o9CEOjNrZkAEBf5vKQpD1MwTtWJ1GYUBskNGJtd4FWBBvcaEHDYI10yCab8zH8s5fRKgHGetAtxRCyX3xOjk1MGv5FqZOCcJ-MskKr7AofNYQSekwn2fuHSGM94FntaqpPmWUlNHAumRK_Q1TgDH-W5aLlruFtY1Gw',
  alt: 'Decoración de cumpleaños premium con arco de globos en rosa empolvado y champagne, flores frescas y detalles dorados',
  caption: 'Ambientación boutique · Flores frescas & globos orgánicos',
};

export const ABOUT_MEDIA = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrCCJNr4h4I0ZkNXY01VmxAXifIfIeZFvfFXAv_cg64lOEg4z1LtemlkG4NjtD_hKt3Z9BpN68tMN45-UyUxMWTuKVVaNWDA1H0Ua5qI-l1hhoNRHlLBqIHXu3ozuvnO_rXMAUGc_6mjEgoaxyiynO6nQVRVK6MhgsOc8hy4zS-aiPfBlVJsAVfWTwJESXkkv_fxaDul-qcj_qun6vRE-8Vg0sYgI7Wxb8EhYul1eTyJTfeCxNPpXewC',
  alt: 'Diseñadora floral de Aura Eventos preparando un arreglo en tonos marfil y rosa empolvado',
};

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  alt: string;
  idealFor: string;
  leadTime: string;
  includes: string[];
  palette: ColorSwatch[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'cumpleanos',
    title: 'Cumpleaños y fiestas temáticas',
    shortDescription:
      'Mesas principales, arcos orgánicos y conceptos creativos hechos a tu medida.',
    fullDescription:
      'Creamos escenografías personalizadas para cumpleaños infantiles y de adultos que combinan arcos orgánicos de globos mate, arreglos florales frescos, paneles arquitectónicos y mesas dulces curadas en armonía cromática.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBVaNvyXuRHQVLFUakpCg6iFkiqLpKWgsCFVsDnWqDnURe1sJZu6qpH7i8IdfzHLVpGHlnm6WWVQeexI5KFLcPsraKPxDXmx6MdqQKGd2eJvL_zPml79qEYCWF3vmPB1ovitM7gqYQmhhKOJdcoArmL08t72Uc1xmOceROHziHVxb-_dv8p56FmeC8TPJX0TAvz69SOyBc__2jK-9qhUhEAAV_LJ2huDPRTqklas1a_y0Yg8UmjOwZkOf5wVyo',
    alt: 'Decoración de cumpleaños y fiestas temáticas con globos y flores',
    idealFor: 'Salones, terrazas y jardines',
    leadTime: 'Reserva ideal: 3 a 4 semanas antes',
    includes: [
      'Diseño de concepto visual y paleta personalizada',
      'Arco orgánico en globos biodegradables y follaje fresco',
      'Mesa principal con pedestales y soportes de torta curados',
      'Señalética personalizada y montaje/desmontaje puntual',
    ],
    palette: [
      { name: 'Rosa empolvado', hex: '#D9A5AE' },
      { name: 'Champagne', hex: '#E8D7C3' },
      { name: 'Dorado suave', hex: '#B99A62' },
    ],
  },
  {
    id: 'matrimonios',
    title: 'Matrimonios y aniversarios',
    shortDescription:
      'Atmósferas románticas con flores frescas, velas altas y mesas de ensueño.',
    fullDescription:
      'Diseñamos bodas civiles, ceremonias íntimas y cenas de aniversario llenas de calidez. Combinamos diseño floral de autor, lencería en lino, papelería artesanal y una iluminación de velas pensada para emocionar.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMAZPH5F2uvqmnCz6Urxx5Nl0qTR3waWlTk_2OeVlxYj80VoW1bx2qiQU-1D7f1ppUZCGSlGrOHcS60efbb8h97GEkzQGVzr0AdP1DIz7VjsLy1jRG9zjUOblPX2tx9GomDK4xgTwvhbnFgRmAqmhjNEWLAczTSoyI1tZvfV9oJ4cl0ElSaE3MoSfotImJ-KLNhsuq39gfWDc_yQDKiVuTn-270Cyz6Lufo-Fl_rwn79MJdOLZaQv-QNmmkatT',
    alt: 'Ambientación romántica para matrimonios y aniversarios',
    idealFor: 'Bodas íntimas, jardines y cenas privadas',
    leadTime: 'Reserva ideal: 2 a 4 meses antes',
    includes: [
      'Arco o altar floral de autor para ceremonia',
      'Centros de mesa con rosas de jardín y velas altas',
      'Estilismo de mesa: menús artesanales, lino y acentos dorados',
      'Coordinación integral de ambientación el día del evento',
    ],
    palette: [
      { name: 'Marfil', hex: '#FAF7F2' },
      { name: 'Champagne', hex: '#E8D7C3' },
      { name: 'Ciruela suave', hex: '#633C44' },
    ],
  },
  {
    id: 'babyshower',
    title: 'Baby showers y revelaciones de género',
    shortDescription:
      'Tonos pastel, texturas suaves y rincones fotográficos llenos de ternura.',
    fullDescription:
      'Celebramos la llegada de una nueva vida con ambientaciones luminosas y delicadas. Trabajamos con tonos neutros y empolvados, telas suaves, detalles botánicos y fondos pensados para guardar recuerdos en familia.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBsbMaFcmsN9g8yw9rq39QCCjohiETmRuQFPWI9GAD8i7FYGGwm1eBk3Oa_Q3AIzFhwmkcAdoILqnFGdozBnb_ZPWkxkghcP8bpGhkMuWZWFFRVuIzitcyR3byiTnBtrGPsg8bJ9iuVjPxXIHhMlb1TLK1G9TSUBu3XehG-kIMmdjWPtbrOG35ko0Sn-CUqtW48BAayjg3GppElxQPzBlHA5zJPrXTKmlP9b_1uV6CYfch4pigZ27KRWYTArw',
    alt: 'Decoración delicada para baby showers y revelaciones de género',
    idealFor: 'Brunches, casas y terrazas luminosas',
    leadTime: 'Reserva ideal: 3 a 5 semanas antes',
    includes: [
      'Fondo fotográfico con paneles curvos y letrero personalizado',
      'Arreglos de flores frescas en paleta neutra o pastel',
      'Montaje de mesa dulce y estación de bienvenida',
      'Propuesta discreta para revelación de género',
    ],
    palette: [
      { name: 'Marfil', hex: '#FAF7F2' },
      { name: 'Rosa empolvado', hex: '#D9A5AE' },
      { name: 'Arena cálida', hex: '#F1E0CC' },
    ],
  },
  {
    id: 'quinceaneros',
    title: 'Quinceañeros y celebraciones especiales',
    shortDescription:
      'Montajes protagonistas con cortinajes elegantes, luz cálida y acentos dorados.',
    fullDescription:
      'Transformamos salones y espacios al aire libre en escenarios memorables para quinceañeros, graduaciones y celebraciones familiares. Cuidamos cada proporción, desde la entrada de invitados hasta el área principal de fotos.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC_4fZ5NWtL8RGKok8Cs5SGPdws8VXmwQxFNUc3nApspg8eKpYc6F8372CWErVHixAUps7zUa-S66WDebtgwJpAXHZMIQ1ChZZmKK3dwwFaWtrVFk4lG6XLumWEZCbiuhwHR8ujOdH8j8PSPm30x4fqoy4dCbghquiX-tT2LjGUCrrbtoxzuzH24Epv3rSVcWwvS0ZE52mQqq1W1B1btVVRijlUvHjf8Z0EXIaUgJj5kZvp9xwdNE1uoRftX0q1ag',
    alt: 'Decoración sofisticada para quinceañeros y celebraciones especiales',
    idealFor: 'Salones de eventos, haciendas y lounges',
    leadTime: 'Reserva ideal: 1 a 3 meses antes',
    includes: [
      'Escenografía principal con cortinajes y cascadas florales',
      'Iluminación cálida ambiental y acentos en dorado suave',
      'Zona lounge y rincón fotográfico para invitados',
      'Dirección estética y supervisión durante el montaje',
    ],
    palette: [
      { name: 'Ciruela suave', hex: '#633C44' },
      { name: 'Dorado suave', hex: '#B99A62' },
      { name: 'Champagne', hex: '#E8D7C3' },
    ],
  },
];

export type GalleryCategory =
  | 'todos'
  | 'ceremonias'
  | 'detalles'
  | 'ambientacion';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  extraLabel?: string;
  category: Exclude<GalleryCategory, 'todos'>;
  categoryLabel: string;
  layoutSlot: 'left-tall' | 'center-top' | 'right-tall' | 'center-bottom' | 'panoramic';
  showOnMobileStitch?: boolean;
  mobileSpan?: 'full' | 'half';
  mobileAspect?: string;
}

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'ceremonias', label: 'Ceremonias' },
  { id: 'detalles', label: 'Mesas y detalles' },
  { id: 'ambientacion', label: 'Ambientación' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'ceremonia-jardin',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDi5T3aaYow2OOMdbqfTNgaqNDmCNiPqg1VHRncUUeG-snl9-xGZLlfsgHnR_X4wAEdKEvoTKtPrHSJimeypgFDCtaMOWmxddppjC-Mfpa4VF5daD7g4GIs09WBIJHJ6TwBsAFSuU5agtu1DRy3JExaj6lLk56_IWZfrV9lqiaEJNYKD_Qxt1F3RVwP_wQyTv8PnZWoZKVzti3Wkffixy_gVCa-vvstQ5Jtt-PQ7AWGLRo',
    alt: 'Arco floral en jardín para ceremonia íntima',
    caption: 'Ceremonia en jardín · Rosas marfil y rosa empolvado',
    category: 'ceremonias',
    categoryLabel: 'Ceremonias',
    layoutSlot: 'left-tall',
    showOnMobileStitch: true,
    mobileSpan: 'full',
    mobileAspect: 'aspect-[4/3]',
  },
  {
    id: 'papeleria-artesanal',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCCLvUNldbKucGuCl0wBVLvntZhKx72Jeaw0ZPezXLiMFvxJ_QKFkWkloT9nR_3CuU-A9f7qARxlQs9npwuQAPc2334nm0bDC8iw8LMxHP3JDKEZMVwMRqo8MuZ2eKHwB2oLMv3pI1zcS9-c4TIFljCn16WEZBUiZ7TPM8mcnMbhAMNv2C7GczI2VPflIqfQs06QXtdlGWlqJQkkqJwjBmh8w90UzySPB9FNW6f4BpzaHK4',
    alt: 'Detalle de mesa con menú artesanal y cubertería dorada',
    caption: 'Papelería artesanal & detalles en dorado suave',
    category: 'detalles',
    categoryLabel: 'Mesas y detalles',
    layoutSlot: 'center-top',
    showOnMobileStitch: true,
    mobileSpan: 'half',
    mobileAspect: 'aspect-square',
  },
  {
    id: 'mesa-principal',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAX7-JRSV5qKRA36nyXEK3YnxFM7U1ykzd4wMj2brgK8j_Wc1iVmOym9C2Rv0_aAc8uYeI5My22k23oN_5sBa4TDTfVSuHT8XWPtAlCh4qSX2OX2yhxnni5IdLgQmBeStcHjiEYKQ8EjYwjgP-u5adP4WgEFTY63AysDwGFO2h1WWl5iNiMRFYfuJtPMMJqpDF5s0hYhz5W8w7ZuL5MHu2nDrQsnVuimIFAby-JGihjn-2S',
    alt: 'Mesa de torta minimalista con cascada de flores',
    caption: 'Mesa principal · Pedestales orgánicos y cascada floral',
    category: 'detalles',
    categoryLabel: 'Mesas y detalles',
    layoutSlot: 'right-tall',
    showOnMobileStitch: true,
    mobileSpan: 'half',
    mobileAspect: 'aspect-square',
  },
  {
    id: 'cena-aniversario',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAPFvhuh47AH5DeVcsMRewJXH3MjSQ98DEdtMn9wqYMX4zsJfLRYzOkyE_tnG-WXIkveSG0nSrnwn9PV-yYRXH6vhsG9rWsd73lF9e0vEcPxJF6Ht-EJlRWAx3oLkiwEg-WpVFGWBTLrMsPla6yyxUbGnf8Rtq_7Cf2NLfg8Ie_5Ibi1uIaq3hQvdFrQw1o9gGKW-nhIC5acOzPWMDm0pTJXK41oB27nUZuMhAcQGM80WU',
    alt: 'Cena de aniversario iluminada con velas y cristalería',
    caption: 'Cena de aniversario · Velas y cristalería fina',
    category: 'ceremonias',
    categoryLabel: 'Ceremonias',
    layoutSlot: 'center-bottom',
    showOnMobileStitch: false,
    mobileSpan: 'full',
    mobileAspect: 'aspect-[4/3]',
  },
  {
    id: 'lounge-exterior',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAt6oOkiMh9AQ9tpHXKgrWJMSGk19ndLuNaUWS4Ag5kn675WSInYopcTtHPqEP8az35XcDW3I7ytDi7TVtaYYeXSz_mzZucaLMDq46c2kr2xhrbPOB2hR3ljtt55LRpNP1_DeC3dsy1wh4GI5UcKrOU-IrzIlK2qprw-GvSZPtksk15bnCXkLle9aCZFM_vx87ooqidtTsutHlSJmxDgO7LrK0kCwHWU5lHB9Au1OCiMpA',
    alt: 'Zona lounge exterior al atardecer con luces cálidas y sillones champagne',
    caption: 'Lounge al aire libre · Terciopelo champagne e iluminación cálida',
    extraLabel: 'Aura Eventos · Colección 2026',
    category: 'ambientacion',
    categoryLabel: 'Ambientación',
    layoutSlot: 'panoramic',
    showOnMobileStitch: true,
    mobileSpan: 'full',
    mobileAspect: 'aspect-[16/9]',
  },
];

export const VALUES = [
  {
    id: 'creatividad',
    title: 'Creatividad',
    desktopDescription:
      'Propuestas visuales frescas y originales que se alejan de lo genérico.',
    mobileDescription: 'Propuestas visuales frescas y originales.',
    icon: 'palette' as const,
  },
  {
    id: 'personalizacion',
    title: 'Personalización',
    desktopDescription:
      'Cada paleta, mobiliario y detalle se adapta al carácter de tu celebración.',
    mobileDescription: 'Cada paleta y detalle adaptado a tu evento.',
    icon: 'heart' as const,
  },
  {
    id: 'elegancia',
    title: 'Elegancia',
    desktopDescription:
      'Acabados impecables, materiales nobles y equilibrio en cada rincón.',
    mobileDescription: 'Acabados impecables y equilibrio en cada rincón.',
    icon: 'gem' as const,
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Cuéntanos tu idea',
    desktopDescription:
      'Escríbenos por WhatsApp con la fecha, el tipo de celebración y tu inspiración inicial.',
    mobileDescription: 'Escríbenos por WhatsApp con tu fecha e inspiración.',
  },
  {
    number: '02',
    title: 'Diseñamos tu propuesta',
    desktopDescription:
      'Creamos un concepto visual con paleta de colores, flores, mobiliario y presupuesto claro.',
    mobileDescription: 'Preparamos un concepto visual con paleta y presupuesto.',
  },
  {
    number: '03',
    title: 'Preparamos cada detalle',
    desktopDescription:
      'Nuestro equipo produce, traslada y monta la ambientación con puntualidad y cuidado absoluto.',
    mobileDescription: 'Montamos cada elemento con puntualidad y cuidado.',
  },
  {
    number: '04',
    title: 'Disfruta tu celebración',
    desktopDescription:
      'Vive tu momento rodeado de belleza y tranquilidad; nosotros nos encargamos del resto.',
    mobileDescription: 'Vive tu momento rodeado de belleza y tranquilidad.',
  },
];

export const TESTIMONIALS = [
  {
    id: 'camila',
    author: 'Camila Mendoza',
    context: 'Cumpleaños temático · Demo',
    desktopQuote:
      '"Cada rincón del cumpleaños de mi hija superó lo que imaginamos. La combinación en rosa empolvado y dorado fue pura delicadeza."',
    mobileQuote:
      '"Cada rincón del cumpleaños superó lo que imaginamos. La combinación en rosa empolvado y dorado fue pura delicadeza."',
  },
  {
    id: 'lucia-andres',
    author: 'Lucía y Andrés Paredes',
    context: 'Matrimonio civil · Demo',
    desktopQuote:
      '"Transformaron nuestro jardín en un escenario de boda íntima inolvidable. El trato por WhatsApp fue rapidísimo y muy cálido."',
    mobileQuote:
      '"Transformaron nuestro jardín en una boda íntima inolvidable. El trato por WhatsApp fue rapidísimo y muy cálido."',
  },
  {
    id: 'valeria',
    author: 'Valeria Castro',
    context: 'Baby shower · Demo',
    desktopQuote:
      '"El baby shower quedó soñado. Cuidaron cada detalle floral y nuestros invitados no dejaron de tomarse fotos todo el día."',
    mobileQuote:
      '"El baby shower quedó soñado. Cuidaron cada detalle floral y nuestros invitados no dejaron de tomarse fotos."',
  },
];
