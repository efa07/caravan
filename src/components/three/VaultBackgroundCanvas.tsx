"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function OrbitalVaultRig() {
  const groupRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const scrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = max > 0 ? window.scrollY / max : 0;
    };
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const ringConfigs = useMemo(
    () => [
      { radius: 3.1, tube: 0.014, rot: [0.65, 0.25, 0.1], color: "#ff5f00", opacity: 0.42 },
      { radius: 3.45, tube: 0.01, rot: [0.68, 0.22, 0.14], color: "#ff8533", opacity: 0.26 },
      { radius: 3.85, tube: 0.012, rot: [0.62, 0.28, 0.08], color: "#ffffff", opacity: 0.14 },
      { radius: 4.25, tube: 0.008, rot: [0.7, 0.2, 0.18], color: "#ff5f00", opacity: 0.2 },
      { radius: 4.7, tube: 0.007, rot: [0.58, 0.32, 0.05], color: "#ffffff", opacity: 0.09 },
    ],
    []
  );

  const particlePositions = useMemo(() => {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3.5 + Math.random() * 5.5;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi) - 2;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const s = scrollRef.current;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetX = 1.6 - s * 2.4 + pointerRef.current.x * 0.22;
      const targetY = 0.2 - s * 0.8 + pointerRef.current.y * 0.18;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        Math.min(1, delta * 3)
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        Math.min(1, delta * 3)
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        s * Math.PI * 0.65,
        Math.min(1, delta * 2.5)
      );
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.06 + s * 1.4;
      ringsRef.current.rotation.x = Math.sin(t * 0.15) * 0.08 + s * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[1.6, 0.2, -1.5]}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.25}>
        <group ref={ringsRef}>
          {ringConfigs.map((cfg, i) => (
            <mesh
              key={i}
              rotation={cfg.rot as [number, number, number]}
            >
              <torusGeometry args={[cfg.radius, cfg.tube, 24, 160]} />
              <meshBasicMaterial
                color={cfg.color}
                transparent
                opacity={cfg.opacity}
              />
            </mesh>
          ))}
        </group>
      </Float>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ff7a29"
          size={0.025}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function VaultBackgroundCanvas() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh bg-[#111111]">
      <div className="bg-dot-grid absolute inset-0 opacity-85" />
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="absolute inset-0 block size-full"
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 3, 4]} intensity={1.5} color="#ff5f00" />
        <OrbitalVaultRig />
      </Canvas>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_32%,rgba(255,95,0,0.08),transparent_48%)]"
      />
    </div>
  );
}
