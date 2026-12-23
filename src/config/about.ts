export interface AboutMetaItem {
  label: string;
  value: string;
}

export interface AboutPrinciple {
  title: string;
  description: string;
}

export const ABOUT_COPY = {
  headingLead: "Construyo interfaces que se sienten",
  headingAccent: "precisas",
  headingEnd: "desde el primer frame.",
  paragraphs: [
    "Soy Juan David, ingeniero enfocado en desarrollo web Full-Stack e interfaces interactivas. Combino arquitectura limpia en React y Next.js con dirección visual minimalista y movimiento medido.",
    "Me interesa eliminar lo innecesario: código modular fácil de mantener, rendimiento real en dispositivos cotidianos y detalles de interacción que aportan claridad sin distraer del contenido.",
  ],
  meta: [
    { label: "Enfoque", value: "Full-Stack · Frontend · 3D Web" },
    { label: "Ubicación", value: "Remoto · Editable" },
    { label: "Disponibilidad", value: "Proyectos selectos y colaboraciones" },
    { label: "Idiomas", value: "Español · Inglés" },
  ] satisfies readonly AboutMetaItem[],
  principles: [
    {
      title: "Claridad sobre ruido",
      description: "Cada elemento visual, espacio y transición responde a una jerarquía clara.",
    },
    {
      title: "Rendimiento medible",
      description: "Carga diferida, transformaciones GPU-only y pausa real de WebGL fuera de vista.",
    },
    {
      title: "Detalle interactivo",
      description: "Micro-interacciones discretas, accesibilidad por teclado y soporte de tema claro/oscuro.",
    },
  ] satisfies readonly AboutPrinciple[],
} as const;
