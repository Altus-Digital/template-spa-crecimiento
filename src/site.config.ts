/**
 * Configuración del sitio — Spa & Wellness NEGOCIO.
 * Multi-page (Home, Rituales, Nosotros, Contacto, Journal + post).
 */

export type RitualItem = {
  name: string;
  description: string;
  price: string;
  duration: string;
  tags?: ("signature" | "nuevo" | "popular" | "prenatal" | "pareja" | "mensual")[];
  imageUrl?: string;
};

export type RitualCategory = {
  slug: string;
  title: string;
  icon: string;
  description?: string;
  items: RitualItem[];
};

export type WhyUsItem = { title: string; description: string; icon: string };
export type BookingStep = { title: string; description: string };
export type Testimonial = { name: string; text: string; rating: number; source?: string };
export type BusinessHours = { label: string; hours: string };
export type FAQ = { question: string; answer: string };
export type Stat = { label: string; value: number; suffix?: string; prefix?: string };
export type Therapist = {
  slug: string;
  name: string;
  title: string;
  years: number;
  specialties: string[];
  certifications: string;
  photoUrl: string;
  instagram?: string;
  bio?: string;
};
export type Press = { name: string; logoUrl: string };
export type Partner = { name: string; logoUrl: string };
export type TimelineEvent = { year: string; title: string; description: string };
export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  coverUrl: string;
  content: string;
  tags?: string[];
};
export type GoogleReviewsBadge = { rating: number; reviewCount: number; profileUrl: string };
export type GiftCard = {
  name: string;
  tagline: string;
  description: string;
  price: string;
  imageUrl: string;
};

export type SiteConfig = {
  business: {
    name: string;
    tagline: string;
    shortDescription: string;
    logoUrl?: string;
    yearsExperience?: number;
    serviceType: string;
    priceRange: string;
  };
  legal: { companyLegalName: string; rfc?: string; privacyContactEmail: string };
  theme: {
    brand: string; brandDark: string; brandLight: string;
    accent: string; accentSoft: string; surface: string; surfaceAlt: string;
  };
  contact: {
    whatsapp: string; whatsappDisplay: string; phone: string; email: string;
    address: string; googleMapsEmbed: string; googleMapsLink: string;
  };
  philosophy?: { eyebrow: string; title: string; body: string; imageUrl: string; ctaLabel: string };
  hours: BusinessHours[];
  rituals: RitualCategory[];
  whyUs: WhyUsItem[];
  bookingSteps: BookingStep[];
  therapists: Therapist[];
  gallery: string[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  stats: Stat[];
  press: Press[];
  partners: Partner[];
  timeline: TimelineEvent[];
  journal: JournalPost[];
  googleReviews: GoogleReviewsBadge;
  giftCards: GiftCard[];
  booking: {
    enabled: boolean;
    advanceDaysSignature: number;
    advanceDaysIndividual: number;
    policyText: string;
  };
  integrations: {
    booking: { provider: "mindbody" | "agendapro" | "whatsapp"; url: string };
    payments: { stripePublishableKey: string; shopifyStoreUrl: string };
    analytics: { googleAnalyticsId: string; metaPixelId: string };
    social: { instagram: string; instagramEmbedId: string; facebook: string };
  };
  siteUrl: string;
  social: { facebook?: string; instagram?: string; tiktok?: string };
};

export const siteConfig: SiteConfig = {
  business: {
    name: "Sálaa Wellness",
    tagline: "Un santuario para regresar a ti",
    shortDescription:
      "Rituales para el cuerpo y el alma. Un santuario boutique en el corazón de Juárez, CDMX. 11 años diseñando pausas.",
    yearsExperience: 11,
    serviceType: "Spa & Wellness Boutique",
    priceRange: "$$$",
  },
  legal: {
    companyLegalName: "Sálaa Wellness S.A. de C.V.",
    rfc: "SWE000000XX0",
    privacyContactEmail: "privacidad@salaawellness.mx",
  },
  theme: {
    brand: "#474747", brandDark: "#2b2b2b", brandLight: "#6b6b6b",
    accent: "#b5a79a", accentSoft: "#c8e3dd",
    surface: "#f0ebe3", surfaceAlt: "#fdfdfb",
  },
  contact: {
    whatsapp: "525598765432",
    whatsappDisplay: "+52 55 9876 5432",
    phone: "55 9876 5432",
    email: "hola@salaawellness.mx",
    address: "Av. Reforma 252, interior hotel boutique, Juárez, CDMX",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762!2d-99.167!3d19.431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzUxLjYiTiA5OcKwMTAnMDEuMiJX!5e0!3m2!1ses!2smx!4v1700000000000",
    googleMapsLink: "https://maps.google.com/?q=Reforma+252+Juarez+CDMX",
  },
  philosophy: {
    eyebrow: "Un",
    title: "Santuario para Regresar a Ti",
    body: "Pausa. Aquí el tiempo cambia de ritmo. Cada ritual está diseñado para que el cuerpo recuerde cómo es el silencio. Para que la mente afloje. Para que regreses, por una hora o por tres, a ese lugar tuyo donde no hay prisa. No vendemos tratamientos. Diseñamos pausas.",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80",
    ctaLabel: "Reserva tu Ritual",
  },
  hours: [
    { label: "Lun - Vie", hours: "9:00 AM – 9:00 PM" },
    { label: "Sábado", hours: "8:00 AM – 9:00 PM" },
    { label: "Domingo", hours: "9:00 AM – 6:00 PM" },
  ],
  rituals: [
    {
      slug: "signature",
      title: "Rituales Signature",
      icon: "lotus",
      description: "Experiencias curadas. Cada una, un viaje ceremonial completo.",
      items: [
        { name: "Journey of Sensations", description: "Vapor aromático, masaje profundo, facial hidratante y té ceremonial.", price: "$4,200", duration: "120 min", tags: ["signature", "popular"] },
        { name: "Ancient Ritual", description: "Baño de piedras calientes, exfoliación y aceite esencial.", price: "$2,800", duration: "90 min", tags: ["signature"] },
        { name: "Couples Retreat", description: "Cabina doble, ritual a 4 manos, cena ligera y champagne.", price: "$8,500", duration: "150 min", tags: ["signature", "pareja"] },
        { name: "Executive Reset", description: "Masaje deep tissue, facial express y aromaterapia.", price: "$1,900", duration: "60 min", tags: ["signature"] },
        { name: "Prenatal Bloom", description: "Ritual para embarazadas (2do y 3er trimestre).", price: "$2,400", duration: "75 min", tags: ["signature", "prenatal"] },
        { name: "Full Moon Ritual", description: "Ritual energético y baño ceremonial mensual.", price: "$3,200", duration: "100 min", tags: ["signature", "mensual"] },
      ],
    },
    {
      slug: "masajes",
      title: "Masajes",
      icon: "hands",
      description: "Técnicas tradicionales ajustadas a tu cuerpo específico.",
      items: [
        { name: "Relajación", description: "Presión suave y aromaterapia.", price: "$1,200", duration: "60 min" },
        { name: "Deep tissue", description: "Trabajo profundo en capas musculares.", price: "$1,400", duration: "60 min" },
        { name: "Descontracturante", description: "Enfocado en nudos y zonas de tensión.", price: "$1,500", duration: "75 min" },
        { name: "Drenaje linfático", description: "Técnica suave para circulación.", price: "$1,600", duration: "75 min" },
        { name: "Ayurveda", description: "Abhyanga con aceite tibio medicado.", price: "$1,800", duration: "90 min" },
      ],
    },
    {
      slug: "faciales",
      title: "Faciales",
      icon: "leaf",
      description: "Con producto Omorovicza y Tata Harper.",
      items: [
        { name: "Hidratante", description: "Limpieza, ácido hialurónico, hidratación profunda.", price: "$1,400", duration: "60 min" },
        { name: "Antioxidante", description: "Vitamina C y extracto de té verde.", price: "$1,800", duration: "75 min" },
        { name: "Anti-edad", description: "Péptidos, retinol suave y masaje facial escultor.", price: "$2,800", duration: "90 min" },
        { name: "Limpieza profunda", description: "Extracciones manuales, mascarilla detox.", price: "$1,900", duration: "75 min" },
      ],
    },
    {
      slug: "corporales",
      title: "Corporales",
      icon: "flower",
      description: "Exfoliaciones, envolturas, técnicas reafirmantes.",
      items: [
        { name: "Exfoliación corporal", description: "Sales minerales y aceite nutritivo.", price: "$1,600", duration: "60 min" },
        { name: "Envoltura", description: "Barro verde con algas marinas.", price: "$1,900", duration: "75 min" },
        { name: "Celulitis", description: "Técnica reafirmante con cafeína.", price: "$2,200", duration: "90 min" },
        { name: "Sauna + vapor aromático", description: "Acceso termal individual.", price: "$650", duration: "30 min" },
      ],
    },
  ],
  whyUs: [
    { title: "Rituales, no tratamientos", description: "Cada experiencia tiene inicio, desarrollo y cierre ceremonial.", icon: "lotus" },
    { title: "Terapeutas certificadas", description: "Cuatro mujeres formadas en Kerala, London, Bali y México.", icon: "users" },
    { title: "Producto impecable", description: "Omorovicza, Tata Harper, aceites orgánicos. Sin fragancias sintéticas.", icon: "leaf" },
    { title: "El silencio como tratamiento", description: "Tu santuario dentro del santuario.", icon: "heart" },
  ],
  bookingSteps: [
    { title: "Elige tu ritual", description: "Navega rituales signature, masajes, faciales o corporales." },
    { title: "Escoge terapeuta", description: "Cada una con especialidades. O deja que asignemos la indicada." },
    { title: "Selecciona fecha", description: "Signature 7-10 días, individuales 3-4 días de anticipación." },
    { title: "Recibes confirmación", description: "Por WhatsApp en minutos, con cuestionario pre-visita si es tu primera vez." },
  ],
  therapists: [
    {
      slug: "tania-olmedo",
      name: "Tania Olmedo",
      title: "Senior Therapist",
      years: 14,
      specialties: ["deep tissue", "ayurveda", "ritual ceremonial"],
      certifications: "Certificada en Kerala, India.",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
      instagram: "@tania.wellness",
    },
    {
      slug: "alma-rivera",
      name: "Alma Rivera",
      title: "Aromatherapist",
      years: 9,
      specialties: ["aromaterapia", "drenaje linfático", "prenatal"],
      certifications: "Certificación ESPA London.",
      photoUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80",
      instagram: "@alma.aroma",
    },
    {
      slug: "fernanda-castillo",
      name: "Fernanda Castillo",
      title: "Facial Therapist",
      years: 11,
      specialties: ["facial anti-edad", "hydrafacial", "skincare"],
      certifications: "Certificada Tata Harper, Omorovicza.",
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80",
      instagram: "@fer.skin",
    },
    {
      slug: "lucia-mendez",
      name: "Lucía Mendez",
      title: "Energy Healer",
      years: 7,
      specialties: ["reiki", "meditación guiada", "Full Moon ritual"],
      certifications: "Formada en Bali.",
      photoUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&q=80",
      instagram: "@luz.ritual",
    },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200",
    "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1200",
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200",
    "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1200",
    "https://images.unsplash.com/photo-1552693673-1bf958298935?w=1200",
    "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200",
    "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200",
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200",
    "https://images.unsplash.com/photo-1620733723572-11c53f73a416?w=1200",
  ],
  testimonials: [
    { name: "Carla M.", text: "Voy una vez al mes. Es mi forma de recordar que tengo cuerpo. El Journey of Sensations es mi preferido — salgo distinta.", rating: 5, source: "Google" },
    { name: "Renata O.", text: "Encontré un espacio donde por fin mi cabeza se calla. El silencio aquí se siente como abrigo.", rating: 5, source: "Google" },
    { name: "Daniela F.", text: "Llevé a mi esposo al Couples Retreat. No habíamos pausado en serio en años. Fue reconectar sin decir palabra.", rating: 5, source: "Instagram" },
  ],
  stats: [
    { label: "Años diseñando pausas", value: 11, suffix: "+" },
    { label: "Personas atendidas", value: 45000, suffix: "+" },
    { label: "Rituales curados", value: 18, suffix: "" },
    { label: "Terapeutas", value: 4, suffix: "" },
    { label: "Calificación Google", value: 49, prefix: "", suffix: "/50" },
  ],
  press: [
    { name: "Condé Nast Traveler", logoUrl: "https://cdn.worldvectorlogo.com/logos/conde-nast-traveler.svg" },
    { name: "Travel + Leisure", logoUrl: "https://cdn.worldvectorlogo.com/logos/travel-leisure.svg" },
    { name: "Harper's Bazaar", logoUrl: "https://cdn.worldvectorlogo.com/logos/harpers-bazaar.svg" },
    { name: "Vogue México", logoUrl: "https://cdn.worldvectorlogo.com/logos/vogue.svg" },
    { name: "Food & Travel", logoUrl: "https://cdn.worldvectorlogo.com/logos/food-travel.svg" },
    { name: "Time Out", logoUrl: "https://cdn.worldvectorlogo.com/logos/time-out.svg" },
  ],
  partners: [
    { name: "Omorovicza", logoUrl: "https://cdn.worldvectorlogo.com/logos/omorovicza.svg" },
    { name: "Tata Harper", logoUrl: "https://cdn.worldvectorlogo.com/logos/tata-harper.svg" },
    { name: "Herbivore", logoUrl: "https://cdn.worldvectorlogo.com/logos/herbivore.svg" },
    { name: "ESPA London", logoUrl: "https://cdn.worldvectorlogo.com/logos/espa.svg" },
    { name: "Aveda", logoUrl: "https://cdn.worldvectorlogo.com/logos/aveda.svg" },
    { name: "Neal's Yard", logoUrl: "https://cdn.worldvectorlogo.com/logos/neals-yard.svg" },
  ],
  timeline: [
    { year: "2014", title: "Nace el santuario", description: "Sálaa abre en una pequeña casa de Av. Reforma con tres cabinas." },
    { year: "2017", title: "Primeros rituales signature", description: "Diseñamos el Journey of Sensations, que se convierte en referente en CDMX." },
    { year: "2020", title: "Reset durante la pandemia", description: "Pausamos operaciones. Diseñamos protocolos sanitarios pioneros." },
    { year: "2023", title: "Nueva generación de terapeutas", description: "Llegan Fernanda y Lucía. Se amplía la oferta a faciales premium y rituales energéticos." },
    { year: "2025", title: "45,000 personas atendidas", description: "Celebramos 11 años de pausas diseñadas. Reconocimiento de Condé Nast Traveler." },
  ],
  journal: [
    {
      slug: "silencio-como-tratamiento",
      title: "El silencio como tratamiento: por qué apagar el celular cura",
      excerpt: "En un mundo que grita, el silencio es el lujo más radical. Aquí explicamos por qué lo pedimos —y por qué funciona— en el santuario.",
      date: "2026-04-01",
      readingMinutes: 5,
      coverUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&q=80",
      tags: ["filosofía", "bienestar"],
      content: `Entras al santuario, te recibimos con un té, y te pedimos algo que puede sonar excesivo: apaga el celular. No en silencio. No en modo avión. Apágalo.

La petición no es capricho. Es tratamiento. Cuando llevas seis horas pensando en notificaciones, tu sistema nervioso está en alerta continua. La inflamación sube. El cortisol sube. Dormir bien se convierte en imposible. El masaje, por hábil que sea, no alcanza a compensar eso.

El silencio trabaja al revés. Veinte minutos sin estímulos externos bajan cortisol de forma medible. El pulso se regula. La respiración se profundiza sola. El cuerpo recuerda cómo se siente no estar alerta.

En Sálaa, cada ritual se construye alrededor de esa premisa. No hay música de fondo saturada. Los terapeutas no conversan contigo a menos que lo pidas. El tiempo entre tratamientos —el té, el cambio, el agua— es parte del ritual, no un trámite.

Prueba el experimento. La próxima vez que agendes, llega 20 minutos antes. Deja el celular en la locker. Acepta el té sin prisa. Sentarte ahí, en silencio, antes de cabina, puede ser la mitad del efecto.

No vendemos silencio. Diseñamos las condiciones para que lo encuentres tú.`,
    },
    {
      slug: "full-moon-ritual-por-que",
      title: "Full Moon Ritual: el arte de cerrar ciclos con el cuerpo",
      excerpt: "Cada luna llena hacemos un ritual colectivo. No es esoterismo. Es escuchar los ciclos del cuerpo con atención.",
      date: "2026-03-15",
      readingMinutes: 4,
      coverUrl: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1600&q=80",
      tags: ["rituales", "ceremonia"],
      content: `Una vez al mes, durante la luna llena, Sálaa cierra para el público y abre solo para el Full Moon Ritual. Es una ceremonia de dos horas que mezcla baño, aceite esencial, meditación guiada y té ceremonial.

Que quede claro: no creemos en la astrología como prescripción. Creemos en los ciclos como recordatorio. El cuerpo funciona en ciclos. Dormir, digerir, respirar, menstruar, todo en ritmos. La vida moderna los interrumpe. La luna llena es solo una excusa calendarizable para reinsertar ritmo.

En la práctica: Lucía Mendez, nuestra energy healer, guía una meditación corta. Después, cada persona pasa a cabina individual donde recibe un baño con sales minerales y aceite de lavanda. El ritual cierra con té ceremonial y una intención escrita que quemamos al final.

Lo que notan las personas que vienen cada mes: mejor sueño las noches siguientes. Ciclos menstruales más regulares (en mujeres). Menos ansiedad anticipatoria. No es magia. Es dedicarle dos horas al mes a escuchar el cuerpo sin distracciones.

Las fechas van en nuestro calendario. Cupo para 12 personas por ritual. Reserva con 2 semanas de anticipación.`,
    },
  ],
  googleReviews: {
    rating: 4.9,
    reviewCount: 612,
    profileUrl: "https://www.google.com/search?q=salaa+wellness+cdmx",
  },
  giftCards: [
    { name: "Couples Retreat", tagline: "Regala tiempo en pareja", description: "150 min de ritual en cabina doble + champagne.", price: "$8,500", imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800" },
    { name: "Executive Reset", tagline: "Regala una pausa", description: "60 min de masaje + facial express + aromaterapia.", price: "$1,900", imageUrl: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800" },
    { name: "Full Moon Ritual", tagline: "Regala un ciclo", description: "Ceremonia colectiva mensual. 100 min.", price: "$3,200", imageUrl: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800" },
    { name: "Monto libre", tagline: "Tú decides la pausa", description: "Saldo aplicable a cualquier ritual o producto.", price: "Desde $1,000", imageUrl: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=800" },
  ],
  booking: {
    enabled: true,
    advanceDaysSignature: 10,
    advanceDaysIndividual: 4,
    policyText:
      "Cancelaciones con 24hrs de anticipación sin costo. Menos de 24hrs aplica 50% del ritual. No-show cubre 100%. Depósito 50% signature, 30% individuales. Llega 15 min antes.",
  },
  integrations: {
    booking: {
      provider: "mindbody",
      url: "https://clients.mindbodyonline.com/classic/ws?studioid=salaa",
      // PROD: conectar API Mindbody (mindbodyonline.com/developers) o AgendaPro
    },
    payments: { stripePublishableKey: "", shopifyStoreUrl: "" },
    analytics: { googleAnalyticsId: "", metaPixelId: "" },
    social: { instagram: "@salaa.wellness", instagramEmbedId: "", facebook: "" },
  },
  siteUrl: "https://salaawellness.mx",
  faqs: [
    { question: "¿Con cuánta anticipación debo reservar?", answer: "7-10 días para rituales signature y 3-4 días para tratamientos individuales. En fechas especiales reserva con más tiempo." },
    { question: "¿Cuál es la política de cancelación?", answer: "24 horas antes sin costo. Menos de 24 horas se cobra 50%. No-show cubre 100%. Depósito del 50% para signature y 30% para individuales." },
    { question: "¿Cuándo debo llegar?", answer: "15 minutos antes. Ese tiempo es parte del ritual: té ceremonial, cambio de atuendo y preparación mental." },
    { question: "¿Puedo usar el celular?", answer: "Es un espacio de silencio. Celular en silencio al entrar. El silencio aquí es tratamiento, no cortesía." },
    { question: "¿Hay edad mínima?", answer: "16 años, excepto en horarios designados familiares." },
    { question: "¿Contraindicaciones médicas?", answer: "Primera cita requiere cuestionario pre-visita. Rituales prenatales solo en 2do-3er trimestre con autorización médica." },
  ],
  social: {
    instagram: "https://instagram.com/salaa.wellness",
    facebook: "https://facebook.com/salaa.wellness",
  },
};
