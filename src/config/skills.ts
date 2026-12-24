export type SkillLaneId = "frontend" | "backend" | "tools";

export interface SkillToolItem {
  id: string;
  name: string;
  role: string;
  logoSrc: string;
  /** True when the logo image already includes the brand wordmark text. */
  isWordmark?: boolean;
  /** Dark-mode color adaptation for dark monochrome or mixed-tone logos. */
  darkVariant?: "invert" | "invert-hue";
}

export interface SkillLane {
  id: SkillLaneId;
  label: string;
  direction: "left" | "right";
  durationSeconds: number;
  items: readonly SkillToolItem[];
}

export const SKILLS_HEADING = {
  lineOne: "MIS",
  lineTwo: "HERRAMIENTAS",
  subtitle:
    "Tecnologías que uso a diario para diseñar, construir y desplegar productos web rápidos y escalables.",
} as const;

export const SKILL_LANES: readonly SkillLane[] = [
  {
    id: "frontend",
    label: "Frontend",
    direction: "left",
    durationSeconds: 30,
    items: [
      {
        id: "react",
        name: "React",
        role: "Componentes modulares, composición limpia y estado predecible.",
        logoSrc: "/logos/react.webp",
      },
      {
        id: "nextjs",
        name: "Next.js",
        role: "App Router, renderizado híbrido y optimización de assets.",
        logoSrc: "/logos/nextjs.png",
        darkVariant: "invert",
      },
      {
        id: "angular",
        name: "Angular",
        role: "Aplicaciones web estructuradas con módulos y TypeScript.",
        logoSrc: "/logos/angular.png",
      },
      {
        id: "typescript",
        name: "TypeScript",
        role: "Contratos estrictos para escalar proyectos sin regresiones.",
        logoSrc: "/logos/ts.png",
      },
      {
        id: "javascript",
        name: "JavaScript",
        role: "Lógica asíncrona, APIs del navegador e interactividad moderna.",
        logoSrc: "/logos/js.png",
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        role: "Tokens semánticos claro/oscuro y layouts responsivos.",
        logoSrc: "/logos/tailwind.webp",
      },
      {
        id: "bootstrap",
        name: "Bootstrap",
        role: "Prototipado rápido y rejillas responsivas confiables.",
        logoSrc: "/logos/Bootstrap.webp",
      },
      {
        id: "gsap",
        name: "GSAP",
        role: "Timelines, ScrollTrigger y pinning fluido a 60 fps.",
        logoSrc: "/logos/gsap.png",
        isWordmark: true,
      },
      {
        id: "ionic",
        name: "Ionic",
        role: "Interfaces híbridas y experiencia móvil fluida sobre web.",
        logoSrc: "/logos/ionic.webp",
      },
      {
        id: "capacitor",
        name: "Capacitor",
        role: "Empaquetado nativo iOS/Android y acceso a APIs del dispositivo.",
        logoSrc: "/logos/capacitor.png",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    direction: "right",
    durationSeconds: 34,
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        role: "Servicios API, lógica de negocio y procesos del servidor.",
        logoSrc: "/logos/Nodejs.webp",
        isWordmark: true,
        darkVariant: "invert-hue",
      },
      {
        id: "express",
        name: "Express",
        role: "Rutas REST claras, middlewares y validación de peticiones.",
        logoSrc: "/logos/Expressjs.png",
        isWordmark: true,
        darkVariant: "invert",
      },
      {
        id: "nestjs",
        name: "NestJS",
        role: "Arquitectura backend modular y escalable en TypeScript.",
        logoSrc: "/logos/NestJS.svg",
      },
      {
        id: "laravel",
        name: "Laravel",
        role: "Desarrollo ágil de APIs, rutas y aplicaciones web MVC.",
        logoSrc: "/logos/Laravel.png",
      },
      {
        id: "php",
        name: "PHP",
        role: "Servicios del lado servidor e integración con bases SQL.",
        logoSrc: "/logos/php.webp",
        isWordmark: true,
      },
      {
        id: "python",
        name: "Python",
        role: "Automatizaciones, scripts y lógica de backend limpia.",
        logoSrc: "/logos/Python.webp",
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        role: "Modelado relacional, consultas eficientes e índices.",
        logoSrc: "/logos/postgreSQL.png",
      },
      {
        id: "mysql",
        name: "MySQL",
        role: "Persistencia estructurada, relaciones y mantenimiento de datos.",
        logoSrc: "/logos/Mysql.png",
        isWordmark: true,
      },
      {
        id: "prisma",
        name: "Prisma",
        role: "ORM tipado, migraciones ordenadas y consultas seguras.",
        logoSrc: "/logos/prisma.png",
        darkVariant: "invert",
      },
      {
        id: "socketio",
        name: "Socket.IO",
        role: "Comunicación bidireccional y notificaciones en tiempo real.",
        logoSrc: "/logos/socket.png",
        darkVariant: "invert",
      },
    ],
  },
  {
    id: "tools",
    label: "Otras herramientas",
    direction: "left",
    durationSeconds: 32,
    items: [
      {
        id: "git",
        name: "Git",
        role: "Control de versiones limpio, ramas ordenadas y trazabilidad.",
        logoSrc: "/logos/Git.webp",
      },
      {
        id: "github",
        name: "GitHub",
        role: "Colaboración, revisión de código y flujos de integración.",
        logoSrc: "/logos/github.png",
        darkVariant: "invert",
      },
      {
        id: "vercel",
        name: "Vercel",
        role: "Despliegues rápidos, previews por rama y edge optimization.",
        logoSrc: "/logos/vercel.svg",
        darkVariant: "invert",
      },
      {
        id: "figma",
        name: "Figma",
        role: "Sistemas visuales, prototipos y handoff preciso a código.",
        logoSrc: "/logos/figma.webp",
      },
      {
        id: "postman",
        name: "Postman",
        role: "Pruebas de endpoints, colecciones y validación de respuestas.",
        logoSrc: "/logos/postman.webp",
      },
      {
        id: "render",
        name: "Render",
        role: "Despliegue en la nube de APIs, servicios y entornos de producción.",
        logoSrc: "/logos/render.png",
        isWordmark: true,
        darkVariant: "invert",
      },
    ],
  },
] as const;
