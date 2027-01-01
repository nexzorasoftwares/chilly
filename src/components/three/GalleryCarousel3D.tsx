"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { GalleryItem } from "@/data/brand";
import { useMotionProfile } from "@/hooks/useMotionProfile";

interface GalleryCarousel3DProps {
  items: readonly GalleryItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  autoRotate: boolean;
}

interface CarouselRingProps {
  items: readonly GalleryItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  autoRotate: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

function CarouselCard({
  item,
  index,
  total,
  radius,
  isActive,
  onSelect,
}: {
  item: GalleryItem;
  index: number;
  total: number;
  radius: number;
  isActive: boolean;
  onSelect: (index: number) => void;
}) {
  const texture = useTexture(item.image);
  const meshGroupRef = useRef<THREE.Group>(null);

  const { angle, pos } = useMemo(() => {
    const a = (index / total) * Math.PI * 2;
    return {
      angle: a,
      pos: [Math.sin(a) * radius, 0, Math.cos(a) * radius] as [number, number, number],
    };
  }, [index, total, radius]);

  useFrame((_, delta) => {
    if (!meshGroupRef.current) return;
    const targetScale = isActive ? 1.09 : 0.94;
    const s = THREE.MathUtils.lerp(
      meshGroupRef.current.scale.x,
      targetScale,
      1 - Math.exp(-8 * Math.min(delta, 0.05))
    );
    meshGroupRef.current.scale.setScalar(s);
  });

  return (
    <group
      ref={meshGroupRef}
      position={pos}
      rotation={[0, angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
    >
      {/* Charcoal & green accent backing frame */}
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[2.16, 1.66, 0.06]} />
        <meshStandardMaterial
          color={isActive ? "#2E9E3F" : "#1D241F"}
          roughness={0.4}
          metalness={0.15}
        />
      </mesh>
      {/* Photo surface */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[2.04, 1.54]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function CarouselRing({
  items,
  activeIndex,
  onSelectIndex,
  autoRotate,
  isMobile,
  reducedMotion,
}: CarouselRingProps) {
  const ringRef = useRef<THREE.Group>(null);
  const dragOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const autoAngleRef = useRef(0);

  const radius = isMobile ? 2.5 : 3.25;
  const stepAngle = (Math.PI * 2) / items.length;

  useFrame((_, delta) => {
    const ring = ringRef.current;
    if (!ring) return;

    const safeDelta = Math.min(delta, 0.05);

    if (autoRotate && !reducedMotion && !isDraggingRef.current) {
      autoAngleRef.current += safeDelta * 0.22;
    } else {
      autoAngleRef.current = THREE.MathUtils.lerp(
        autoAngleRef.current,
        0,
        1 - Math.exp(-5 * safeDelta)
      );
    }

    const desiredY = -activeIndex * stepAngle + dragOffsetRef.current + (autoRotate && !reducedMotion ? autoAngleRef.current : 0);

    if (reducedMotion) {
      ring.rotation.y = -activeIndex * stepAngle;
      return;
    }

    ring.rotation.y = THREE.MathUtils.lerp(
      ring.rotation.y,
      desiredY,
      1 - Math.exp(-6.5 * safeDelta)
    );
  });

  return (
    <group
      onPointerDown={(e) => {
        if (reducedMotion) return;
        isDraggingRef.current = true;
        lastXRef.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (!isDraggingRef.current || reducedMotion) return;
        const dx = e.clientX - lastXRef.current;
        lastXRef.current = e.clientX;
        dragOffsetRef.current += dx * 0.006;
      }}
      onPointerUp={() => {
        if (!isDraggingRef.current) return;
        isDraggingRef.current = false;
        const snappedSteps = Math.round(dragOffsetRef.current / stepAngle);
        if (snappedSteps !== 0) {
          const next =
            (((activeIndex - snappedSteps) % items.length) + items.length) % items.length;
          onSelectIndex(next);
        }
        dragOffsetRef.current = 0;
      }}
      onPointerLeave={() => {
        if (isDraggingRef.current) {
          isDraggingRef.current = false;
          dragOffsetRef.current = 0;
        }
      }}
    >
      <group ref={ringRef} position={[0, 0, -0.4]}>
        {items.map((item, idx) => (
          <CarouselCard
            key={item.id}
            item={item}
            index={idx}
            total={items.length}
            radius={radius}
            isActive={idx === activeIndex}
            onSelect={onSelectIndex}
          />
        ))}
      </group>
    </group>
  );
}

export default function GalleryCarousel3D({
  items,
  activeIndex,
  onSelectIndex,
  autoRotate,
}: GalleryCarousel3DProps) {
  const profile = useMotionProfile();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[420px] lg:h-[470px]"
    >
      <Canvas
        dpr={profile.dpr}
        camera={{
          position: [0, 0.45, profile.isMobile ? 6.6 : 6.2],
          fov: profile.isMobile ? 48 : 42,
        }}
        gl={{ antialias: !profile.isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} color="#fff7eb" />
        <pointLight position={[-4, -2, 3]} intensity={0.9} color="#2E9E3F" />

        <Suspense fallback={null}>
          <CarouselRing
            items={items}
            activeIndex={activeIndex}
            onSelectIndex={onSelectIndex}
            autoRotate={autoRotate && !hovered}
            isMobile={profile.isMobile}
            reducedMotion={profile.reducedMotion}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
