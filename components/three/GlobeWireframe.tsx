"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WireframeMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const innerIcoRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouseCurrent = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Smooth mouse lerp
    mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * 0.035;
    mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * 0.035;

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.04 + mouseCurrent.current.x * 0.28;
      groupRef.current.rotation.x = Math.sin(t * 0.025) * 0.09 + mouseCurrent.current.y * 0.18;
      groupRef.current.position.y = Math.sin(t * 0.22) * 0.2;
    }

    if (icoRef.current) {
      // Breathing scale
      const breathe = 1 + Math.sin(t * 0.85) * 0.04;
      icoRef.current.scale.setScalar(breathe);
      icoRef.current.rotation.y = t * 0.07;
      icoRef.current.rotation.x = t * 0.04;
    }

    if (innerIcoRef.current) {
      // Counter-rotate inner shape
      innerIcoRef.current.rotation.y = -t * 0.06;
      innerIcoRef.current.rotation.z = t * 0.04;
    }

    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.045;
      torusRef.current.rotation.z = t * 0.022;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer icosahedron — breathing, rotating */}
      <mesh ref={icoRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshBasicMaterial color="#4F46E5" wireframe transparent opacity={0.32} />
      </mesh>

      {/* Inner icosahedron — counter-rotating, violet */}
      <mesh ref={innerIcoRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial color="#7C3AED" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Primary torus ring */}
      <mesh ref={torusRef} position={[0, 0, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.8, 0.022, 8, 64]} />
        <meshBasicMaterial color="#4F46E5" transparent opacity={0.22} />
      </mesh>

      {/* Secondary torus — different axis */}
      <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 3, Math.PI / 4]}>
        <torusGeometry args={[3.5, 0.015, 6, 80]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.09} />
      </mesh>

      {/* Outer wide torus — very faint */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 10, 0, Math.PI / 5]}>
        <torusGeometry args={[4.2, 0.01, 6, 96]} />
        <meshBasicMaterial color="#4F46E5" transparent opacity={0.06} />
      </mesh>

      {/* Floating octahedron accents */}
      <mesh position={[2.6, 1.2, -1]} scale={0.5}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#4F46E5" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh position={[-2.1, -1.1, 1]} scale={0.35}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#7C3AED" wireframe transparent opacity={0.2} />
      </mesh>
      <mesh position={[-1.6, 2.1, -0.8]} scale={0.28}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#4F46E5" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

export function GlobeWireframe() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      style={{ position: "absolute", inset: 0, opacity: 0.25, pointerEvents: "none" }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.5} />
      <WireframeMesh />
    </Canvas>
  );
}
