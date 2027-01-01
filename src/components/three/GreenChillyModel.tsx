"use client";

import { useMemo } from "react";
import * as THREE from "three";

interface GreenChillyModelProps {
  tubularSegments?: number;
  radialSegments?: number;
  scale?: number;
}

/**
 * Builds a tapered, subtly ribbed curved chilli body BufferGeometry along a spline.
 */
function createChillyBodyGeometry(
  tubularSegments: number,
  radialSegments: number
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 1.32, 0.0),
    new THREE.Vector3(0.09, 0.78, 0.07),
    new THREE.Vector3(0.22, 0.14, 0.14),
    new THREE.Vector3(0.11, -0.58, 0.08),
    new THREE.Vector3(-0.18, -1.18, -0.08),
    new THREE.Vector3(-0.46, -1.56, -0.18),
  ]);

  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const vertex = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    // Smooth dome at calyx end (t=0), plump upper body, spicy tapered tip (t=1)
    let baseRadius: number;
    if (t < 0.08) {
      const capT = t / 0.08;
      baseRadius = 0.35 * Math.sin((capT * Math.PI) / 2);
    } else if (t < 0.24) {
      const shoulderT = (t - 0.08) / 0.16;
      baseRadius = 0.35 + 0.03 * Math.sin(shoulderT * Math.PI);
    } else {
      const taperT = (t - 0.24) / 0.76;
      baseRadius = Math.max(0.008, 0.35 * Math.pow(1 - taperT, 1.28));
    }

    for (let j = 0; j <= radialSegments; j++) {
      const v = j / radialSegments;
      const theta = v * Math.PI * 2;
      // Subtle 4-lobe organic chilli ribbing stronger near the top shoulder
      const ribStrength = 0.055 * (1 - t * 0.75);
      const r = baseRadius * (1 + ribStrength * Math.cos(theta * 4));

      const sin = Math.sin(theta);
      const cos = -Math.cos(theta);

      normal.x = cos * N.x + sin * B.x;
      normal.y = cos * N.y + sin * B.y;
      normal.z = cos * N.z + sin * B.z;
      normal.normalize();

      vertex.x = p.x + r * normal.x;
      vertex.y = p.y + r * normal.y;
      vertex.z = p.z + r * normal.z;

      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(t, v);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  return geometry;
}

function createStemGeometry(segments: number): THREE.BufferGeometry {
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 1.24, 0.0),
    new THREE.Vector3(-0.02, 1.48, -0.02),
    new THREE.Vector3(-0.1, 1.72, -0.06),
    new THREE.Vector3(-0.24, 1.88, -0.1),
  ]);
  return new THREE.TubeGeometry(stemCurve, segments, 0.062, 12, false);
}

export function GreenChillyModel({
  tubularSegments = 64,
  radialSegments = 24,
  scale = 1,
}: GreenChillyModelProps) {
  const bodyGeo = useMemo(
    () => createChillyBodyGeometry(tubularSegments, radialSegments),
    [tubularSegments, radialSegments]
  );

  const stemGeo = useMemo(
    () => createStemGeometry(Math.max(12, Math.floor(tubularSegments / 3))),
    [tubularSegments]
  );

  const sepalAngles = useMemo(() => [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5), []);

  return (
    <group scale={scale}>
      {/* Glossy fresh green chilli pod */}
      <mesh geometry={bodyGeo} castShadow={false} receiveShadow={false}>
        <meshPhysicalMaterial
          color="#2E9E3F"
          roughness={0.14}
          metalness={0.03}
          clearcoat={1.0}
          clearcoatRoughness={0.06}
          ior={1.46}
          reflectivity={0.92}
          emissive="#0d3113"
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Calyx collar */}
      <mesh position={[0, 1.24, 0]} rotation={[0.06, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.22, 0.14, 14]} />
        <meshStandardMaterial color="#1D6B2A" roughness={0.5} metalness={0.02} />
      </mesh>

      {/* 5-lobed calyx leaves hugging the shoulder */}
      {sepalAngles.map((angle, idx) => (
        <group key={idx} position={[0, 1.23, 0]} rotation={[0, angle, 0]}>
          <mesh position={[0.16, -0.04, 0]} rotation={[0, 0, -0.78]} scale={[0.45, 1.2, 0.8]}>
            <coneGeometry args={[0.11, 0.26, 6]} />
            <meshStandardMaterial color="#1F752D" roughness={0.48} />
          </mesh>
        </group>
      ))}

      {/* Curved organic stem */}
      <mesh geometry={stemGeo}>
        <meshStandardMaterial color="#257B33" roughness={0.55} metalness={0.02} />
      </mesh>

      {/* Stem tip cap */}
      <mesh position={[-0.24, 1.88, -0.1]}>
        <sphereGeometry args={[0.064, 10, 10]} />
        <meshStandardMaterial color="#348F41" roughness={0.6} />
      </mesh>
    </group>
  );
}
