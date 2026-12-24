export interface NavLinkItem {
  label: string;
  href: string;
}

export const HERO_IDENTITY = {
  mark: "JDHM",
  fullName: "Juan David",
  wordmark: "DESARROLLADOR FULL STACK",
  role: "FullStack Software Engineer",
  status: "Disponible",
} as const;

export const HERO_OPENING_PHRASES: readonly string[] = [
  "FULL STACK ENGINEER",
  "REACT & NEXT.JS",
  "NODE · NESTJS · LARAVEL",
  "APIS REST & CMS",
  "DASHBOARDS & PRODUCCIÓN",
  "ARQUITECTURA ESCALABLE",
  "UI/UX & RENDIMIENTO",
] as const;

export const HERO_NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Inicio", href: "#hero" },
  { label: "Sobre mí", href: "#about" },
  { label: "Habilidades", href: "#skills" },
  { label: "Proyectos", href: "#projects" },
  { label: "Certificados", href: "#certificates" },
  { label: "Contacto", href: "#contact" },
] as const;

export const HERO_EDITORIAL = {
  lineOneLead: "JUAN",
  lineOneAccent: "DAVID",
  lineTwoAccent: "HERNÁNDEZ",
  lineTwoEnd: "MENDOZA",
  intro:
    "FullStack Software Engineer con experiencia en React, Next.js y TypeScript, y backend con Node.js, Express, NestJS y Laravel. Desarrollo dashboards administrativos, APIs REST, CMS y despliegues en producción escalables y de alto rendimiento.",
  ctaLabel: "Explorar proyectos",
  ctaHref: "#projects",
} as const;

export const HERO_BULLETS: readonly string[] = [
  "React, Next.js & TypeScript",
  "Node.js, Express, NestJS & Laravel",
  "Dashboards, APIs REST, CMS & Producción",
] as const;

export const THEME_STORAGE_KEY = "jdhm-theme";
