export type FooterSocialIcon = "github" | "linkedin" | "mail";

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
  icon: FooterSocialIcon;
}

export interface FooterSpineItem {
  id: string;
  label: string;
  href: string;
  bgClass: string;
  textClass: string;
  tilt: number;
}

export const CONTACT_CONFIG = {
  heading: "Contacto y navegación",
  phone: "+52 237 105 3323",
  phoneHref: "tel:+522371053323",
  location: "PUEBLA, MÉXICO",
  email: "davidhrnndzmndz@gmail.com",
  copyLabel: "Copiar correo",
  copiedLabel: "Copiado",
  socials: [
    {
      label: "GitHub",
      handle: "github.com/JDavid2809",
      href: "https://github.com/JDavid2809",
      icon: "github",
    },
    {
      label: "LinkedIn",
      handle: "in/hernández-david",
      href: "https://www.linkedin.com/in/hernández-david",
      icon: "linkedin",
    },
    {
      label: "Correo",
      handle: "davidhrnndzmndz@gmail.com",
      href: "mailto:davidhrnndzmndz@gmail.com",
      icon: "mail",
    },
  ] satisfies readonly SocialLinkItem[],
  wordmarkSpines: [
    {
      id: "fullstack",
      label: "Full Stack",
      href: "#about",
      bgClass: "bg-[#070D14]",
      textClass: "text-[#F8FAFC]",
      tilt: -2.5,
    },
    {
      id: "uiux",
      label: "UI/UX Design",
      href: "#about",
      bgClass: "bg-[#023E8A]",
      textClass: "text-[#F8FAFC]",
      tilt: 5,
    },
    {
      id: "devops",
      label: "DevOps",
      href: "#skills",
      bgClass: "bg-[#0B2545]",
      textClass: "text-[#90E0EF]",
      tilt: 0,
    },
    {
      id: "mobile",
      label: "Mobile Apps",
      href: "#projects",
      bgClass: "bg-[#F8FAFC]",
      textClass: "text-[#06131A]",
      tilt: -6.5,
    },
    {
      id: "cloud-ia",
      label: "Cloud & IA",
      href: "#skills",
      bgClass: "bg-[#06131A]",
      textClass: "text-[#90E0EF]",
      tilt: 4.5,
    },
  ] satisfies readonly FooterSpineItem[],
} as const;
