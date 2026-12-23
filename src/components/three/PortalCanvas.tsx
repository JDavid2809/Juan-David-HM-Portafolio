"use client";

import { useCallback, type RefObject } from "react";
import { Canvas, type RootState } from "@react-three/fiber";
import { PortalMesh } from "@/components/three/PortalMesh";
import type { PointerCoords } from "@/hooks/usePointerPosition";
import type { ThemeMode } from "@/providers/ThemeProvider";

interface PortalCanvasProps {
  pointerRef: RefObject<PointerCoords>;
  scrollProgressRef: RefObject<number>;
  theme: ThemeMode;
  isActive: boolean;
  onContextLost: () => void;
}

export default function PortalCanvas({
  pointerRef,
  scrollProgressRef,
  theme,
  isActive,
  onContextLost,
}: PortalCanvasProps) {
  const handleCreated = useCallback(
    ({ gl }: RootState) => {
      const dom = gl.domElement;
      const onLost = (event: Event) => {
        event.preventDefault();
        onContextLost();
      };
      dom.addEventListener("webglcontextlost", onLost, { once: true });
    },
    [onContextLost]
  );

  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={isActive ? "always" : "never"}
      camera={{ position: [0, 0, 3.2], fov: 42 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      onCreated={handleCreated}
      className="h-full w-full block"
      aria-hidden="true"
    >
      <PortalMesh
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        theme={theme}
      />
    </Canvas>
  );
}
