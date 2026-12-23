export const PROJECT_CATEGORIES = [
  "Todos",
  "Producto Web",
  "3D & Motion",
  "Sistemas",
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
  imageSrc?: string;
  imageAlt: string;
  isTemplateData: boolean;
}

export const PROJECTS_HEADING = {
  lead: "Proyectos",
  accent: "seleccionados",
} as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "portal-portfolio",
    index: "01",
    title: "Portafolio Portal JDHM",
    category: "3D & Motion",
    year: "2026",
    summary:
      "Experiencia web minimalista con portal WebGL expandible, cambio de tema radial y partículas reactivas al puntero.",
    challenge:
      "Combinar un shader 3D interactivo y expansión controlada por scroll sin provocar tirones ni redimensionar el buffer WebGL en cada frame.",
    solution:
      "Expansión GPU-only mediante clip-path inset, carga diferida con fallback CSS inmediato y pausa automática fuera de vista o con pestaña oculta.",
    stack: ["Next.js 16", "React 19", "Three.js", "GSAP", "Lenis"],
    liveUrl: "#hero",
    repoUrl: "",
    imageAlt: "Vista previa del portafolio interactivo Portal JDHM",
    isTemplateData: false,
  },
  {
    id: "case-study-web",
    index: "02",
    title: "Plataforma de Gestión Web",
    category: "Producto Web",
    year: "2025",
    summary:
      "Caso editable — panel operativo con flujos rápidos, estados optimistas y diseño responsivo para escritorio y móvil.",
    challenge:
      "Presentar información densa de forma escaneable manteniendo tiempos de respuesta bajos y navegación fluida en dispositivos modestos.",
    solution:
      "Modularización por dominio, renderizado híbrido en servidor y transiciones discretas de estado con Motion para evitar saltos visuales.",
    stack: ["Next.js", "TypeScript", "Tailwind v4", "PostgreSQL"],
    liveUrl: "",
    repoUrl: "",
    imageAlt: "Vista previa de la plataforma de gestión web",
    isTemplateData: true,
  },
  {
    id: "case-study-motion",
    index: "03",
    title: "Landing Editorial Interactiva",
    category: "3D & Motion",
    year: "2025",
    summary:
      "Caso editable — narrativa por capítulos sincronizada al scroll con tipografía expresiva y recursos optimizados.",
    challenge:
      "Construir una experiencia memorable que mantenga legibilidad y contraste en modo claro y oscuro sin depender de animaciones pesadas.",
    solution:
      "Coreografía contenida con ScrollTrigger, respetando prefers-reduced-motion y priorizando transform y opacity en todo el recorrido.",
    stack: ["React", "GSAP", "Motion", "Tailwind CSS"],
    liveUrl: "",
    repoUrl: "",
    imageAlt: "Vista previa de la landing editorial interactiva",
    isTemplateData: true,
  },
  {
    id: "case-study-system",
    index: "04",
    title: "Sistema de Diseño Modular",
    category: "Sistemas",
    year: "2024",
    summary:
      "Caso editable — biblioteca de tokens semánticos, componentes accesibles y patrones reutilizables para múltiples vistas.",
    challenge:
      "Mantener consistencia visual y comportamiento accesible por teclado entre páginas distintas sin duplicar estilos ni lógica.",
    solution:
      "Tokens CSS en Tailwind v4, primitivas pequeñas con contratos estrictos en TypeScript y documentación clara de estados.",
    stack: ["TypeScript", "Tailwind v4", "React", "ARIA"],
    liveUrl: "",
    repoUrl: "",
    imageAlt: "Vista previa del sistema de diseño modular",
    isTemplateData: true,
  },
] as const;
