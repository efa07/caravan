"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type ShowcaseTab = "Scroll" | "Cursor" | "Text";

const distortionVertex = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uHover;
  uniform vec2 uPointer;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = distance(uv, uPointer * 0.5 + 0.5);
    float wave = sin(pos.x * 2.6 + uTime * 1.4) * cos(pos.y * 2.2 + uTime * 1.1);
    pos.z += wave * (0.18 + uHover * 0.25) + smoothstep(0.6, 0.0, dist) * 0.25 * uHover;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const distortionFragment = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uHover;

  void main() {
    vec2 uv = vUv;
    float gridX = smoothstep(0.96, 1.0, abs(sin(uv.x * 24.0 + uTime * 0.2)));
    float gridY = smoothstep(0.96, 1.0, abs(sin(uv.y * 16.0 - uTime * 0.15)));
    float glow = sin(uv.x * 3.14159) * sin(uv.y * 3.14159);
    vec3 base = vec3(0.06, 0.06, 0.065);
    vec3 orange = vec3(1.0, 0.372, 0.0);
    float band = smoothstep(0.2, 0.8, sin(uv.x * 4.0 - uTime * 0.9 + uv.y * 2.0) * 0.5 + 0.5);
    vec3 col = mix(base, orange * 0.32, band * glow * (0.45 + uHover * 0.45));
    col += orange * (gridX + gridY) * 0.18 * glow;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function ScrollDistortionMesh({ hovered }: { hovered: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uHover.value,
      hovered ? 1 : 0.25,
      Math.min(1, delta * 4)
    );
    matRef.current.uniforms.uPointer.value.lerp(state.pointer, 0.1);
  });

  return (
    <mesh rotation={[-0.18, 0.12, 0]}>
      <planeGeometry args={[5.4, 3.4, 48, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={distortionVertex}
        fragmentShader={distortionFragment}
        uniforms={uniforms}
      />
    </mesh>
  );
}

function CursorFieldMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const items = useMemo(() => {
    const arr: [number, number][] = [];
    for (let x = -4; x <= 4; x++) {
      for (let y = -2; y <= 2; y++) {
        arr.push([x * 0.55, y * 0.55]);
      }
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const px = state.pointer.x * 2.5;
    const py = state.pointer.y * 1.5;
    groupRef.current.children.forEach((child, idx) => {
      const [bx, by] = items[idx];
      const dx = px - bx;
      const dy = py - by;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const influence = Math.max(0, 1 - dist / 2.2);
      child.rotation.x = dy * 0.6 * influence + state.clock.elapsedTime * 0.25;
      child.rotation.y = dx * 0.6 * influence + state.clock.elapsedTime * 0.25;
      const s = 1 + influence * 0.65;
      child.scale.setScalar(s);
    });
  });

  return (
    <group ref={groupRef}>
      {items.map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0]}>
          <boxGeometry args={[0.18, 0.18, 0.18]} />
          <meshStandardMaterial
            color={i % 7 === 0 ? "#ff5f00" : "#262626"}
            emissive={i % 7 === 0 ? "#ff5f00" : "#000000"}
            emissiveIntensity={0.4}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

function KineticRingMesh() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.35 + state.pointer.x * 0.5;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.3 + state.pointer.y * 0.3;
  });

  return (
    <group ref={ref}>
      <mesh>
        <torusKnotGeometry args={[1.05, 0.24, 160, 24]} />
        <meshStandardMaterial
          color="#1a1a1a"
          emissive="#ff5f00"
          emissiveIntensity={0.22}
          roughness={0.2}
          metalness={0.85}
          wireframe={false}
        />
      </mesh>
      <mesh>
        <torusGeometry args={[1.85, 0.015, 16, 120]} />
        <meshBasicMaterial color="#ff5f00" transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

export function ShowcaseWebGLCanvas({
  activeTab,
  hovered,
}: {
  activeTab: ShowcaseTab;
  hovered: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.4], fov: 44 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="absolute inset-0 block size-full"
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-3, -2, 3]} intensity={2.2} color="#ff5f00" />
      {activeTab === "Scroll" && <ScrollDistortionMesh hovered={hovered} />}
      {activeTab === "Cursor" && <CursorFieldMesh />}
      {activeTab === "Text" && <KineticRingMesh />}
    </Canvas>
  );
}
