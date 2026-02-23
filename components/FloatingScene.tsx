"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function FloatingCube({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.2;
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1}>
      <mesh ref={ref} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function FloatingSphere({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
      <mesh ref={ref} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.3} />
      </mesh>
    </Float>
  );
}

function FloatingTorus({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.25;
      ref.current.rotation.y = state.clock.elapsedTime * 0.35;
    }
  });
  return (
    <Float speed={2.2} rotationIntensity={0.5} floatIntensity={0.6}>
      <mesh ref={ref} position={position}>
        <torusGeometry args={[0.4, 0.15, 16, 32]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function GlowOrb({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1} floatIntensity={0.5}>
      <mesh position={position}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.6}
          metalness={0.2}
          roughness={0.4}
        />
      </mesh>
    </Float>
  );
}

const MOUSE_STRENGTH = 0.35; // how much the 3D group moves in world units

export function Scene({ mouseOffset = { x: 0, y: 0 } }: { mouseOffset?: { x: number; y: number } }) {
  const x = (mouseOffset?.x ?? 0) * MOUSE_STRENGTH;
  const y = -(mouseOffset?.y ?? 0) * MOUSE_STRENGTH; // Three.js Y is up
  return (
    <group position={[x, y, 0]}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <pointLight position={[-10, -10, -5]} color="#6366f1" intensity={0.8} />
      <pointLight position={[10, -5, 5]} color="#a855f7" intensity={0.5} />
      <FloatingCube position={[-2.5, 0.5, -2]} color="#6366f1" scale={0.8} />
      <FloatingCube position={[2.2, -0.3, -1.5]} color="#06b6d4" scale={0.6} />
      <FloatingSphere position={[-1.2, 1.2, -2]} color="#a855f7" />
      <FloatingSphere position={[1.5, -0.8, -2.5]} color="#22d3ee" />
      <FloatingTorus position={[0, 0.8, -2.2]} color="#818cf8" />
      <FloatingTorus position={[-2, -0.6, -1.8]} color="#c084fc" />
      <GlowOrb position={[2.5, 0.2, -2]} />
      <GlowOrb position={[-0.5, -1, -2.3]} />
    </group>
  );
}
