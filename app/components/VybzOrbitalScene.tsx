"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import type { Group, Mesh } from "three";

function Core() {
  const mesh = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.18;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.28} floatIntensity={0.5}>
      <mesh ref={mesh} scale={1.48}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial
          color="#ff5128"
          roughness={0.22}
          metalness={0.72}
          distort={0.34}
          speed={1.7}
        />
      </mesh>
    </Float>
  );
}

function Orbit({ radius, rotation, speed }: { radius: number; rotation: [number, number, number]; speed: number }) {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * speed;
  });

  return (
    <group ref={group} rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, 0.009, 8, 180]} />
        <meshBasicMaterial color="#f4eee5" transparent opacity={0.42} />
      </mesh>
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color="#ff5128" />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.85} />
      <pointLight position={[4, 3, 5]} intensity={22} color="#ff6a3d" />
      <pointLight position={[-4, -2, -3]} intensity={12} color="#f4eee5" />
      <Core />
      <Orbit radius={2.1} rotation={[0.7, 0.3, 0.2]} speed={0.16} />
      <Orbit radius={2.55} rotation={[1.1, 0.8, -0.5]} speed={-0.1} />
      <Sparkles count={70} scale={7} size={2.1} speed={0.22} color="#ffb18e" />
    </>
  );
}

export default function VybzOrbitalScene() {
  return (
    <div className="vybz-orbital-canvas" aria-label="Sculpture 3D abstraite VYBZ en mouvement" role="img">
      <Canvas camera={{ position: [0, 0, 6.4], fov: 38 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
