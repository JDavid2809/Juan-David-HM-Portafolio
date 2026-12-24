export interface AboutChapter {
  id: string;
  coreTitle: string;
  title: string;
  description: string;
  dotColor: string;
  imageSrc: string;
  imageAlt: string;
}

export const ABOUT_INTRO = {
  lineOne: "SOBRE",
  lineTwo: "MÍ",
  bio: "Soy Juan David Hernández Mendoza, desarrollador Full-Stack enfocado en construir sitios rápidos, legibles y con movimiento medido. Combino ingeniería limpia en Next.js con dirección visual minimalista.",
} as const;

export const ABOUT_CHAPTERS: readonly AboutChapter[] = [
  {
    id: "fullstack",
    coreTitle: "FULL-STACK",
    title: "Desarrollo Full-Stack",
    description:
      "Construyo aplicaciones web completas de punta a punta con Next.js, React, TypeScript y APIs sólidas listas para producción.",
    dotColor: "#90E0EF",
    imageSrc: "/SobreMi/Fullstack.png",
    imageAlt: "Ilustración 3D de capas de código Full-Stack",
  },
  {
    id: "diseno",
    coreTitle: "DISEÑO UI",
    title: "Diseño e interacción",
    description:
      "Interfaces limpias con tipografía con carácter, jerarquía clara, modo claro/oscuro y animaciones fluidas que guían al usuario.",
    dotColor: "#48CAE4",
    imageSrc: "/SobreMi/Design.png",
    imageAlt: "Ilustración 3D de pluma vectorial y diseño UI",
  },
  {
    id: "arquitectura",
    coreTitle: "ARQUITECTURA",
    title: "Arquitectura modular",
    description:
      "Componentes desacoplados, código mantenible y optimización real de carga, estado y rendimiento para escalar sin deuda técnica.",
    dotColor: "#00B4D8",
    imageSrc: "/SobreMi/Arquitectura.png",
    imageAlt: "Ilustración 3D de engranaje de arquitectura de software",
  },
  {
    id: "multiplataforma",
    coreTitle: "MULTIPLATAFORMA",
    title: "Experiencia adaptable",
    description:
      "Experiencias responsivas que se sienten nativas en escritorio, tablet y móvil, cuidando gestos, legibilidad y fluidez en cada pantalla.",
    dotColor: "#ADE8F4",
    imageSrc: "/SobreMi/Multiplatform.png",
    imageAlt: "Ilustración 3D de laptop, tablet y smartphone multiplataforma",
  },
] as const;
