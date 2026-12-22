export interface PlatformItem {
  id: string;
  name: string;
  url: string;
  category: string;
  tagline: string;
  description: string;
  badge: string;
  features: string[];
  metrics: { label: string; value: string }[];
  color: string;
  gradient: string;
}

export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  badge?: string;
}

export const PLATFORMS_DATA: PlatformItem[] = [
  {
    id: "invoxai",
    name: "Invox AI",
    url: "https://invoxai.aurentric.com/",
    category: "Gestión Operativa & Facturación IA",
    tagline: "El cerebro inteligente para facturación, inventario y finanzas de tu empresa.",
    description: "Plataforma empresarial de última generación que integra analítica predictiva, automatización de compras e inventario, y emisión inteligente de facturas electrónicas optimizada con modelos de lenguaje.",
    badge: "Plataforma Activa",
    features: [
      "Conciliación bancaria y facturación automática",
      "Control de inventario en tiempo real con alertas preventivas",
      "Asistente analítico integrado con IA para toma de decisiones",
      "Multi-sucursal, control de roles y reportería ejecutiva"
    ],
    metrics: [
      { label: "Ahorro de Tiempo", value: "75%" },
      { label: "Precisión Operativa", value: "99.9%" }
    ],
    color: "#38bdf8",
    gradient: "from-sky-500/20 via-blue-500/10 to-transparent"
  },
  {
    id: "microsystem",
    name: "MicroSystem",
    url: "https://microsystem.aurentric.com/",
    category: "Fintech & Créditos Inteligentes",
    tagline: "Ecosistema para originación, scoring y cobranza automatizada de microcréditos.",
    description: "Solución integral para entidades financieras, microfinancieras y prestamistas que buscan maximizar el retorno de cartera mediante modelos de scoring crediticio, cálculo de mora y gestión automatizada de cobro.",
    badge: "Fintech Activa",
    features: [
      "Scoring crediticio acelerado y validación de solvencia",
      "Seguimiento automatizado de pagos y cronogramas de cuotas",
      "Notificaciones automáticas multicanal para cobros preventivos",
      "Seguridad con trazabilidad auditable y control de cajas"
    ],
    metrics: [
      { label: "Reducción de Mora", value: "-45%" },
      { label: "Velocidad de Desembolso", value: "10x" }
    ],
    color: "#a855f7",
    gradient: "from-purple-500/20 via-indigo-500/10 to-transparent"
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "venture-capital",
    iconName: "Coins",
    title: "Capital para validar y lanzar",
    tagline: "Recursos alineados a hitos concretos del producto.",
    description: "Invertimos en oportunidades seleccionadas para validar el mercado, desarrollar el producto inicial y preparar su lanzamiento.",
    highlights: [
      "Evaluación por etapa y potencial de mercado",
      "Capital vinculado a un plan de trabajo",
      "Hitos y objetivos acordados con el equipo fundador",
      "Términos definidos individualmente para cada startup"
    ],
    badge: "Inversión selectiva"
  },
  {
    id: "product-engineering",
    iconName: "Code2",
    title: "Equipo de producto e ingeniería",
    tagline: "De la idea al producto digital que llega a usuarios.",
    description: "Sumamos estrategia, diseño y desarrollo para construir plataformas, aplicaciones e infraestructura tecnológica con una ruta clara hacia el mercado.",
    highlights: [
      "Definición de producto y experiencia de usuario",
      "Desarrollo de MVP y plataformas escalables",
      "Arquitectura, integraciones y datos",
      "IA aplicada al producto cuando aporta valor"
    ],
    badge: "Construcción conjunta"
  },
  {
    id: "venture-partnership",
    iconName: "Handshake",
    title: "Acompañamiento como socios",
    tagline: "Implicación activa desde la validación hasta el crecimiento.",
    description: "Trabajamos junto a fundadores en estrategia, operaciones y preparación para crecer, con responsabilidades y participación claramente acordadas.",
    highlights: [
      "Validación de problema y oportunidad de mercado",
      "Planeación de producto y hoja de ruta",
      "Preparación para lanzamiento y siguiente etapa",
      "Acuerdos de participación por startup"
    ]
  }
];

export const STATS_DATA = [
  { value: "+99.8%", label: "Uptime de Servicios", desc: "Infraestructura cloud de alta disponibilidad" },
  { value: "0 Seg.", label: "Tiempo de Espera", desc: "Respuestas inmediatas en WhatsApp y Voz" },
  { value: "-60%", label: "Costos Operativos", desc: "Reducción en procesos manuales y de soporte" },
  { value: "24/7/365", label: "Disponibilidad Continua", desc: "Agentes activos sin interrupciones" }
];
