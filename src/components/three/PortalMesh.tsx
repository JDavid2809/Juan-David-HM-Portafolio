"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  PORTAL_FRAGMENT_SHADER,
  PORTAL_VERTEX_SHADER,
} from "@/components/three/shaders/portalShader";
import type { PointerCoords } from "@/hooks/usePointerPosition";
import type { ThemeMode } from "@/providers/ThemeProvider";

interface PortalMeshProps {
  pointerRef: RefObject<PointerCoords>;
  scrollProgressRef: RefObject<number>;
  theme: ThemeMode;
}

export function PortalMesh({
  pointerRef,
  scrollProgressRef,
  theme,
}: PortalMeshProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const timeRef = useRef(0);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uLight: { value: theme === "light" ? 1 : 0 },
    }),
    // Intentional: uniforms object must remain stable for the lifetime of the ShaderMaterial.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    const material = materialRef.current;
    return () => {
      material?.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const clampedDelta = Math.min(delta, 0.05);
    timeRef.current += clampedDelta;

    const u = mat.uniforms;
    u.uTime.value = timeRef.current;

    const ptr = pointerRef.current;
    u.uPointer.value.x = THREE.MathUtils.lerp(u.uPointer.value.x, ptr.x, 0.08);
    u.uPointer.value.y = THREE.MathUtils.lerp(u.uPointer.value.y, ptr.y, 0.08);

    const targetScroll = scrollProgressRef.current;
    u.uScroll.value = THREE.MathUtils.lerp(u.uScroll.value, targetScroll, 0.12);

    const targetLight = theme === "light" ? 1 : 0;
    u.uLight.value = THREE.MathUtils.lerp(u.uLight.value, targetLight, 0.09);
  });

  // Slight overscan keeps displaced plane edges outside the viewport at all times.
  const planeWidth = viewport.width * 1.18;
  const planeHeight = viewport.height * 1.18;

  return (
    <mesh>
      <planeGeometry args={[planeWidth, planeHeight, 56, 40]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={PORTAL_VERTEX_SHADER}
        fragmentShader={PORTAL_FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}
