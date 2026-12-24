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
  /** Portada generada en public/Certificados/covers/. */
  imageSrc?: string;
  imageAlt: string;
  /** Archivo PDF original en public/Certificados/. */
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
    id: "practicas-digyto",
    title: "Prácticas Profesionales — Digyto Solutions",
    issuer: "Digyto Solutions S.A. de C.V. · UTTECAM",
    year: "2026",
    category: "Reconocimientos",
    summary:
      "Constancia de conclusión satisfactoria de prácticas profesionales (enero–abril 2026) como parte de la Ing. en Desarrollo y Gestión de Software.",
    imageSrc: "/Certificados/covers/practicas-digyto.png",
    imageAlt: "Constancia de prácticas profesionales en Digyto Solutions",
    pdfSrc: "/Certificados/Practicas%20profesionales_Digyto.pdf",
    isTemplateData: false,
  },
  {
    id: "desarrollo-ia-big-school",
    title: "Iniciación al Desarrollo con IA",
    issuer: "MoureDev · BIG school",
    year: "2026",
    category: "Certificados",
    summary:
      "Jornadas formativas «Desarrollo con IA: Programa con Agentes» impartidas por BIG school y Brais Moure (6 horas).",
    imageSrc: "/Certificados/covers/desarrollo-con-ia-big-school.png",
    imageAlt: "Certificado de iniciación al desarrollo con IA de BIG school",
    pdfSrc:
      "/Certificados/Certificado-Juan-David-Hernandez-Mendoza-Desarrollo-con-IA.pdf",
    isTemplateData: false,
  },
  {
    id: "prompting-responsable-santander",
    title: "Prompting Responsable: Maximiza la IA",
    issuer: "Santander Open Academy · Microsoft · Founderz",
    year: "2026",
    category: "Certificados",
    summary:
      "Certificado de finalización (8 horas, 2 módulos y autoevaluación) sobre prompting responsable y aplicación práctica de IA generativa.",
    imageSrc: "/Certificados/covers/prompting-responsable-santander.png",
    imageAlt: "Certificado de Prompting Responsable en Santander Open Academy",
    pdfSrc: "/Certificados/Prompting%20responsable%20maximiza%20la%20IA.pdf",
    isTemplateData: false,
  },
  {
    id: "claude-code-in-action",
    title: "Claude Code in Action",
    issuer: "Anthropic",
    year: "2025",
    category: "Certificados",
    summary:
      "Certificado oficial de Anthropic sobre flujos de ingeniería asistida con Claude Code en entornos reales de desarrollo.",
    imageSrc: "/Certificados/covers/claude-code-in-action.png",
    imageAlt: "Certificado Claude Code in Action emitido por Anthropic",
    pdfSrc: "/Certificados/Claude_code_in_action_Anthropic.pdf",
    credentialUrl: "https://verify.skilljar.com/c/njy8txaece3v",
    isTemplateData: false,
  },
  {
    id: "claude-code-101",
    title: "Claude Code 101",
    issuer: "Anthropic",
    year: "2025",
    category: "Certificados",
    summary:
      "Fundamentos prácticos de desarrollo asistido por agentes y automatización con Claude Code, emitido por Anthropic.",
    imageSrc: "/Certificados/covers/claude-code-101.png",
    imageAlt: "Certificado Claude Code 101 emitido por Anthropic",
    pdfSrc: "/Certificados/Claude_code_101_Anthropic.pdf",
    isTemplateData: false,
  },
  {
    id: "tercer-congreso-uttecam",
    title: "3er. Congreso Internacional de TI",
    issuer: "Universidad Tecnológica de Tecamachalco",
    year: "2025",
    category: "Reconocimientos",
    summary:
      "Reconocimiento por participación en el 3er. Congreso Internacional de Tecnologías de la Información e Innovación Digital (noviembre 2025).",
    imageSrc: "/Certificados/covers/3er-congreso-uttecam.png",
    imageAlt: "Reconocimiento del 3er Congreso Internacional de TI UTTECAM",
    pdfSrc: "/Certificados/3er.%20Congreso_UTTECAM.pdf",
    isTemplateData: false,
  },
  {
    id: "blockchain-road-to-web3",
    title: "Introducción a Web 3 y Blockchain",
    issuer: "Es Blockchain",
    year: "2025",
    category: "Certificados",
    summary:
      "Acreditación por la finalización exitosa del curso «Road to Web 3» llevado a cabo del 2 de abril al 2 de julio de 2025.",
    imageSrc: "/Certificados/covers/blockchain-road-to-web3.png",
    imageAlt: "Certificado de introducción a Web 3 y Blockchain",
    credentialUrl: "/Certificados/covers/blockchain-road-to-web3.png",
    isTemplateData: false,
  },
  {
    id: "road-to-web3-onchain",
    title: "Road to Web3 — Cohort 2 (On-Chain)",
    issuer: "Es Blockchain · Base Network",
    year: "2025",
    category: "Certificados",
    summary:
      "Certificación verificable on-chain en red Base (Token ID #10) emitida por Es Blockchain al completar Road to Web 3.",
    imageSrc: "/Certificados/covers/road-to-web3-cohort2-onchain.png",
    imageAlt: "Certificación on-chain Road to Web3 Cohort 2 en red Base",
    pdfSrc: "/Certificados/certification.pdf",
    isTemplateData: false,
  },
  {
    id: "santander-python",
    title: "Certificado de Python",
    issuer: "Santander Open Academy",
    year: "2025",
    category: "Certificados",
    summary:
      "Certificado de finalización del curso de Python (8 horas, 2 módulos y autoevaluación), concluido el 10 de junio de 2025.",
    imageSrc: "/Certificados/covers/santander-python.png",
    imageAlt: "Certificado de Python de Santander Open Academy",
    pdfSrc: "/Certificados/Certificado_Santander_Python.pdf",
    isTemplateData: false,
  },
  {
    id: "emprendimiento-juvenil-nemi",
    title: "Emprendimiento Juvenil",
    issuer: "Fundación NEMI A.C. · Promotora Social México",
    year: "2025",
    category: "Reconocimientos",
    summary:
      "Constancia por 20 horas de capacitación y 10 horas de asesoría en el programa de acompañamiento «Emprendimiento Juvenil» (enero–julio 2025).",
    imageSrc: "/Certificados/covers/emprendimiento-juvenil-nemi.png",
    imageAlt: "Constancia del programa Emprendimiento Juvenil de Fundación NEMI",
    pdfSrc: "/Certificados/JUAN%20DAVID%20HERNANDEZ%20MENDOZA_NEMI.pdf",
    isTemplateData: false,
  },
  {
    id: "segundo-congreso-uttecam",
    title: "II Congreso Internacional de TI",
    issuer: "Universidad Tecnológica de Tecamachalco",
    year: "2024",
    category: "Reconocimientos",
    summary:
      "Reconocimiento por participación en el II Congreso Internacional en Tecnologías de la Información e Innovación Digital (noviembre 2024).",
    imageSrc: "/Certificados/covers/2do-congreso-uttecam.png",
    imageAlt: "Reconocimiento del II Congreso Internacional de TI UTTECAM",
    pdfSrc: "/Certificados/2do.%20Congreso_UTTECAM.pdf",
    isTemplateData: false,
  },
  {
    id: "desarrollador-js-react",
    title: "Desarrollador de JavaScript (React)",
    issuer: "Fundación Carlos Slim · Capacítate para el Empleo",
    year: "2024",
    category: "Certificados",
    summary:
      "Curso completado al 100% con puntaje de 10 (94 horas) enfocado en desarrollo frontend moderno con JavaScript y React.",
    imageSrc: "/Certificados/covers/desarrollador-js-react-slim.png",
    imageAlt:
      "Certificado de Desarrollador de JavaScript y React de Fundación Carlos Slim",
    pdfSrc:
      "/Certificados/Certificado-Desarrollador%20de%20JavaScript%20(React).pdf",
    credentialUrl:
      "https://capacitateparaelempleo.org/verifica/d6309d74-a47a-4853-aab1-51976e55c818/91753d7c-06e5-4b8f-9434-7a33eb533575",
    isTemplateData: false,
  },
] as const;
