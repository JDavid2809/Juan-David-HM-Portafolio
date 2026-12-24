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
  bio: "FullStack Software Engineer con experiencia desarrollando aplicaciones web con React, Next.js y TypeScript. He participado en proyectos institucionales y corporativos implementando dashboards administrativos, integración de APIs REST, CMS y despliegues en producción con Node.js, Express, NestJS y Laravel.",
} as const;

export const ABOUT_CHAPTERS: readonly AboutChapter[] = [
  {
    id: "fullstack",
    coreTitle: "FULL-STACK",
    title: "Desarrollo Full-Stack",
    description:
      "Aplicaciones web de punta a punta con React, Next.js y TypeScript en frontend, respaldadas por Node.js, Express, NestJS y Laravel en backend.",
    dotColor: "#90E0EF",
    imageSrc: "/SobreMi/Fullstack.png",
    imageAlt: "Ilustración 3D de capas de código Full-Stack",
  },
  {
    id: "diseno",
    coreTitle: "DISEÑO UI",
    title: "Dashboards, CMS & UI",
    description:
      "Paneles administrativos, gestores de contenido (CMS) e interfaces claras pensadas para proyectos institucionales y corporativos.",
    dotColor: "#48CAE4",
    imageSrc: "/SobreMi/Design.png",
    imageAlt: "Ilustración 3D de pluma vectorial y diseño UI",
  },
  {
    id: "arquitectura",
    coreTitle: "ARQUITECTURA",
    title: "APIs REST & Escalabilidad",
    description:
      "Integración de APIs REST, modelado de datos y arquitectura modular enfocada en aplicaciones escalables, mantenibles y seguras.",
    dotColor: "#00B4D8",
    imageSrc: "/SobreMi/Arquitectura.png",
    imageAlt: "Ilustración 3D de engranaje de arquitectura de software",
  },
  {
    id: "multiplataforma",
    coreTitle: "MULTIPLATAFORMA",
    title: "Producción & Rendimiento",
    description:
      "Despliegues en producción y experiencias web y móviles responsivas optimizadas para ofrecer alto rendimiento en cualquier dispositivo.",
    dotColor: "#ADE8F4",
    imageSrc: "/SobreMi/Multiplatform.png",
    imageAlt: "Ilustración 3D de laptop, tablet y smartphone multiplataforma",
  },
] as const;
