import React, { useState, useMemo, useEffect } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import NumberFlow from '@number-flow/react';
import {
  Phone,
  Mail,
  MapPin,
  Axe,
  Scissors,
  Disc,
  Trees,
  CloudLightning,
  ShieldCheck,
  ArrowRight,
  Check,
  Minus,
  Plus,
  Menu,
  X,
  ClipboardList,
  HardHat,
  Sparkles,
  FileText,
} from 'lucide-react';

type Lang = 'en' | 'es';
type ServiceKey = 'removal' | 'trimming' | 'stump' | 'clearing' | 'storm';
type SizeKey = 'small' | 'medium' | 'large';
type AccessKey = 'open' | 'tight';

const SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.9,
};

const REVEAL_TRANSITION = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1] as const,
};

const PHOTOS = {
  heroOak:
    'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=82',
  removal:
    'https://images.unsplash.com/photo-1521633603986-cb82a097ffba?auto=format&fit=crop&w=1200&q=82',
  trimming:
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=82',
  clearing:
    'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=82',
  process:
    'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=82',
};

const BASE_RATES: Record<
  ServiceKey,
  Record<SizeKey, [number, number]>
> = {
  removal: {
    small: [380, 620],
    medium: [750, 1250],
    large: [1450, 2450],
  },
  trimming: {
    small: [240, 410],
    medium: [460, 780],
    large: [820, 1380],
  },
  stump: {
    small: [150, 240],
    medium: [260, 420],
    large: [440, 690],
  },
  clearing: {
    small: [850, 1350],
    medium: [1650, 2650],
    large: [2900, 4600],
  },
  storm: {
    small: [420, 720],
    medium: [860, 1480],
    large: [1600, 2750],
  },
};

const COPY = {
  en: {
    brand: 'Beaver Tree Service',
    region: 'Kennesaw, GA · Greater Metro Atlanta',
    nav: {
      services: 'Services',
      estimator: 'Estimator',
      process: 'Safety Process',
      contact: 'Contact',
      call: '(678) 616-4209',
    },
    hero: {
      eyebrow: 'Kennesaw & Greater Metro Atlanta',
      headline: 'Careful tree work for Kennesaw & Atlanta properties.',
      subheadline:
        'Tree removal, trimming & pruning, stump grinding, land clearing, and storm debris cleanup handled with clear communication and thorough yard cleanup.',
      ctaPrimary: 'Request Free Estimate',
      ctaSecondary: 'Call (678) 616-4209',
      photoCaption: 'Canopy & property care across Kennesaw & Metro Atlanta',
      stripItems: [
        'Tree Removal',
        'Trimming & Pruning',
        'Stump Grinding',
        'Land Clearing',
        'Storm Cleanup',
      ],
    },
    services: {
      eyebrow: 'What We Do',
      title: 'Five core tree services, executed cleanly.',
      subtitle:
        'From tight-access residential oaks to post-storm debris hauling across Metro Atlanta, every job starts with a straightforward on-site walkthrough.',
      selectCta: 'Estimate this service',
      items: [
        {
          key: 'removal' as ServiceKey,
          title: 'Tree Removal',
          desc: 'Sectional dismantling and removal of hazardous, dead, leaning, or unwanted trees near rooflines, fences, and driveways.',
          detail: 'Controlled rigging & trunk breakdown',
          photo: PHOTOS.removal,
          alt: 'Chainsaw and freshly cut timber log during controlled tree removal work',
        },
        {
          key: 'trimming' as ServiceKey,
          title: 'Tree Trimming & Pruning',
          desc: 'Canopy lifting, deadwood removal, and structural clearance over roofs, sidewalks, and yards to keep mature trees balanced.',
          detail: 'Roof clearance & canopy health',
          photo: PHOTOS.trimming,
          alt: 'Sunlight filtering through a tall, well-balanced green tree canopy',
        },
        {
          key: 'clearing' as ServiceKey,
          title: 'Land Clearing',
          desc: 'Selective underbrush removal, lot preparation, and multi-tree clearing for residential expansions or open acreage.',
          detail: 'Residential lots & brush clearing',
          photo: PHOTOS.clearing,
          alt: 'Wooded lot and forest canopy prepared for selective land clearing',
        },
        {
          key: 'stump' as ServiceKey,
          title: 'Stump Grinding',
          desc: 'Below-grade grinding of leftover stumps and surface roots so you can re-sod, replant, or reclaim usable lawn space.',
          detail: 'Clean grade-level finish',
        },
        {
          key: 'storm' as ServiceKey,
          title: 'Storm Cleanup & Debris Removal',
          desc: 'Prompt clearing of downed limbs, split trunks, and wind-blown branch piles after Metro Atlanta storms and heavy squalls.',
          detail: 'Limb clearing & debris haul-away',
        },
      ],
    },
    estimator: {
      eyebrow: 'Interactive Planning Tool',
      title: 'Tree Service Estimator',
      subtitle:
        'Configure your scope below to see a rough planning range before we walk your property in person.',
      serviceLabel: '1. Select service',
      sizeLabel: '2. Approximate tree size or lot scope',
      sizes: {
        small: { label: 'Small', hint: 'Under 25 ft / light scope' },
        medium: { label: 'Medium', hint: '25–50 ft / standard yard' },
        large: { label: 'Large', hint: '50+ ft / mature oak or large lot' },
      },
      qtyLabel: '3. Quantity (trees, stumps, or zones)',
      accessLabel: '4. Property access & cleanup',
      accessOptions: {
        open: { label: 'Open Yard Access', hint: 'Clear path to street or driveway' },
        tight: { label: 'Near Roof / Tight Access', hint: 'Fence gate, pool screen, or roofline' },
      },
      haulLabel: 'Include full branch & wood haul-away',
      haulHint: 'We chip brush and haul timber off-site',
      resultEyebrow: 'Estimated Planning Range',
      disclaimer:
        'Non-binding planning range only. Final written pricing is always confirmed on-site after inspecting tree condition, canopy spread, and access.',
      applyCta: 'Send This Scope for a Written Estimate',
      callPrompt: 'Prefer to describe it by phone?',
    },
    process: {
      eyebrow: 'How We Work',
      title: 'Predictable, careful work from walkthrough to rake-out.',
      subtitle:
        'Working around Florida homes, pool enclosures, and mature oaks requires planning every cut before a saw starts.',
      photoAlt: 'Tall woodland tree trunks in natural daylight',
      steps: [
        {
          num: '01',
          title: 'On-Site Walkthrough & Written Scope',
          desc: 'We visit your property in Metro Atlanta, assess the tree structure and access path, and give you a clear scope before work begins.',
        },
        {
          num: '02',
          title: 'Drop-Zone & Property Protection',
          desc: 'We plan limb lowering paths around roofs, fences, driveways, and landscaping beds to keep surrounding areas protected.',
        },
        {
          num: '03',
          title: 'Controlled Sectional Cutting',
          desc: 'Whether trimming deadwood or dismantling a large trunk, limbs are brought down methodically in manageable sections.',
        },
        {
          num: '04',
          title: 'Debris Clearing & Final Walk',
          desc: 'Branches and logs are cleared, the yard is raked clean, and we walk the finished space with you to confirm everything looks right.',
        },
      ],
    },
    contact: {
      eyebrow: 'Get in Touch',
      title: 'Request an on-site estimate in Metro Atlanta.',
      subtitle:
        'Tell us what needs attention on your property, or call us directly to schedule a walkthrough.',
      cardTitle: 'Direct Contact',
      serviceAreaLabel: 'Service Area',
      serviceAreaText: 'Kennesaw, GA — Kennesaw & Greater Metro Atlanta',
      areas: [
        'Kennesaw',
        'Marietta',
        'Alpharetta',
        'Roswell',
        'Woodstock',
        'Acworth',
        'Smyrna',
        'Atlanta',
      ],
      form: {
        name: 'Full Name',
        namePlaceholder: 'Your name',
        phone: 'Phone Number',
        phonePlaceholder: '(678) 555-0199',
        email: 'Email Address',
        emailPlaceholder: 'you@example.com',
        city: 'City / Neighborhood',
        cityPlaceholder: 'e.g., Marietta, College Park, Woodstock',
        service: 'Service Needed',
        notes: 'Project Details',
        notesPlaceholder:
          'Tell us about the tree(s), access near structures, or storm debris...',
        submit: 'Request Free Estimate',
        successTitle: 'Estimate request prepared',
        successBody:
          'Thank you! Your project summary is ready. For the fastest response in Metro Atlanta, call (678) 616-4209 or send your details directly via email below.',
        emailAction: 'Open in Email App',
        resetAction: 'Submit Another Request',
      },
    },
    footer: {
      tagline: 'Tree care & land clearing across Kennesaw & Greater Metro Atlanta.',
      rights: 'All rights reserved.',
    },
  },
  es: {
    brand: 'Beaver Tree Service',
    region: 'Kennesaw, GA · Área Metropolitana de Atlanta',
    nav: {
      services: 'Servicios',
      estimator: 'Estimador',
      process: 'Proceso Seguro',
      contact: 'Contacto',
      call: '(678) 616-4209',
    },
    hero: {
      eyebrow: 'Kennesaw y Área Metropolitana de Atlanta',
      headline: 'Trabajo cuidadoso de árboles en Kennesaw y Atlanta.',
      subheadline:
        'Remoción de árboles, poda y recorte, triturado de tocones, limpieza de terrenos y recogido tras tormentas con comunicación clara y limpieza completa.',
      ctaPrimary: 'Solicitar Estimado Gratis',
      ctaSecondary: 'Llamar (678) 616-4209',
      photoCaption: 'Cuidado de árboles en Kennesaw y el área de Atlanta',
      stripItems: [
        'Remoción de Árboles',
        'Poda y Recorte',
        'Triturado de Tocones',
        'Limpieza de Terrenos',
        'Limpieza de Tormentas',
      ],
    },
    services: {
      eyebrow: 'Nuestros Servicios',
      title: 'Cinco servicios esenciales, ejecutados con orden.',
      subtitle:
        'Desde robles residenciales en espacios reducidos hasta recogido de escombros tras tormentas en Florida Central, cada proyecto inicia con una evaluación clara en persona.',
      selectCta: 'Estimar este servicio',
      items: [
        {
          key: 'removal' as ServiceKey,
          title: 'Remoción de Árboles',
          desc: 'Desmontaje por secciones y remoción segura de árboles peligrosos, secos, inclinados o no deseados cerca de techos, cercas y entradas.',
          detail: 'Corte controlado por secciones',
          photo: PHOTOS.removal,
          alt: 'Motosierra junto a tronco cortado durante remoción controlada de árbol',
        },
        {
          key: 'trimming' as ServiceKey,
          title: 'Poda y Recorte de Árboles',
          desc: 'Elevación de copa, retiro de ramas secas y despeje sobre techos, aceras y patios para mantener árboles maduros equilibrados.',
          detail: 'Despeje de techos y salud de copa',
          photo: PHOTOS.trimming,
          alt: 'Luz solar filtrándose a través de una copa verde de árboles altos',
        },
        {
          key: 'clearing' as ServiceKey,
          title: 'Limpieza de Terrenos',
          desc: 'Retiro selectivo de maleza, preparación de lotes y despeje de múltiples árboles para proyectos residenciales o terrenos abiertos.',
          detail: 'Lotes residenciales y desbroce',
          photo: PHOTOS.clearing,
          alt: 'Terreno arbolado listo para limpieza selectiva de lote',
        },
        {
          key: 'stump' as ServiceKey,
          title: 'Triturado de Tocones',
          desc: 'Triturado bajo nivel del suelo de tocones y raíces superficiales para volver a sembrar césped o recuperar espacio útil en su patio.',
          detail: 'Acabado limpio a nivel del suelo',
        },
        {
          key: 'storm' as ServiceKey,
          title: 'Limpieza de Tormentas y Escombros',
          desc: 'Retiro oportuno de ramas caídas, troncos partidos y acumulación de vegetación tras tormentas y vientos fuertes en Florida Central.',
          detail: 'Despeje de ramas y acarreo',
        },
      ],
    },
    estimator: {
      eyebrow: 'Herramienta de Planificación',
      title: 'Estimador de Servicio de Árboles',
      subtitle:
        'Configure su proyecto abajo para ver un rango referencial antes de revisar su propiedad en persona.',
      serviceLabel: '1. Seleccione el servicio',
      sizeLabel: '2. Tamaño aproximado o alcance',
      sizes: {
        small: { label: 'Pequeño', hint: 'Menos de 25 pies / alcance ligero' },
        medium: { label: 'Mediano', hint: '25–50 pies / patio estándar' },
        large: { label: 'Grande', hint: '50+ pies / roble maduro o lote amplio' },
      },
      qtyLabel: '3. Cantidad (árboles, tocones o zonas)',
      accessLabel: '4. Acceso y limpieza',
      accessOptions: {
        open: { label: 'Patio con Acceso Abierto', hint: 'Paso despejado hacia la calle' },
        tight: { label: 'Cerca de Techo / Acceso Estrecho', hint: 'Cerca, patio cerrado o techo cercano' },
      },
      haulLabel: 'Incluir acarreo completo de ramas y madera',
      haulHint: 'Retiramos el material fuera de la propiedad',
      resultEyebrow: 'Rango Referencial Estimado',
      disclaimer:
        'Solo rango referencial no vinculante. El precio final por escrito se confirma siempre en sitio tras inspeccionar el árbol, la copa y el acceso.',
      applyCta: 'Usar Este Alcance en mi Solicitud',
      callPrompt: '¿Prefiere explicarlo por teléfono?',
    },
    process: {
      eyebrow: 'Cómo Trabajamos',
      title: 'Trabajo predecible y cuidadoso de principio a fin.',
      subtitle:
        'Trabajar cerca de casas, cercas y robles maduros en Florida exige planificar cada corte antes de encender una sierra.',
      photoAlt: 'Troncos altos de árboles en bosque con luz natural',
      steps: [
        {
          num: '01',
          title: 'Visita en Sitio y Alcance Claro',
          desc: 'Visitamos su propiedad en el área de Kennesaw, evaluamos la estructura del árbol y el acceso, y definimos el alcance antes de iniciar.',
        },
        {
          num: '02',
          title: 'Protección del Área de Caída',
          desc: 'Planificamos el descenso de ramas alrededor de techos, cercas, entradas y jardines para resguardar su propiedad.',
        },
        {
          num: '03',
          title: 'Corte Controlado por Secciones',
          desc: 'Tanto en poda de ramas secas como en desmontaje de troncos grandes, bajamos cada sección de manera controlada.',
        },
        {
          num: '04',
          title: 'Retiro de Escombros y Revisión Final',
          desc: 'Retiramos ramas y troncos, rastrillamos el patio y recorremos el área con usted para confirmar que todo quede en orden.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contáctenos',
      title: 'Solicite un estimado en sitio en el área de Kennesaw.',
      subtitle:
        'Cuéntenos qué necesita en su propiedad o llámenos directamente para coordinar una visita.',
      cardTitle: 'Contacto Directo',
      serviceAreaLabel: 'Área de Servicio',
      serviceAreaText: '4635 Todd Court NE, Kennesaw, GA 30144',
      areas: [
        'Kennesaw',
        'Marietta',
        'Alpharetta',
        'Roswell',
        'Woodstock',
        'Acworth',
        'Smyrna',
        'Atlanta',
      ],
      form: {
        name: 'Nombre Completo',
        namePlaceholder: 'Su nombre',
        phone: 'Teléfono',
        phonePlaceholder: '(678) 555-0199',
        email: 'Correo Electrónico',
        emailPlaceholder: 'usted@correo.com',
        city: 'Ciudad / Vecindario',
        cityPlaceholder: 'Ej. Marietta, Woodstock, Smyrna',
        service: 'Servicio Requerido',
        notes: 'Detalles del Proyecto',
        notesPlaceholder:
          'Cuéntenos sobre los árboles, cercanía a techos o escombros de tormenta...',
        submit: 'Solicitar Estimado Gratis',
        successTitle: 'Solicitud de estimado lista',
        successBody:
          '¡Gracias! Su resumen está listo. Para una respuesta más rápida en Kennesaw, llame al (678) 616-4209 o envíe su solicitud por correo abajo.',
        emailAction: 'Abrir en Correo Electrónico',
        resetAction: 'Enviar Otra Solicitud',
      },
    },
    footer: {
      tagline: 'Servicio de árboles y limpieza de terrenos en Kennesaw y Florida Central.',
      rights: 'Todos los derechos reservados.',
    },
  },
} as const;

const SERVICE_ICONS: Record<ServiceKey, React.ComponentType<{ className?: string }>> = {
  removal: Axe,
  trimming: Scissors,
  stump: Disc,
  clearing: Trees,
  storm: CloudLightning,
};

export default function BeaverTreeApp() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estimator state
  const [estService, setEstService] = useState<ServiceKey>('removal');
  const [estSize, setEstSize] = useState<SizeKey>('medium');
  const [estQty, setEstQty] = useState<number>(1);
  const [estAccess, setEstAccess] = useState<AccessKey>('open');
  const [estHaul, setEstHaul] = useState<boolean>(true);

  // Contact form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formService, setFormService] = useState<ServiceKey>('removal');
  const [formNotes, setFormNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const estimate = useMemo(() => {
    const [baseMin, baseMax] = BASE_RATES[estService][estSize];
    const accessMult = estAccess === 'tight' ? 1.28 : 1;
    const haulAdd = estHaul ? (estSize === 'large' ? 180 : estSize === 'medium' ? 120 : 75) : 0;
    const qtyFactor = estQty === 1 ? 1 : 1 + (estQty - 1) * 0.85;

    const min = Math.round(((baseMin * accessMult + haulAdd) * qtyFactor) / 10) * 10;
    const max = Math.round(((baseMax * accessMult + haulAdd * 1.15) * qtyFactor) / 10) * 10;
    return { min, max };
  }, [estService, estSize, estQty, estAccess, estHaul]);

  const handleSelectServiceForEstimate = (key: ServiceKey) => {
    setEstService(key);
    const el = document.getElementById('estimator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplyEstimateToForm = () => {
    const serviceObj = t.services.items.find((s) => s.key === estService);
    const sizeLabel = t.estimator.sizes[estSize].label;
    const accessLabel = t.estimator.accessOptions[estAccess].label;
    setFormService(estService);
    setFormNotes(
      lang === 'en'
        ? `Estimator scope: ${serviceObj?.title ?? estService}, Size: ${sizeLabel}, Qty: ${estQty}, Access: ${accessLabel}, Haul-away: ${estHaul ? 'Yes' : 'No'} (Planning range: $${estimate.min}–$${estimate.max}).`
        : `Alcance del estimador: ${serviceObj?.title ?? estService}, Tamaño: ${sizeLabel}, Cantidad: ${estQty}, Acceso: ${accessLabel}, Acarreo: ${estHaul ? 'Sí' : 'No'} (Rango referencial: $${estimate.min}–$${estimate.max}).`
    );
    setSubmitted(false);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = useMemo(() => {
    const serviceTitle =
      t.services.items.find((s) => s.key === formService)?.title ?? formService;
    const subject = encodeURIComponent(
      `Estimate Request - ${serviceTitle} (${formCity || 'Metro Atlanta'})`
    );
    const body = encodeURIComponent(
      `Name: ${formName}\nPhone: ${formPhone}\nEmail: ${formEmail}\nCity/Neighborhood: ${formCity}\nService: ${serviceTitle}\n\nDetails:\n${formNotes}`
    );
    return `mailto:beavertreeserviceasap@gmail.com?subject=${subject}&body=${body}`;
  }, [formName, formPhone, formEmail, formCity, formService, formNotes, t.services.items]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#171D1A] selection:bg-[#15291F] selection:text-[#F7F5F0]">
        {/* Sticky Navigation */}
        <header className="sticky top-0 z-50 border-b border-[#E4DFD5]/90 bg-[#F7F5F0]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <a href="#" className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15291F] text-[#F7F5F0] transition-transform duration-150 group-hover:scale-[1.03]">
                <svg
                  viewBox="0 0 32 32"
                  className="h-6 w-6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M16 4L7.5 17.5h5.2L9.5 25h13l-3.2-7.5h5.2L16 4z"
                    fill="currentColor"
                  />
                  <rect x="14.4" y="24.5" width="3.2" height="4" rx="1" fill="#B85D2B" />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="block font-serif text-base font-semibold tracking-tight text-[#15291F] sm:text-lg">
                  {t.brand}
                </span>
                <span className="hidden text-xs font-medium text-[#4B5D52] sm:block">
                  Kennesaw, GA
                </span>
              </div>
            </a>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
              <a
                href="#services"
                className="text-sm font-medium text-[#2F3E36] transition-colors duration-150 hover:text-[#B85D2B]"
              >
                {t.nav.services}
              </a>
              <a
                href="#estimator"
                className="text-sm font-medium text-[#2F3E36] transition-colors duration-150 hover:text-[#B85D2B]"
              >
                {t.nav.estimator}
              </a>
              <a
                href="#process"
                className="text-sm font-medium text-[#2F3E36] transition-colors duration-150 hover:text-[#B85D2B]"
              >
                {t.nav.process}
              </a>
              <a
                href="#contact"
                className="text-sm font-medium text-[#2F3E36] transition-colors duration-150 hover:text-[#B85D2B]"
              >
                {t.nav.contact}
              </a>
            </nav>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Bilingual EN/ES Animated Toggle */}
              <div
                className="relative inline-flex rounded-full border border-[#D8D1C4] bg-[#EBE6DC] p-0.5"
                role="group"
                aria-label="Language switch"
              >
                {(['en', 'es'] as Lang[]).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={active}
                      className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors duration-150 ${
                        active ? 'text-[#F7F5F0]' : 'text-[#2F3E36] hover:text-[#15291F]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lang-pill"
                          transition={SPRING}
                          className="absolute inset-0 -z-10 rounded-full bg-[#15291F]"
                        />
                      )}
                      {code}
                    </button>
                  );
                })}
              </div>

              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING}
                href="tel:+16786164209"
                className="hidden items-center gap-2 rounded-full bg-[#B85D2B] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#97481E] sm:inline-flex"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{t.nav.call}</span>
              </motion.a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D8D1C4] bg-white text-[#15291F] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-[#E4DFD5] bg-[#F7F5F0] px-4 pb-5 pt-3 md:hidden"
              >
                <div className="flex flex-col gap-2">
                  {[
                    { href: '#services', label: t.nav.services },
                    { href: '#estimator', label: t.nav.estimator },
                    { href: '#process', label: t.nav.process },
                    { href: '#contact', label: t.nav.contact },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-[#15291F] hover:bg-[#EBE6DC]"
                    >
                      {item.label}
                    </a>
                  ))}
                  <a
                    href="tel:+16786164209"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#B85D2B] px-4 py-3 text-sm font-semibold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{t.nav.call}</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* Editorial Hero Section */}
          <section className="relative overflow-hidden border-b border-[#E4DFD5] bg-[#F7F5F0]">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={REVEAL_TRANSITION}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C4] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#223F30]">
                  <MapPin className="h-3.5 w-3.5 text-[#B85D2B]" />
                  <span>{t.hero.eyebrow}</span>
                </div>

                <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#15291F] sm:text-5xl lg:text-[3.4rem]">
                  {t.hero.headline}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#425249] sm:text-lg">
                  {t.hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING}
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#15291F] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] shadow-sm transition-colors duration-150 hover:bg-[#223F30]"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>

                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING}
                    href="tel:+16786164209"
                    className="inline-flex items-center gap-2 rounded-full border border-[#15291F]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#15291F] transition-colors duration-150 hover:border-[#15291F] hover:bg-[#EBE6DC]/60"
                  >
                    <Phone className="h-4 w-4 text-[#B85D2B]" />
                    <span>{t.hero.ctaSecondary}</span>
                  </motion.a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E4DFD5] pt-6 text-xs font-medium text-[#4B5D52]">
                  <a
                    href="mailto:beavertreeserviceasap@gmail.com"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#15291F]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#B85D2B]" />
                    <span>beavertreeserviceasap@gmail.com</span>
                  </a>
                  <span className="hidden text-[#C7BFAF] sm:inline">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#15291F]" />
                    <span>{t.region}</span>
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...REVEAL_TRANSITION, delay: 0.08 }}
                className="lg:col-span-6"
              >
                <div className="relative overflow-hidden rounded-3xl border border-[#DDD6C8] bg-[#15291F] shadow-xl">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={PHOTOS.heroOak}
                      alt="Mature oak tree canopy with natural daylight filtering through branches"
                      className="h-full w-full object-cover"
                      loading="eager"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#15291F] px-5 py-4 text-xs text-[#E8E3D9]">
                    <span className="font-medium">{t.hero.photoCaption}</span>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 font-semibold text-[#F7F5F0]">
                      Beaver Tree Service
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Factual Service Capability Strip */}
            <div className="border-t border-[#E4DFD5] bg-[#15291F] text-[#F7F5F0]">
              <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-4 py-4 text-xs font-medium tracking-wide sm:px-6 lg:px-8">
                {t.hero.stripItems.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 text-[#E8E3D9]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B85D2B]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={REVEAL_TRANSITION}
              className="max-w-2xl"
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B85D2B]">
                {t.services.eyebrow}
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-[#15291F] sm:text-4xl">
                {t.services.title}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-[#425249]">
                {t.services.subtitle}
              </p>
            </motion.div>

            {/* Top 3 Photo-Backed Feature Cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {t.services.items.slice(0, 3).map((service, idx) => {
                const Icon = SERVICE_ICONS[service.key];
                return (
                  <motion.article
                    key={service.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...REVEAL_TRANSITION, delay: idx * 0.06 }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DFD5] bg-white shadow-xs transition-shadow duration-200 hover:shadow-md"
                  >
                    {'photo' in service && service.photo && (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#EBE6DC]">
                        <img
                          src={service.photo}
                          alt={service.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EFE8] text-[#15291F]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold text-[#4B5D52]">
                          {service.detail}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-xl font-semibold text-[#15291F]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#425249]">
                        {service.desc}
                      </p>
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING}
                        type="button"
                        onClick={() => handleSelectServiceForEstimate(service.key)}
                        className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#B85D2B] transition-colors hover:text-[#97481E]"
                      >
                        <span>{t.services.selectCta}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </motion.button>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Bottom 2 Typographic Spec Cards (Stump Grinding + Storm Cleanup) */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {t.services.items.slice(3).map((service, idx) => {
                const Icon = SERVICE_ICONS[service.key];
                return (
                  <motion.article
                    key={service.key}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...REVEAL_TRANSITION, delay: idx * 0.06 }}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E4DFD5] bg-white p-6 shadow-xs transition-shadow duration-200 hover:shadow-md sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#15291F] text-[#F7F5F0]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-[#F2EFE8] px-3 py-1 text-xs font-semibold text-[#4B5D52]">
                          {service.detail}
                        </span>
                      </div>
                      <h3 className="mt-5 font-serif text-2xl font-semibold text-[#15291F]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#425249] sm:text-base">
                        {service.desc}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#F0ECE3] pt-4">
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING}
                        type="button"
                        onClick={() => handleSelectServiceForEstimate(service.key)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#B85D2B] transition-colors hover:text-[#97481E]"
                      >
                        <span>{t.services.selectCta}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </motion.button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>

          {/* Interactive Tree Service Estimator with NumberFlow */}
          <section
            id="estimator"
            className="border-y border-[#E4DFD5] bg-[#EBE6DC]/55 py-16 lg:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={REVEAL_TRANSITION}
                className="max-w-2xl"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B85D2B]">
                  {t.estimator.eyebrow}
                </p>
                <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-[#15291F] sm:text-4xl">
                  {t.estimator.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#425249]">
                  {t.estimator.subtitle}
                </p>
              </motion.div>

              <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Controls Panel */}
                <div className="space-y-7 rounded-3xl border border-[#DDD6C8] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
                  {/* 1. Service selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4B5D52]">
                      {t.estimator.serviceLabel}
                    </label>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {t.services.items.map((svc) => {
                        const active = estService === svc.key;
                        const Icon = SERVICE_ICONS[svc.key];
                        return (
                          <motion.button
                            key={svc.key}
                            type="button"
                            whileTap={{ scale: 0.985 }}
                            transition={SPRING}
                            onClick={() => setEstService(svc.key)}
                            aria-pressed={active}
                            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors duration-150 ${
                              active
                                ? 'border-[#15291F] bg-[#15291F] text-[#F7F5F0]'
                                : 'border-[#E4DFD5] bg-[#FAF8F4] text-[#171D1A] hover:border-[#B9B09F]'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? 'text-[#E39A6F]' : 'text-[#4B5D52]'
                              }`}
                            />
                            <span className="truncate">{svc.title}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Size selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4B5D52]">
                      {t.estimator.sizeLabel}
                    </label>
                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      {(['small', 'medium', 'large'] as SizeKey[]).map((sz) => {
                        const active = estSize === sz;
                        return (
                          <motion.button
                            key={sz}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            transition={SPRING}
                            onClick={() => setEstSize(sz)}
                            aria-pressed={active}
                            className={`cursor-pointer rounded-xl border p-3 text-left transition-colors duration-150 ${
                              active
                                ? 'border-[#B85D2B] bg-[#FDF5F0] text-[#15291F]'
                                : 'border-[#E4DFD5] bg-[#FAF8F4] text-[#2F3E36] hover:border-[#B9B09F]'
                            }`}
                          >
                            <span className="block text-sm font-bold">
                              {t.estimator.sizes[sz].label}
                            </span>
                            <span className="mt-0.5 block text-[11px] leading-snug text-[#5B6B62]">
                              {t.estimator.sizes[sz].hint}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Quantity & Access */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#4B5D52]">
                        {t.estimator.qtyLabel}
                      </label>
                      <div className="mt-3 inline-flex items-center gap-3 rounded-xl border border-[#E4DFD5] bg-[#FAF8F4] p-1.5">
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          transition={SPRING}
                          type="button"
                          onClick={() => setEstQty((q) => Math.max(1, q - 1))}
                          aria-label="Decrease quantity"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-[#15291F] shadow-2xs transition-colors hover:bg-[#EBE6DC] disabled:opacity-40"
                          disabled={estQty <= 1}
                        >
                          <Minus className="h-4 w-4" />
                        </motion.button>
                        <span className="w-8 text-center font-serif text-lg font-semibold text-[#15291F]">
                          <NumberFlow value={estQty} />
                        </span>
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          transition={SPRING}
                          type="button"
                          onClick={() => setEstQty((q) => Math.min(8, q + 1))}
                          aria-label="Increase quantity"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-[#15291F] shadow-2xs transition-colors hover:bg-[#EBE6DC] disabled:opacity-40"
                          disabled={estQty >= 8}
                        >
                          <Plus className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#4B5D52]">
                        {t.estimator.accessLabel}
                      </label>
                      <div className="mt-3 grid grid-cols-1 gap-2">
                        {(['open', 'tight'] as AccessKey[]).map((acc) => {
                          const active = estAccess === acc;
                          return (
                            <button
                              key={acc}
                              type="button"
                              onClick={() => setEstAccess(acc)}
                              aria-pressed={active}
                              className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                                active
                                  ? 'border-[#15291F] bg-[#15291F] text-[#F7F5F0]'
                                  : 'border-[#E4DFD5] bg-[#FAF8F4] text-[#171D1A] hover:border-[#B9B09F]'
                              }`}
                            >
                              <span className="block text-xs font-bold">
                                {t.estimator.accessOptions[acc].label}
                              </span>
                              <span
                                className={`block text-[11px] ${
                                  active ? 'text-[#D3DDD7]' : 'text-[#5B6B62]'
                                }`}
                              >
                                {t.estimator.accessOptions[acc].hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* 4. Haul-away toggle */}
                  <div className="border-t border-[#F0ECE3] pt-5">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={estHaul}
                      onClick={() => setEstHaul((v) => !v)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#FAF8F4] px-4 py-3 text-left transition-colors hover:bg-[#F2EFE8]"
                    >
                      <div>
                        <span className="block text-sm font-semibold text-[#15291F]">
                          {t.estimator.haulLabel}
                        </span>
                        <span className="block text-xs text-[#5B6B62]">
                          {t.estimator.haulHint}
                        </span>
                      </div>
                      <span
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
                          estHaul ? 'bg-[#15291F]' : 'bg-[#CFC8BA]'
                        }`}
                      >
                        <motion.span
                          layout
                          transition={SPRING}
                          className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs ${
                            estHaul ? 'ml-6' : 'ml-1'
                          }`}
                        />
                      </span>
                    </button>
                  </div>
                </div>

                {/* Live NumberFlow Output Card */}
                <div className="rounded-3xl bg-[#15291F] p-7 text-[#F7F5F0] shadow-lg sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E39A6F]">
                    {t.estimator.resultEyebrow}
                  </p>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    <NumberFlow
                      value={estimate.min}
                      format={{
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0,
                      }}
                    />
                    <span className="text-2xl text-[#9AB0A4] sm:text-3xl">–</span>
                    <NumberFlow
                      value={estimate.max}
                      format={{
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0,
                      }}
                    />
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#C9D6CE]">
                    {t.estimator.disclaimer}
                  </p>

                  <div className="mt-7 space-y-3 border-t border-white/15 pt-6">
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING}
                      type="button"
                      onClick={handleApplyEstimateToForm}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B85D2B] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#97481E]"
                    >
                      <span>{t.estimator.applyCta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>

                    <div className="pt-2 text-center">
                      <span className="block text-xs text-[#AFC2B7]">
                        {t.estimator.callPrompt}
                      </span>
                      <a
                        href="tel:+16786164209"
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#E39A6F]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>(678) 616-4209</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Safety & Field Process Section */}
          <section id="process" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={REVEAL_TRANSITION}
                className="lg:col-span-5"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B85D2B]">
                  {t.process.eyebrow}
                </p>
                <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-[#15291F] sm:text-4xl">
                  {t.process.title}
                </h2>
                <p className="mt-3.5 text-base leading-relaxed text-[#425249]">
                  {t.process.subtitle}
                </p>

                <div className="mt-7 overflow-hidden rounded-2xl border border-[#DDD6C8] bg-[#EBE6DC]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={PHOTOS.process}
                      alt={t.process.photoAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {t.process.steps.map((step, idx) => {
                  const icons = [ClipboardList, ShieldCheck, HardHat, Sparkles];
                  const StepIcon = icons[idx] ?? FileText;
                  return (
                    <motion.div
                      key={step.num}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ ...REVEAL_TRANSITION, delay: idx * 0.06 }}
                      className="rounded-2xl border border-[#E4DFD5] bg-white p-6 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-2xl font-semibold text-[#B85D2B]">
                          {step.num}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2EFE8] text-[#15291F]">
                          <StepIcon className="h-4 w-4" />
                        </div>
                      </div>
                      <h3 className="mt-4 font-serif text-lg font-semibold text-[#15291F]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#425249]">
                        {step.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Estimate Form & Kennesaw Contact Card */}
          <section
            id="contact"
            className="border-t border-[#E4DFD5] bg-[#15291F] py-16 text-[#F7F5F0] lg:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                {/* Kennesaw Contact Card */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={REVEAL_TRANSITION}
                  className="lg:col-span-5"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E39A6F]">
                    {t.contact.eyebrow}
                  </p>
                  <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {t.contact.title}
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-[#C9D6CE]">
                    {t.contact.subtitle}
                  </p>

                  <div className="mt-8 space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#E39A6F]">
                      {t.contact.cardTitle}
                    </h3>

                    <a
                      href="tel:+16786164209"
                      className="flex items-center gap-3.5 rounded-xl bg-white/8 px-4 py-3.5 transition-colors hover:bg-white/14"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#B85D2B] text-white">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs text-[#AFC2B7]">Phone</span>
                        <span className="block text-base font-semibold text-white">
                          (678) 616-4209
                        </span>
                      </div>
                    </a>

                    <a
                      href="mailto:beavertreeserviceasap@gmail.com"
                      className="flex items-center gap-3.5 rounded-xl bg-white/8 px-4 py-3.5 transition-colors hover:bg-white/14"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/12 text-[#F7F5F0]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-xs text-[#AFC2B7]">Email</span>
                        <span className="block truncate text-sm font-semibold text-white sm:text-base">
                          beavertreeserviceasap@gmail.com
                        </span>
                      </div>
                    </a>

                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-[#C9D6CE]">
                      <span>{lang === 'es' ? 'Tel. Alternativo:' : 'Alternate Tel:'}</span>
                      <a href="tel:+16782516350" className="font-semibold text-white hover:text-[#E39A6F]">(678) 251-6350</a>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-[#C9D6CE]">
                      <span className="font-semibold text-white">Visa · Mastercard · Discover · Cash / Check</span>
                    </div>

                    <div className="pt-2">
                      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#AFC2B7]">
                        <MapPin className="h-3.5 w-3.5 text-[#E39A6F]" />
                        {t.contact.serviceAreaLabel}
                      </span>
                      <p className="mt-1 text-sm text-[#E8E3D9]">
                        {t.contact.serviceAreaText}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {t.contact.areas.map((area) => (
                          <span
                            key={area}
                            className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-[#D5E0D9]"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Estimate Request Form */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ ...REVEAL_TRANSITION, delay: 0.08 }}
                  className="rounded-3xl bg-[#F7F5F0] p-6 text-[#171D1A] shadow-xl sm:p-8 lg:col-span-7"
                >
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={SPRING}
                        className="py-6 text-center"
                      >
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#15291F] text-[#F7F5F0]">
                          <Check className="h-7 w-7" />
                        </div>
                        <h3 className="mt-5 font-serif text-2xl font-semibold text-[#15291F]">
                          {t.contact.form.successTitle}
                        </h3>
                        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#425249]">
                          {t.contact.form.successBody}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-2 rounded-full bg-[#B85D2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#97481E]"
                          >
                            <Mail className="h-4 w-4" />
                            <span>{t.contact.form.emailAction}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="cursor-pointer rounded-full border border-[#D4CCB9] bg-white px-5 py-3 text-sm font-semibold text-[#15291F] hover:bg-[#EBE6DC]"
                          >
                            {t.contact.form.resetAction}
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleFormSubmit}
                        className="space-y-4"
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="bt-name"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D52]"
                            >
                              {t.contact.form.name}
                            </label>
                            <input
                              id="bt-name"
                              type="text"
                              required
                              value={formName}
                              onChange={(e) => setFormName(e.target.value)}
                              placeholder={t.contact.form.namePlaceholder}
                              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-white px-3.5 py-2.5 text-sm text-[#171D1A] outline-none transition-colors focus:border-[#15291F]"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="bt-phone"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D52]"
                            >
                              {t.contact.form.phone}
                            </label>
                            <input
                              id="bt-phone"
                              type="tel"
                              required
                              value={formPhone}
                              onChange={(e) => setFormPhone(e.target.value)}
                              placeholder={t.contact.form.phonePlaceholder}
                              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-white px-3.5 py-2.5 text-sm text-[#171D1A] outline-none transition-colors focus:border-[#15291F]"
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="bt-email"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D52]"
                            >
                              {t.contact.form.email}
                            </label>
                            <input
                              id="bt-email"
                              type="email"
                              value={formEmail}
                              onChange={(e) => setFormEmail(e.target.value)}
                              placeholder={t.contact.form.emailPlaceholder}
                              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-white px-3.5 py-2.5 text-sm text-[#171D1A] outline-none transition-colors focus:border-[#15291F]"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="bt-city"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D52]"
                            >
                              {t.contact.form.city}
                            </label>
                            <input
                              id="bt-city"
                              type="text"
                              value={formCity}
                              onChange={(e) => setFormCity(e.target.value)}
                              placeholder={t.contact.form.cityPlaceholder}
                              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-white px-3.5 py-2.5 text-sm text-[#171D1A] outline-none transition-colors focus:border-[#15291F]"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="bt-service"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D52]"
                          >
                            {t.contact.form.service}
                          </label>
                          <select
                            id="bt-service"
                            value={formService}
                            onChange={(e) =>
                              setFormService(e.target.value as ServiceKey)
                            }
                            className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-white px-3.5 py-2.5 text-sm text-[#171D1A] outline-none transition-colors focus:border-[#15291F]"
                          >
                            {t.services.items.map((svc) => (
                              <option key={svc.key} value={svc.key}>
                                {svc.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="bt-notes"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D52]"
                          >
                            {t.contact.form.notes}
                          </label>
                          <textarea
                            id="bt-notes"
                            rows={4}
                            value={formNotes}
                            onChange={(e) => setFormNotes(e.target.value)}
                            placeholder={t.contact.form.notesPlaceholder}
                            className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-white px-3.5 py-2.5 text-sm text-[#171D1A] outline-none transition-colors focus:border-[#15291F]"
                          />
                        </div>

                        <motion.button
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.985 }}
                          transition={SPRING}
                          type="submit"
                          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#15291F] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] shadow-sm transition-colors duration-150 hover:bg-[#223F30]"
                        >
                          <span>{t.contact.form.submit}</span>
                          <ArrowRight className="h-4 w-4" />
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Interactive Google Maps Location */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={REVEAL_TRANSITION}
                className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[#E39A6F]" />
                    <span className="text-sm font-semibold text-white">
                      4635 Todd Court NE, Kennesaw, GA 30144
                    </span>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=4635+Todd+Court+NE,+Kennesaw,+GA+30144"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#B85D2B] hover:bg-[#B85D2B]"
                  >
                    <span>{lang === 'es' ? 'Abrir en Google Maps' : 'Open in Google Maps'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <iframe
                  title="Beaver Tree Service - 4635 Todd Court NE, Kennesaw, GA 30144"
                  src="https://maps.google.com/maps?q=4635+Todd+Court+NE,+Kennesaw,+GA+30144&t=&z=11&ie=UTF8&iwloc=&output=embed"
                  className="h-[340px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </motion.div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-[#0E1D16] text-[#C9D6CE]">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div>
              <span className="font-serif text-lg font-semibold text-white">
                {t.brand}
              </span>
              <p className="mt-1 text-xs text-[#9AB0A4]">{t.footer.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              <a
                href="tel:+16786164209"
                className="font-semibold text-white hover:text-[#E39A6F]"
              >
                (678) 616-4209
              </a>
              <a
                href="mailto:beavertreeserviceasap@gmail.com"
                className="hover:text-white"
              >
                beavertreeserviceasap@gmail.com
              </a>
              <span className="text-[#7E9688]">
                © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
              </span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
