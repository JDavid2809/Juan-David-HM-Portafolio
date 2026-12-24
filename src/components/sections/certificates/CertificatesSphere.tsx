"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import Image from "next/image";
import { Award, BadgeCheck } from "lucide-react";
import type { CertificateItem } from "@/config/certificates";

interface CertificatesSphereProps {
  items: readonly CertificateItem[];
  isActive: boolean;
  scrollSpinRef: RefObject<number>;
  onSelect: (item: CertificateItem) => void;
}

interface SphereNode {
  x: number;
  y: number;
  z: number;
  item: CertificateItem;
  key: string;
}

const MIN_NODES = 12;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function getSphereRadius(width: number, height: number) {
  const maxByWidth =
    width >= 1280
      ? 310
      : width >= 1024
        ? 265
        : width >= 640
          ? 210
          : Math.min(144, Math.floor(width * 0.36));
  const maxByHeight = Math.max(122, Math.floor(height * 0.37));
  return Math.min(maxByWidth, maxByHeight);
}

function round2(value: number) {
  return Number(value.toFixed(2));
}

function buildFibonacciSphere(items: readonly CertificateItem[]): SphereNode[] {
  const safeCount = Math.max(MIN_NODES, items.length);
  const nodes: SphereNode[] = [];

  for (let i = 0; i < safeCount; i += 1) {
    // Centered Fibonacci lattice avoids bunching at the north/south poles
    const y = 1 - ((i + 0.5) / safeCount) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN_ANGLE * i;

    nodes.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
      item: items[i % items.length],
      key: `${items[i % items.length].id}-${i}`,
    });
  }

  return nodes;
}

export function CertificatesSphere({
  items,
  isActive,
  scrollSpinRef,
  onSelect,
}: CertificatesSphereProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const radiusRef = useRef(265);

  const rotRef = useRef({ x: 0.14, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
  });

  const nodes = useMemo(() => buildFibonacciSphere(items), [items]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const syncRadius = () => {
      radiusRef.current = getSphereRadius(
        window.innerWidth,
        window.innerHeight
      );
    };
    syncRadius();

    const observer = new ResizeObserver(syncRadius);
    observer.observe(container);
    window.addEventListener("resize", syncRadius, { passive: true });

    const onPointerDown = (event: PointerEvent) => {
      dragRef.current.active = true;
      dragRef.current.moved = false;
      dragRef.current.startX = event.clientX;
      dragRef.current.startY = event.clientY;
      dragRef.current.lastX = event.clientX;
      dragRef.current.lastY = event.clientY;
      velRef.current.x = 0;
      velRef.current.y = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragRef.current.active) return;

      const dx = event.clientX - dragRef.current.lastX;
      const dy = event.clientY - dragRef.current.lastY;
      dragRef.current.lastX = event.clientX;
      dragRef.current.lastY = event.clientY;

      const totalDist = Math.hypot(
        event.clientX - dragRef.current.startX,
        event.clientY - dragRef.current.startY
      );
      if (totalDist > 6) {
        dragRef.current.moved = true;
      }

      const ryDelta = dx * 0.0055;
      const rxDelta = -dy * 0.0045;
      rotRef.current.y += ryDelta;
      rotRef.current.x = Math.max(
        -0.65,
        Math.min(0.65, rotRef.current.x + rxDelta)
      );
      velRef.current.y = ryDelta;
      velRef.current.x = rxDelta;
    };

    const onPointerUp = () => {
      dragRef.current.active = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncRadius);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    let disposed = false;

    const renderSphere = () => {
      const radius = radiusRef.current;
      const totalRotY = rotRef.current.y + scrollSpinRef.current;
      const totalRotX = rotRef.current.x;

      const cosY = Math.cos(totalRotY);
      const sinY = Math.sin(totalRotY);
      const cosX = Math.cos(totalRotX);
      const sinX = Math.sin(totalRotX);

      for (let i = 0; i < nodes.length; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const n = nodes[i];
        // Rotate around Y axis
        const x1 = n.x * cosY + n.z * sinY;
        const z1 = -n.x * sinY + n.z * cosY;
        // Rotate around X axis
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;

        const x = round2(x1 * radius);
        const y = round2(y2 * radius);
        const z = round2(z2 * radius);

        // True spherical tangent orientation (edge-on at silhouette rim)
        const yaw = round2(Math.atan2(x1, z2) * (180 / Math.PI));
        const pitch = round2(
          -Math.asin(Math.max(-1, Math.min(1, y2))) * (180 / Math.PI)
        );

        const opacity =
          z2 < 0
            ? round2(0.11 + (z2 + 1) * 0.14)
            : round2(Math.min(1, 0.32 + z2 * 0.85));

        el.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${yaw}deg) rotateX(${pitch}deg)`;
        el.style.opacity = String(opacity);
        el.style.zIndex = String(Math.round(((z2 + 1) / 2) * 50));
        el.style.pointerEvents = z2 > 0.1 ? "auto" : "none";
      }
    };

    renderSphere();

    if (!isActive) {
      return () => {
        disposed = true;
      };
    }

    const tick = () => {
      if (disposed) return;

      if (!dragRef.current.active) {
        rotRef.current.y += 0.0024 + velRef.current.y;
        rotRef.current.x = Math.max(
          -0.65,
          Math.min(0.65, rotRef.current.x + velRef.current.x)
        );
        velRef.current.y *= 0.93;
        velRef.current.x *= 0.93;
      }

      renderSphere();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [isActive, nodes, scrollSpinRef]);

  return (
    <div
      ref={containerRef}
      data-animation-active={isActive ? "true" : "false"}
      className="relative flex h-full w-full items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
      style={{ perspective: "1150px", transformStyle: "preserve-3d" }}
    >
      {nodes.map((node, idx) => {
        const Icon =
          node.item.category === "Reconocimientos" ? Award : BadgeCheck;

        return (
          <button
            key={node.key}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => {
              if (dragRef.current.moved) return;
              onSelect(node.item);
            }}
            aria-label={`Ver ${node.item.title}`}
            style={{ backfaceVisibility: "visible" }}
            className="group absolute left-1/2 top-1/2 h-[64px] w-[92px] sm:h-[82px] sm:w-[116px] lg:h-[98px] lg:w-[140px] overflow-hidden rounded-[2px] border-[1.5px] border-fg/85 dark:border-white/75 bg-bg shadow-[0_14px_30px_-14px_rgba(15,23,42,0.32)] dark:shadow-[0_16px_34px_-12px_rgba(0,0,0,0.8)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent will-change-transform transition-[border-color] duration-200 hover:border-accent"
          >
            {node.item.imageSrc ? (
              <Image
                src={node.item.imageSrc}
                alt={node.item.imageAlt}
                fill
                sizes="(max-width: 639px) 92px, (max-width: 1023px) 116px, 140px"
                draggable={false}
                className="object-cover select-none pointer-events-none"
              />
            ) : (
              <div className="relative flex h-full w-full flex-col justify-between p-2 sm:p-2.5 bg-gradient-to-br from-surface via-surface to-accent/15 dark:from-[#121926] dark:via-[#0D131C] dark:to-[#123342]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-accent/80"
                />
                <div className="flex items-center justify-between gap-1">
                  <Icon
                    className="size-3.5 text-accent-ink shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[8px] tabular-nums text-muted">
                    {node.item.year}
                  </span>
                </div>
                <p className="font-display font-bold uppercase text-[9px] sm:text-[10px] leading-[1.05] text-fg line-clamp-2">
                  {node.item.title}
                </p>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
