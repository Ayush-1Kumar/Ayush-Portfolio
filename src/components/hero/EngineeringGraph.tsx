"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const nodes = [
  { id: "api", position: [0, 0.75, 0] as const, color: "#4ea2ff" },
  { id: "cloud", position: [-1.15, 0.12, 0.45] as const, color: "#7aa8ff" },
  { id: "db", position: [1.2, -0.08, 0.28] as const, color: "#67e8f9" },
  { id: "svc", position: [0.15, -0.82, -0.35] as const, color: "#93c5fd" },
  { id: "auth", position: [-0.72, -0.42, -0.48] as const, color: "#60a5fa" },
  { id: "queue", position: [0.78, 0.48, -0.42] as const, color: "#38bdf8" },
];

const edges: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 5],
  [1, 4],
  [2, 3],
  [3, 4],
  [1, 3],
  [2, 5],
];

function Particles() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const buffer = new Float32Array(80 * 3);
    for (let i = 0; i < 80; i += 1) {
      const seed = i + 1;
      buffer[i * 3] = ((seed * 37) % 100) / 100 * 6 - 3;
      buffer[i * 3 + 1] = ((seed * 53) % 100) / 100 * 4 - 2;
      buffer[i * 3 + 2] = ((seed * 71) % 100) / 100 * 4 - 2;
    }
    return buffer;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#4ea2ff" size={0.018} sizeAttenuation transparent opacity={0.55} />
    </points>
  );
}

function Graph() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const linePositions = useMemo(() => {
    const buffer = new Float32Array(edges.length * 6);
    edges.forEach((edge, index) => {
      const a = nodes[edge[0]];
      const b = nodes[edge[1]];
      if (!a || !b) return;
      buffer.set([...a.position, ...b.position], index * 6);
    });
    return buffer;
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.28, 0.045);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.16, 0.045);
    group.current.position.y = Math.sin(t * 0.7) * 0.06;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4ea2ff" transparent opacity={0.38} />
      </lineSegments>
      {nodes.map((node) => (
        <Float key={node.id} speed={1.1} rotationIntensity={0.15} floatIntensity={0.35}>
          <mesh position={node.position}>
            <sphereGeometry args={[0.085, 24, 24]} />
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.35} roughness={0.28} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function EngineeringGraph() {
  return (
    <>
      <color attach="background" args={["#07080b"]} />
      <fog attach="fog" args={["#07080b", 4.2, 9]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.4, 2.2, 3]} intensity={0.85} color="#dbeafe" />
      <pointLight position={[-2, 1.2, 1.5]} intensity={8} color="#4ea2ff" distance={8} />
      <Particles />
      <Graph />
    </>
  );
}
