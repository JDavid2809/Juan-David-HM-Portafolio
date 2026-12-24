export const CERTIFICATE_CATEGORIES = [
  "Todos",
  "Certificados",
  "Reconocimientos",
] as const;

export type CertificateCategory = (typeof CERTIFICATE_CATEGORIES)[number];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: Exclude<CertificateCategory, "Todos">;
  summary: string;
  /** Portada generada en public/certificados/ (p. ej. "/certificados/aws.png"). */
  imageSrc?: string;
  imageAlt: string;
  /** Archivo PDF original en public/certificados/ (p. ej. "/certificados/aws.pdf"). */
  pdfSrc?: string;
  credentialUrl?: string;
  isTemplateData?: boolean;
}

export const CERTIFICATES_HEADING = {
  wordLeft: "LOGROS",
  wordRight: "CERTIFICADOS",
  hint: "( ARRASTRA PARA GIRAR · CLIC PARA ABRIR )",
} as const;

export const CERTIFICATES: readonly CertificateItem[] = [
  {
    id: "certificado-01",
    title: "Certificado técnico editable",
    issuer: "Institución / Plataforma",
    year: "2025",
    category: "Certificados",
    summary:
      "Espacio listo para la portada y los detalles extraídos de tu PDF en public/certificados/.",
    imageAlt: "Portada del certificado técnico editable",
    isTemplateData: true,
  },
  {
    id: "certificado-02",
    title: "Desarrollo Full-Stack editable",
    issuer: "Institución / Plataforma",
    year: "2025",
    category: "Certificados",
    summary:
      "Espacio listo para conectar la portada en imagen y el PDF original de tu certificación.",
    imageAlt: "Portada de la certificación Full-Stack editable",
    isTemplateData: true,
  },
  {
    id: "reconocimiento-01",
    title: "Reconocimiento académico",
    issuer: "Universidad / Evento",
    year: "2024",
    category: "Reconocimientos",
    summary:
      "Espacio listo para destacar un logro académico, hackathon o mención especial.",
    imageAlt: "Portada del reconocimiento académico editable",
    isTemplateData: true,
  },
  {
    id: "certificado-03",
    title: "Especialización Web editable",
    issuer: "Institución / Plataforma",
    year: "2024",
    category: "Certificados",
    summary:
      "Espacio listo para mostrar tu constancia con enlace directo al PDF completo.",
    imageAlt: "Portada de la especialización web editable",
    isTemplateData: true,
  },
  {
    id: "reconocimiento-02",
    title: "Participación destacada",
    issuer: "Organización / Comunidad",
    year: "2024",
    category: "Reconocimientos",
    summary:
      "Espacio listo para mostrar la portada de tu diploma o reconocimiento.",
    imageAlt: "Portada de la participación destacada editable",
    isTemplateData: true,
  },
  {
    id: "certificado-04",
    title: "Bases de Ingeniería editable",
    issuer: "Institución / Plataforma",
    year: "2023",
    category: "Certificados",
    summary:
      "Espacio listo para completar la esfera con la portada de tu certificado.",
    imageAlt: "Portada del certificado de bases de ingeniería editable",
    isTemplateData: true,
  },
] as const;
