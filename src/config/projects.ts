export const PROJECT_CATEGORIES = [
  "Todos",
  "Apps & POS",
  "Web & CMS",
  "Marketplace",
  "SaaS & Móvil",
  "SaaS & PWA",
  "EdTech & IA",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, "Todos">;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: readonly string[];
  liveUrl: string;
  repoUrl: string;
  imageSrc: string;
  imageAlt: string;
  isTemplateData: boolean;
}

export const PROJECTS_HEADING = {
  lineOne: "DEL CONCEPTO",
  lineTwo: "A PRODUCCIÓN.",
  subtitle:
    "Productos reales llevados a producción: plataformas SaaS, puntos de venta, sitios con CMS y marketplaces.",
} as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "grupo-daros",
    index: "01",
    title: "Grupo Daros — POS / TPV",
    category: "Apps & POS",
    year: "2025",
    summary:
      "Sistema de punto de venta para una empresa de frutas, verduras y legumbres. Incluye ventas, inventario, productos, cajas, tickets, cierres y pagos.",
    challenge:
      "Centralizar la operación diaria de caja, inventario y cobros de una comercializadora de productos frescos en una interfaz rápida y confiable.",
    solution:
      "Aplicación multiplataforma en Ionic, React, TypeScript y Capacitor conectada a un backend en NestJS con Supabase y despliegue en Render.",
    stack: [
      "Ionic",
      "React",
      "TypeScript",
      "Capacitor",
      "NestJS",
      "Supabase",
      "Render",
    ],
    liveUrl: "",
    repoUrl: "",
    imageSrc: "/proyectos/daros.png",
    imageAlt: "Sistema POS / TPV de Grupo Daros",
    isTemplateData: false,
  },
  {
    id: "digyto-solutions",
    index: "02",
    title: "Digyto Solutions",
    category: "Web & CMS",
    year: "2025",
    summary:
      "Sitio web empresarial con CMS para gestionar contenido, animaciones, internacionalización y optimización SEO.",
    challenge:
      "Ofrecer una presencia corporativa dinámica en varios idiomas que el equipo pueda actualizar sin depender de despliegues de código.",
    solution:
      "Implementación con Next.js, Payload CMS y MongoDB, animaciones con GSAP, estilos en Tailwind CSS y estructura optimizada para SEO.",
    stack: ["Next.js", "Payload CMS", "Tailwind CSS", "GSAP", "MongoDB"],
    liveUrl: "https://digyto.mx/",
    repoUrl: "",
    imageSrc: "/proyectos/digyto.png",
    imageAlt: "Sitio web empresarial de Digyto Solutions",
    isTemplateData: false,
  },
  {
    id: "quieroflores",
    index: "03",
    title: "QuieroFlores — Marketplace de florerías",
    category: "Marketplace",
    year: "2025",
    summary:
      "MVP de un marketplace B2C para conectar florerías de San Martín Texmelucan y municipios cercanos, con catálogo de WhatsApp, automatización y gestión de productos.",
    challenge:
      "Digitalizar la venta local de florerías conectando sus catálogos con el canal donde ya atienden a sus clientes: WhatsApp.",
    solution:
      "Backend en NestJS integrado con las APIs de WhatsApp y Meta para automatizar el catálogo, la gestión de productos y la atención de pedidos.",
    stack: ["NestJS", "WhatsApp API", "Meta APIs"],
    liveUrl: "https://quieroflores.mx/marketplace",
    repoUrl: "",
    imageSrc: "/proyectos/quieroflores.png",
    imageAlt: "Marketplace B2C QuieroFlores",
    isTemplateData: false,
  },
  {
    id: "uttecam",
    index: "04",
    title: "Sitio web UTTECAM + Dashboard administrativo",
    category: "Web & CMS",
    year: "2024",
    summary:
      "Desarrollo y mejoras del sitio institucional de la universidad, incluyendo un panel administrativo para gestionar dinámicamente su contenido.",
    challenge:
      "Mantener actualizado un sitio institucional con múltiples áreas académicas facilitando la administración sin editar código manualmente.",
    solution:
      "Mejoras al portal institucional junto con un dashboard administrativo para crear, editar y publicar contenido de forma dinámica.",
    stack: [],
    liveUrl: "https://uttecam.edu.mx/",
    repoUrl: "",
    imageSrc: "/proyectos/uttecam.png",
    imageAlt: "Sitio web institucional UTTECAM y panel administrativo",
    isTemplateData: false,
  },
  {
    id: "askoa",
    index: "05",
    title: "Askoa — Gestión Integral para Restaurantes",
    category: "SaaS & Móvil",
    year: "2026",
    summary:
      "Plataforma SaaS multi-sucursal y app móvil para restaurantes con toma de órdenes, cocina en vivo, control de mesas, roles personalizables y notificaciones en tiempo real.",
    challenge:
      "Sincronizar la operación de salón, cocina y múltiples sucursales en tiempo real con distintos permisos y acceso desde móvil y escritorio.",
    solution:
      "Plataforma web y app móvil con React y Capacitor conectadas a una API modular en NestJS, Prisma y PostgreSQL con eventos en vivo mediante Socket.IO.",
    stack: [
      "React",
      "Capacitor",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Socket.IO",
    ],
    liveUrl: "",
    repoUrl: "",
    imageSrc: "/proyectos/Askoa.webp",
    imageAlt:
      "Plataforma SaaS y app móvil Askoa para gestión integral de restaurantes",
    isTemplateData: false,
  },
  {
    id: "fluvib",
    index: "06",
    title: "Fluvib — Sistema de Gestión de Agua Potable",
    category: "SaaS & PWA",
    year: "2026",
    summary:
      "Plataforma web y PWA con soporte offline-first para comités comunitarios de agua potable, enfocada en el control del padrón de tomas y contribuyentes, cobro de cuotas con emisión de recibos, gestión de cooperaciones, egresos y reportes de tesorería multi-organización con permisos por rol.",
    challenge:
      "Operar el cobro de cuotas, emisión de recibos, control de tomas y tesorería multi-organización en comunidades donde la conectividad a internet puede ser intermitente.",
    solution:
      "Plataforma web y PWA offline-first desarrollada con Next.js, TypeScript y Tailwind CSS, persistencia local en Dexie (IndexedDB) sincronizada con Supabase (PostgreSQL) y control de permisos por rol.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Dexie (IndexedDB)",
    ],
    liveUrl: "https://fluvib.vercel.app/login",
    repoUrl: "",
    imageSrc: "/proyectos/Fluvib.webp",
    imageAlt: "Plataforma web y PWA Fluvib para gestión de agua potable",
    isTemplateData: false,
  },
  {
    id: "triunfando-con-el-ingles",
    index: "07",
    title: "Triunfando con el Inglés",
    category: "EdTech & IA",
    year: "2025",
    summary:
      "Plataforma de cursos de inglés con funcionalidades de aprendizaje y asistente de inteligencia artificial. También contemplaba pagos e infraestructura cloud.",
    challenge:
      "Ofrecer una experiencia de aprendizaje interactiva en línea combinando cursos estructurados, acompañamiento con inteligencia artificial y pagos sobre una infraestructura cloud confiable.",
    solution:
      "Plataforma full-stack con Next.js y Node.js respaldada por Prisma para el modelado de datos y contenedores Docker preparados para despliegue en la nube.",
    stack: ["Next.js", "Node.js", "Prisma", "Docker"],
    liveUrl: "https://tcei.vercel.app/",
    repoUrl: "",
    imageSrc: "/proyectos/tcei.webp",
    imageAlt:
      "Plataforma de cursos Triunfando con el Inglés con asistente de IA",
    isTemplateData: false,
  },
] as const;
