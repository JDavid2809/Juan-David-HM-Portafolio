"use client";

import { useEffect, useRef } from "react";
import { useDocumentVisible } from "@/hooks/useDocumentVisible";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme } from "@/providers/ThemeProvider";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  pullFactor: number;
  tintMix: number;
}

function createParticles(width: number, height: number): Particle[] {
  const count = width >= 768 ? 68 : 34;
  const particles: Particle[] = [];

  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      radius: 0.9 + Math.random() * 1.1,
      baseAlpha: 0.18 + Math.random() * 0.24,
      pullFactor: 0.012 + Math.random() * 0.018,
      tintMix: Math.random(),
    });
  }

  return particles;
}

export function GlobalParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const themeRef = useRef<"dark" | "light">("dark");

  const { theme } = useTheme();
  const isTabVisible = useDocumentVisible();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse || reducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      pointerRef.current.x = (event.clientX / width) * 2 - 1;
      pointerRef.current.y = -((event.clientY / height) * 2 - 1);
      pointerRef.current.active = true;
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let disposed = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.max(1, Math.floor(rect.width));
      const nextH = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

      width = nextW;
      height = nextH;
      canvas.width = Math.floor(nextW * dpr);
      canvas.height = Math.floor(nextH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particlesRef.current.length === 0) {
        particlesRef.current = createParticles(nextW, nextH);
      } else {
        for (const p of particlesRef.current) {
          p.x = Math.min(Math.max(p.x, 0), nextW);
          p.y = Math.min(Math.max(p.y, 0), nextH);
        }
      }
    };

    const drawFrame = (animate: boolean) => {
      if (disposed) return;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === "dark";
      const baseRgb = isDark ? [148, 163, 184] : [71, 85, 105];
      const accentRgb = isDark ? [144, 224, 239] : [0, 150, 199];

      const ptr = pointerRef.current;
      const ptrX = (ptr.x + 1) * 0.5 * width;
      const ptrY = (-ptr.y + 1) * 0.5 * height;
      const influenceRadius = 175;

      const list = particlesRef.current;

      for (let i = 0; i < list.length; i += 1) {
        const p = list[i];
        let proximity = 0;

        if (animate) {
          p.x += p.vx;
          p.y += p.vy;

          if (ptr.active) {
            const dx = ptrX - p.x;
            const dy = ptrY - p.y;
            const dist = Math.hypot(dx, dy);

            if (dist < influenceRadius && dist > 1) {
              proximity = 1 - dist / influenceRadius;
              const pull = proximity * p.pullFactor;
              p.x += dx * pull;
              p.y += dy * pull;
            }
          }

          if (p.x < -8) p.x = width + 8;
          else if (p.x > width + 8) p.x = -8;
          if (p.y < -8) p.y = height + 8;
          else if (p.y > height + 8) p.y = -8;
        }

        const mix = Math.min(1, p.tintMix * 0.35 + proximity * 0.8);
        const r = Math.round(baseRgb[0] + (accentRgb[0] - baseRgb[0]) * mix);
        const g = Math.round(baseRgb[1] + (accentRgb[1] - baseRgb[1]) * mix);
        const b = Math.round(baseRgb[2] + (accentRgb[2] - baseRgb[2]) * mix);
        const alpha = Math.min(0.72, p.baseAlpha + proximity * 0.28);
        const radius = p.radius + proximity * 0.45;

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();

    const observer = new ResizeObserver(() => {
      resize();
      if (reducedMotion || !isTabVisible) {
        drawFrame(false);
      }
    });
    observer.observe(canvas);

    const shouldAnimate = isTabVisible && !reducedMotion;

    if (!shouldAnimate) {
      drawFrame(false);
      return () => {
        disposed = true;
        observer.disconnect();
      };
    }

    const tick = () => {
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [isTabVisible, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-animation-active={isTabVisible && !reducedMotion ? "true" : "false"}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full block"
    />
  );
}
