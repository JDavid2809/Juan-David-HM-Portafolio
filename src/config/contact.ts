export interface SocialLinkItem {
  label: string;
  href: string;
}

export const CONTACT_CONFIG = {
  headingLead: "Construyamos algo",
  headingAccent: "memorable.",
  availability:
    "Disponible para proyectos freelance, colaboraciones y oportunidades de ingeniería web. Reemplaza el correo y enlaces con tus perfiles reales.",
  email: "davidhrnndzmndz@gmail.com",
  primaryCta: "Enviar correo",
  copyLabel: "Copiar correo",
  copiedLabel: "Correo copiado",
  copyright: "Juan David",
  socials: [
    { label: "GitHub", href: "https://github.com/JDavid2809" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hernández-david" },
    { label: "X", href: "https://x.com" },
  ] satisfies readonly SocialLinkItem[],
} as const;
