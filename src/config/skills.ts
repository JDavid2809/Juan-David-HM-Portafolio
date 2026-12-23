export interface SkillItem {
  name: string;
  role: string;
}

export interface SkillDiscipline {
  id: string;
  label: string;
  summary: string;
  items: readonly SkillItem[];
}

export const SKILLS_HEADING = {
  lead: "Herramientas elegidas por",
  accent: "criterio,",
  end: "no por tendencia.",
} as const;

export const SKILL_DISCIPLINES: readonly SkillDiscipline[] = [
  {
    id: "frontend",
    label: "Frontend & UI",
    summary:
      "Arquitectura de componentes reutilizables, sistemas de diseño con tokens y aplicaciones web accesibles con Next.js y TypeScript.",
    items: [
      { name: "Next.js (App Router)", role: "Renderizado híbrido, rutas y optimización de assets" },
      { name: "React 19", role: "Componentes modulares, estado predecible y composición limpia" },
      { name: "TypeScript", role: "Contratos estrictos para escalar sin regresiones" },
      { name: "Tailwind CSS v4", role: "Tokens semánticos Claro/Oscuro y layouts responsivos" },
    ],
  },
  {
    id: "motion3d",
    label: "Motion & 3D",
    summary:
      "Coreografía de scroll y profundidad espacial con presupuesto real de 60 fps, carga diferida y fallbacks estáticos.",
    items: [
      { name: "GSAP & ScrollTrigger", role: "Timelines sincronizadas, pinning y transformaciones por scroll" },
      { name: "Lenis", role: "Smooth scroll único y calibrado al ticker de GSAP" },
      { name: "Motion", role: "Transiciones de estado, filtros y drawers en React" },
      { name: "Three.js & R3F", role: "Escenas WebGL ligeras y shaders GLSL personalizados" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Datos",
    summary:
      "Integración completa entre interfaz, APIs y persistencia para productos funcionales de extremo a extremo.",
    items: [
      { name: "Node.js", role: "Servicios API, lógica de negocio y automatizaciones" },
      { name: "SQL & PostgreSQL", role: "Modelado relacional, consultas eficientes e índices" },
      { name: "APIs REST / GraphQL", role: "Contratos claros, validación y manejo de errores" },
      { name: "Autenticación & Seguridad", role: "Sesiones, permisos y protección de rutas" },
    ],
  },
  {
    id: "quality",
    label: "Calidad & Rendimiento",
    summary:
      "Verificación técnica continua para garantizar velocidad, estabilidad visual y mantenimiento limpio.",
    items: [
      { name: "Core Web Vitals", role: "Control de LCP, CLS y presupuesto de JavaScript" },
      { name: "Accesibilidad (WCAG)", role: "Navegación por teclado, contraste y reduced-motion" },
      { name: "Git & CI", role: "Flujos claros, control de cambios y builds reproducibles" },
      { name: "Testing & Auditoría", role: "Validación de tipos, ESLint y pruebas funcionales" },
    ],
  },
] as const;
