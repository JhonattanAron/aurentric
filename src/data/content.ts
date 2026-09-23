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
    id: "whatsapp-agents",
    iconName: "MessageSquareCode",
    title: "Agentes de IA para WhatsApp",
    tagline: "Atención comercial, ventas y soporte 24/7 sin límites de personal.",
    description: "Agentes autónomos entrenados con el ADN de tu negocio. No son simples chatbots con menús rígidos; comprenden el lenguaje natural, manejan objeciones, consultan stock en tu base de datos y cierran ventas.",
    highlights: [
      "Respuestas contextuales en menos de 2 segundos",
      "Conexión con CRM, ERP y bases de datos",
      "Agendamiento automático de reuniones y citas",
      "Derivación inteligente a agentes humanos cuando se requiera"
    ],
    badge: "Alta Demanda"
  },
  {
    id: "voice-agents",
    iconName: "PhoneCall",
    title: "Agentes Telefónicos con IA (Voice Bots)",
    tagline: "Llamadas de voz ultra-realistas con latencia imperceptible.",
    description: "Automatiza tus llamadas salientes (campañas de cobranza, confirmación de pedidos, cualificación de leads) y entrantes (atención a clientes y soporte de primer nivel) con voces humanas hiperrealistas.",
    highlights: [
      "Latencia ultra baja (< 600ms) para conversaciones naturales",
      "Manejo de interrupciones y comprensión de acentos locales",
      "Marcado saliente masivo y cualificación simultánea de miles de llamadas",
      "Resumen automático y transcripción inmediata tras cada llamada"
    ],
    badge: "Voz de Nueva Generación"
  },
  {
    id: "business-automation",
    iconName: "Workflow",
    title: "Automatización Integral de Flujos",
    tagline: "Elimina tareas manuales repetitivas y conecta todos tus programas.",
    description: "Diseñamos tuberías de automatización avanzadas conectando tus herramientas comerciales, pasarelas de pago, correos, hojas de cálculo y sistemas heredados con IA.",
    highlights: [
      "Extracción inteligente de datos de facturas, PDFs y contratos",
      "Sincronización bidireccional entre múltiples plataformas",
      "Disparadores y alertas automáticas ante eventos de negocio",
      "Monitoreo de procesos y reducción de errores humanos a 0%"
    ]
  },
  {
    id: "custom-software",
    iconName: "Cpu",
    title: "Desarrollo de Software & SaaS a Medida",
    tagline: "De la arquitectura a la producción con tecnología de punta.",
    description: "Construimos plataformas web escalables, arquitecturas cloud seguras y microservicios diseñados para soportar el crecimiento de tu empresa con estándares de clase mundial.",
    highlights: [
      "Desarrollo frontend y backend de alto rendimiento",
      "Modelos de IA propios (Fine-tuning y RAG sobre tus datos)",
      "Infraestructura cloud resiliente y segura",
      "Despliegues continuos y soporte técnico de ingeniería"
    ]
  }
];

export const STATS_DATA = [
  { value: "+99.8%", label: "Uptime de Servicios", desc: "Infraestructura cloud de alta disponibilidad" },
  { value: "0 Seg.", label: "Tiempo de Espera", desc: "Respuestas inmediatas en WhatsApp y Voz" },
  { value: "-60%", label: "Costos Operativos", desc: "Reducción en procesos manuales y de soporte" },
  { value: "24/7/365", label: "Disponibilidad Continua", desc: "Agentes activos sin interrupciones" }
];
