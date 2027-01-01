"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DriftingSpiceFieldProps {
  sliceCount: number;
  sparkCount: number;
  reducedMotion: boolean;
}

interface SliceSeed {
  x: number;
  y: number;
  z: number;
  scale: number;
  speedY: number;
  driftX: number;
  rotX: number;
  rotY: number;
  rotSpeedX: number;
  rotSpeedZ: number;
  phase: number;
}

interface SparkSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  scale: number;
  phase: number;
  color: THREE.Color;
}

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function DriftingSpiceField({
  sliceCount,
  sparkCount,
  reducedMotion,
}: DriftingSpiceFieldProps) {
  const sliceGroupRefs = useRef<(THREE.Group | null)[]>([]);
  const sparkMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const slices = useMemo<SliceSeed[]>(() => {
    return Array.from({ length: sliceCount }, (_, i) => {
      const r1 = pseudoRandom(i + 1);
      const r2 = pseudoRandom(i + 41);
      const r3 = pseudoRandom(i + 83);
      const r4 = pseudoRandom(i + 131);
      return {
        x: (r1 - 0.5) * 14,
        y: (r2 - 0.5) * 10,
        z: -2.5 - r3 * 6.5,
        scale: 0.22 + r4 * 0.24,
        speedY: 0.14 + r3 * 0.18,
        driftX: (r1 - 0.5) * 0.22,
        rotX: r2 * Math.PI,
        rotY: r4 * Math.PI,
        rotSpeedX: (r3 - 0.5) * 0.45,
        rotSpeedZ: (r1 - 0.5) * 0.5,
        phase: r4 * Math.PI * 2,
      };
    });
  }, [sliceCount]);

  const sparks = useMemo<SparkSeed[]>(() => {
    const palette = [
      new THREE.Color("#2E9E3F"),
      new THREE.Color("#E04A32"),
      new THREE.Color("#F7F3E9"),
      new THREE.Color("#46C959"),
    ];
    return Array.from({ length: sparkCount }, (_, i) => {
      const r1 = pseudoRandom(i * 3 + 7);
      const r2 = pseudoRandom(i * 5 + 19);
      const r3 = pseudoRandom(i * 7 + 31);
      const r4 = pseudoRandom(i * 11 + 53);
      return {
        x: (r1 - 0.5) * 15,
        y: (r2 - 0.5) * 11,
        z: -1.5 - r3 * 7,
        speed: 0.18 + r4 * 0.34,
        scale: 0.022 + r3 * 0.036,
        phase: r1 * Math.PI * 2,
        color: palette[i % palette.length],
      };
    });
  }, [sparkCount]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const safeDelta = Math.min(delta, 0.05);

    // Animate drifting chilli slices
    for (let i = 0; i < slices.length; i++) {
      const ref = sliceGroupRefs.current[i];
      const s = slices[i];
      if (!ref) continue;

      ref.position.y += s.speedY * safeDelta;
      ref.position.x = s.x + Math.sin(t * 0.45 + s.phase) * 0.45 + s.driftX;
      if (ref.position.y > 5.8) {
        ref.position.y = -5.8;
      }
      ref.rotation.x += s.rotSpeedX * safeDelta;
      ref.rotation.z += s.rotSpeedZ * safeDelta;
    }

    // Animate instanced spice specks in a single draw call
    const instanced = sparkMeshRef.current;
    if (instanced && sparks.length > 0) {
      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i];
        const yOffset = ((sp.y + t * sp.speed + 5.5) % 11) - 5.5;
        const xOffset = sp.x + Math.cos(t * 0.6 + sp.phase) * 0.3;
        dummy.position.set(xOffset, yOffset, sp.z);
        const pulse = 0.8 + 0.3 * Math.sin(t * 2 + sp.phase);
        dummy.scale.setScalar(sp.scale * pulse);
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);
        instanced.setColorAt(i, sp.color);
      }
      instanced.instanceMatrix.needsUpdate = true;
      if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    }
  });

  if (reducedMotion || (sliceCount === 0 && sparkCount === 0)) {
    return null;
  }

  return (
    <group>
      {/* Drifting chilli cross-section rings */}
      {slices.map((s, i) => (
        <group
          key={i}
          ref={(el) => {
            sliceGroupRefs.current[i] = el;
          }}
          position={[s.x, s.y, s.z]}
          rotation={[s.rotX, s.rotY, 0]}
          scale={s.scale}
        >
          {/* Outer glossy green skin ring */}
          <mesh>
            <torusGeometry args={[0.42, 0.14, 10, 22]} />
            <meshPhysicalMaterial
              color="#2E9E3F"
              roughness={0.22}
              clearcoat={0.8}
              transparent
              opacity={0.78}
            />
          </mesh>
          {/* Inner pale pith ring */}
          <mesh>
            <torusGeometry args={[0.25, 0.06, 8, 16]} />
            <meshStandardMaterial color="#80D97B" roughness={0.55} transparent opacity={0.7} />
          </mesh>
          {/* Three small cream chilli seeds */}
          {[0, 2.1, 4.2].map((ang, k) => (
            <mesh key={k} position={[Math.cos(ang) * 0.13, Math.sin(ang) * 0.13, 0]}>
              <sphereGeometry args={[0.045, 6, 6]} />
              <meshStandardMaterial color="#F7F3E9" roughness={0.4} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Instanced spice particles (red chilli flakes, green herb flecks, cream salt crystals) */}
      {sparkCount > 0 && (
        <instancedMesh ref={sparkMeshRef} args={[undefined, undefined, sparkCount]}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshBasicMaterial transparent opacity={0.72} />
        </instancedMesh>
      )}
    </group>
  );
}
