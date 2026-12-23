export interface ExperienceItem {
  period: string;
  role: string;
  place: string;
  summary: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export const EXPERIENCE_HEADING = {
  lead: "Trayectoria & forma de",
  accent: "trabajar.",
} as const;

export const EXPERIENCE_ITEMS: readonly ExperienceItem[] = [
  {
    period: "2024 — Actualidad",
    role: "Creative & Full-Stack Developer",
    place: "Proyectos Independientes · Editable",
    summary:
      "Diseño e implementación de aplicaciones web modernas, landing pages interactivas y arquitecturas frontend orientadas a rendimiento.",
  },
  {
    period: "2023 — 2024",
    role: "Frontend Engineer",
    place: "Equipo de Producto · Editable",
    summary:
      "Construcción de interfaces modulares en React y TypeScript, refactorización de componentes y mejora de accesibilidad.",
  },
  {
    period: "2021 — 2023",
    role: "Formación & Proyectos Base",
    place: "Desarrollo de Software · Editable",
    summary:
      "Bases de ingeniería, estructuras de datos, APIs REST, bases de datos relacionales y desarrollo web progresivo.",
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    title: "Arquitectura",
    description:
      "Definición de estructura, componentes pequeños y contratos de datos claros antes de pulir detalles.",
  },
  {
    title: "Interacción",
    description:
      "Coreografía precisa de scroll, estados claros y transiciones suaves con respeto por la accesibilidad.",
  },
  {
    title: "Optimización",
    description:
      "Carga diferida de 3D, cero layout thrashing y verificación real en escritorio y móvil.",
  },
] as const;
