"use client";

import Image from "next/image";
import {
  Code2,
  Container,
  Database,
  HardDrive,
  Layers,
  MessageCircle,
  Share2,
  type LucideIcon,
} from "lucide-react";

interface LogoEntry {
  src: string;
  darkVariant?: "invert" | "invert-hue";
  wide?: boolean;
}

const TECH_LOGOS: Record<string, LogoEntry> = {
  react: { src: "/logos/react.webp" },
  typescript: { src: "/logos/ts.png" },
  javascript: { src: "/logos/js.png" },
  nextjs: { src: "/logos/nextjs.png", darkVariant: "invert" },
  "next.js": { src: "/logos/nextjs.png", darkVariant: "invert" },
  angular: { src: "/logos/angular.png" },
  "tailwind css": { src: "/logos/tailwind.webp" },
  bootstrap: { src: "/logos/Bootstrap.webp" },
  gsap: { src: "/logos/gsap.png", wide: true },
  ionic: { src: "/logos/ionic.webp" },
  capacitor: { src: "/logos/capacitor.png" },
  nestjs: { src: "/logos/NestJS.svg" },
  "node.js": {
    src: "/logos/Nodejs.webp",
    darkVariant: "invert-hue",
    wide: true,
  },
  express: { src: "/logos/Expressjs.png", darkVariant: "invert", wide: true },
  laravel: { src: "/logos/Laravel.png" },
  php: { src: "/logos/php.webp", wide: true },
  python: { src: "/logos/Python.webp" },
  postgresql: { src: "/logos/postgreSQL.png" },
  mysql: { src: "/logos/Mysql.png", wide: true },
  supabase: { src: "/logos/supabase.png" },
  prisma: { src: "/logos/prisma.png", darkVariant: "invert" },
  "socket.io": { src: "/logos/socket.png", darkVariant: "invert" },
  socket: { src: "/logos/socket.png", darkVariant: "invert" },
  render: { src: "/logos/render.png", darkVariant: "invert", wide: true },
  git: { src: "/logos/Git.webp" },
  github: { src: "/logos/github.png", darkVariant: "invert" },
  vercel: { src: "/logos/vercel.svg", darkVariant: "invert" },
  figma: { src: "/logos/figma.webp" },
  postman: { src: "/logos/postman.webp" },
};

const FALLBACK_ICONS: Record<string, LucideIcon> = {
  "payload cms": Layers,
  mongodb: Database,
  "dexie (indexeddb)": HardDrive,
  docker: Container,
  "whatsapp api": MessageCircle,
  "meta apis": Share2,
};

interface ProjectTechIconProps {
  name: string;
}

export function ProjectTechIcon({ name }: ProjectTechIconProps) {
  const key = name.trim().toLowerCase();
  const logo = TECH_LOGOS[key];
  const FallbackIcon = FALLBACK_ICONS[key] ?? Code2;

  const darkClass =
    logo?.darkVariant === "invert-hue"
      ? "dark:invert dark:hue-rotate-180"
      : logo?.darkVariant === "invert"
        ? "dark:invert"
        : "";

  return (
    <li className="list-none">
      <span
        tabIndex={0}
        role="img"
        aria-label={name}
        title={name}
        className={`group relative flex h-8 sm:h-9 items-center justify-center rounded-md transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
          logo?.wide ? "w-16 sm:w-[68px]" : "w-8 sm:w-9"
        }`}
      >
        {logo ? (
          <Image
            src={logo.src}
            alt=""
            fill
            sizes="68px"
            draggable={false}
            className={`object-contain select-none pointer-events-none ${darkClass}`}
          />
        ) : (
          <FallbackIcon
            className="size-6 text-accent-ink"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}

        {/* Subtle tooltip shown only on hover/focus */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-fg px-2 py-1 font-mono text-[10px] font-medium text-bg opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {name}
        </span>
      </span>
    </li>
  );
}
