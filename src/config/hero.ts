export interface NavLinkItem {
  label: string;
  href: string;
}

export const HERO_IDENTITY = {
  mark: "JDHM",
  fullName: "Juan David",
  wordmark: "DESARROLLADOR FULL STACK",
  role: "Creative & Full-Stack Engineer",
  status: "Disponible",
} as const;

export const HERO_OPENING_PHRASES: readonly string[] = [
  "FULL STACK",
  "DISEÑO WEB",
  "DESARROLLADOR FULL STACK",
  "INTERFACES 3D",
  "ARQUITECTURA MODERNA",
  "ANIMACIONES FLUIDAS",
  "EXPERIENCIAS DIGITALES",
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
    "Hola, soy Juan David Hernández Mendoza, ingeniero enfocado en construir productos web rápidos, limpios y memorables con Next.js, Motion y 3D.",
  ctaLabel: "Explorar proyectos",
  ctaHref: "#projects",
} as const;

export const HERO_BULLETS: readonly string[] = [
  "Desarrollo Full-Stack",
  "Animaciones & Scroll 60 fps",
  "Experiencias 3D WebGL",
] as const;

export const THEME_STORAGE_KEY = "jdhm-theme";
