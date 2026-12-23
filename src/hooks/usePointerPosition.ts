"use client";

import { useEffect, useRef, type RefObject } from "react";

export interface PointerCoords {
  x: number;
  y: number;
  active: boolean;
}

export function usePointerPosition<T extends HTMLElement>(
  targetRef: RefObject<T | null>
): RefObject<PointerCoords> {
  const coordsRef = useRef<PointerCoords>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const node = targetRef.current;
    if (!node) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = node.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      coordsRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      coordsRef.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      coordsRef.current.active = true;
    };

    const handleLeave = () => {
      coordsRef.current.x = 0;
      coordsRef.current.y = 0;
      coordsRef.current.active = false;
    };

    node.addEventListener("pointermove", handleMove, { passive: true });
    node.addEventListener("pointerleave", handleLeave, { passive: true });

    return () => {
      node.removeEventListener("pointermove", handleMove);
      node.removeEventListener("pointerleave", handleLeave);
    };
  }, [targetRef]);

  return coordsRef;
}
