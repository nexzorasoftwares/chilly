"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { GreenChillyModel } from "./GreenChillyModel";
import { DriftingSpiceField } from "./DriftingSpiceField";
import { useMotionProfile } from "@/hooks/useMotionProfile";
import { chilliMotionState } from "@/lib/chilliMotionState";

interface HeroAndStoryChilliProps {
  isMobile: boolean;
  reducedMotion: boolean;
  tubular: number;
  radial: number;
}

function HeroAndStoryChilli({
  isMobile,
  reducedMotion,
  tubular,
  radial,
}: HeroAndStoryChilliProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const smoothedPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reducedMotion, isMobile]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const safeDelta = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (reducedMotion) {
      const baseX = isMobile ? 0 : 1.9;
      const baseY = isMobile ? 0.55 : 0.05;
      const baseScale = isMobile ? 0.68 : 1.05;
      group.position.set(baseX, baseY, 0);
      group.rotation.set(0.18, -0.45, -0.28);
      group.scale.setScalar(chilliMotionState.pastStory > 0.4 ? 0.001 : baseScale);
      return;
    }

    // Smooth pointer tracking
    smoothedPointer.current.x = THREE.MathUtils.lerp(
      smoothedPointer.current.x,
      pointerRef.current.x,
      1 - Math.exp(-5.5 * safeDelta)
    );
    smoothedPointer.current.y = THREE.MathUtils.lerp(
      smoothedPointer.current.y,
      pointerRef.current.y,
      1 - Math.exp(-5.5 * safeDelta)
    );

    const sp = chilliMotionState.storyProgress; // 0..1 across Story
    const past = chilliMotionState.pastStory; // 0..1 after Story

    // S-curve path across the screen as user scrolls through Story
    const heroX = isMobile ? 0.0 : 1.95;
    const heroY = isMobile ? 0.48 : 0.05;

    let targetX = heroX;
    let targetY = heroY;
    let targetZ = isMobile ? -0.4 : 0.2;

    if (sp > 0) {
      // Smooth sine wave sweep: Right -> Left -> Right -> Center-Left
      const sweepAmplitude = isMobile ? 0.95 : 2.15;
      targetX = Math.cos(sp * Math.PI * 2.15) * sweepAmplitude;
      targetY = Math.sin(sp * Math.PI * 2) * (isMobile ? 0.28 : 0.36);
      targetZ = Math.sin(sp * Math.PI) * 0.45;
    }

    // Gentle float + mouse follow
    const floatY = Math.sin(t * 1.45) * 0.12;
    const floatX = Math.cos(t * 0.95) * 0.05;
    const mouseOffsetX = smoothedPointer.current.x * (isMobile ? 0.1 : 0.48);
    const mouseOffsetY = smoothedPointer.current.y * (isMobile ? 0.08 : 0.3);

    // Move gently offstage once user enters lower sections (Signature/Gallery/Reviews)
    const exitY = past * 3.8;
    const baseScale = isMobile ? 0.72 : 1.1;
    const targetScale = Math.max(0.001, baseScale * (1 - past * 0.95));

    group.position.x = THREE.MathUtils.lerp(
      group.position.x,
      targetX + floatX + mouseOffsetX,
      1 - Math.exp(-5 * safeDelta)
    );
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      targetY + floatY + mouseOffsetY + exitY,
      1 - Math.exp(-5 * safeDelta)
    );
    group.position.z = THREE.MathUtils.lerp(
      group.position.z,
      targetZ,
      1 - Math.exp(-5 * safeDelta)
    );

    // Continuous lively rotation + mouse tilt + scroll twist
    const targetRotX =
      0.16 +
      smoothedPointer.current.y * -0.35 +
      Math.sin(t * 0.8) * 0.08 +
      sp * 0.45;
    const targetRotY = t * 0.55 + smoothedPointer.current.x * 0.65 + sp * Math.PI * 2.4;
    const targetRotZ = -0.28 + Math.sin(sp * Math.PI * 2) * 0.32;

    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      targetRotX,
      1 - Math.exp(-5 * safeDelta)
    );
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      targetRotY,
      1 - Math.exp(-5 * safeDelta)
    );
    group.rotation.z = THREE.MathUtils.lerp(
      group.rotation.z,
      targetRotZ,
      1 - Math.exp(-5 * safeDelta)
    );

    const s = THREE.MathUtils.lerp(group.scale.x, targetScale, 1 - Math.exp(-6 * safeDelta));
    group.scale.setScalar(s);
    group.visible = s > 0.01;
  });

  return (
    <group ref={groupRef} position={[isMobile ? 0 : 1.95, isMobile ? 0.48 : 0.05, 0]}>
      <GreenChillyModel tubularSegments={tubular} radialSegments={radial} />
    </group>
  );
}

export default function ChilliStageCanvas() {
  const profile = useMotionProfile();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      <Canvas
        dpr={profile.dpr}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: !profile.isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        {/* Studio lighting for fresh glossy chilli highlights */}
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#fff7eb" />
        <directionalLight position={[-4, -2, 3]} intensity={1.1} color="#2E9E3F" />
        <pointLight position={[2.5, -2.5, 2]} intensity={1.6} color="#E04A32" distance={10} />

        {/* Local procedural studio reflections (no network HDR fetch) */}
        <Environment resolution={profile.isMobile ? 64 : 128}>
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#ffffff"
            position={[3, 4, 3]}
            scale={[4, 6, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#46C959"
            position={[-4, 1, 2]}
            scale={[3, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#E04A32"
            position={[0, -4, 2]}
            scale={[5, 2, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <HeroAndStoryChilli
          isMobile={profile.isMobile}
          reducedMotion={profile.reducedMotion}
          tubular={profile.chilliSegments.tubular}
          radial={profile.chilliSegments.radial}
        />

        <DriftingSpiceField
          sliceCount={profile.particleCounts.slices}
          sparkCount={profile.particleCounts.sparks}
          reducedMotion={profile.reducedMotion}
        />
      </Canvas>
    </div>
  );
}
