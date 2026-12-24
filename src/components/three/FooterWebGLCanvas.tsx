"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FooterHorizon() {
  const meshRef = useRef<THREE.Group>(null);
  const prefersReduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const particles = useMemo(() => {
    const count = 180;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!meshRef.current || prefersReduced) return;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.03;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.05;
  });

  return (
    <group ref={meshRef} position={[2.2, 0.4, -2]}>
      <mesh rotation={[1.1, 0.2, 0]}>
        <torusGeometry args={[3.6, 0.012, 16, 140]} />
        <meshBasicMaterial color="#ff5f00" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[1.15, 0.25, 0.1]}>
        <torusGeometry args={[4.2, 0.008, 16, 140]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#ff5f00" size={0.025} transparent opacity={0.35} />
      </points>
    </group>
  );
}

export function FooterWebGLCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[-12vh] left-[3%] z-0 block h-[calc(100%+12vh)] w-full"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        className="size-full"
      >
        <FooterHorizon />
      </Canvas>
    </div>
  );
}
