"use client";

import { useCallback, useState, type RefObject } from "react";
import dynamic from "next/dynamic";
import { PortalErrorBoundary } from "@/components/hero/PortalErrorBoundary";
import { PortalStaticFallback } from "@/components/hero/PortalStaticFallback";
import { useDocumentVisible } from "@/hooks/useDocumentVisible";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { PointerCoords } from "@/hooks/usePointerPosition";
import { useTheme } from "@/providers/ThemeProvider";

const PortalCanvas = dynamic(
  () => import("@/components/three/PortalCanvas"),
  {
    ssr: false,
    loading: () => <PortalStaticFallback />,
  }
);

interface HeroPortalLoaderProps {
  pointerRef: RefObject<PointerCoords>;
  scrollProgressRef: RefObject<number>;
  isInViewport: boolean;
}

export function HeroPortalLoader({
  pointerRef,
  scrollProgressRef,
  isInViewport,
}: HeroPortalLoaderProps) {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const isTabVisible = useDocumentVisible();
  const [contextLost, setContextLost] = useState(false);

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  if (reducedMotion || contextLost) {
    return <PortalStaticFallback />;
  }

  const isActive = isInViewport && isTabVisible;

  return (
    <PortalErrorBoundary>
      <div
        className="h-full w-full"
        data-animation-active={isActive ? "true" : "false"}
      >
        <PortalCanvas
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          theme={theme}
          isActive={isActive}
          onContextLost={handleContextLost}
        />
      </div>
    </PortalErrorBoundary>
  );
}
