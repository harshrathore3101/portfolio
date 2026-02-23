"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

const BADGE_SCALE = 1.35;
const CARD_DEPTH = 0.18;

type BadgeProps = {
  position: [number, number, number];
  letters: string;
  bgColor: string;
  textColor: string;
};

// Badge with letters (uses troika Text)
function TechBadgeWithLetters({ position, letters, bgColor, textColor }: BadgeProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.9;
  });
  return (
    <Float speed={3} floatIntensity={0.25} rotationIntensity={0.35}>
      <group ref={ref} position={position}>
        <mesh position={[0, 0, -CARD_DEPTH / 2]}>
          <boxGeometry args={[BADGE_SCALE, BADGE_SCALE * 0.55, CARD_DEPTH]} />
          <meshStandardMaterial
            color={bgColor}
            metalness={0.35}
            roughness={0.25}
          />
        </mesh>
        <Text
          position={[0, 0, 0.02]}
          fontSize={0.38}
          color={textColor}
          anchorX="center"
          anchorY="middle"
          font="https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-700-normal.woff"
          characters={letters}
          maxWidth={BADGE_SCALE * 1.2}
        >
          {letters}
        </Text>
      </group>
    </Float>
  );
}

const techs: Array<{
  position: [number, number, number];
  letters: string;
  bgColor: string;
  textColor: string;
}> = [
  { position: [-2.6, 1.05, 0], letters: "JS", bgColor: "#F0DB4F", textColor: "#323330" },
  { position: [-0.9, 1.05, 0], letters: "TS", bgColor: "#3178C6", textColor: "#ffffff" },
  { position: [0.9, 1.05, 0], letters: "React", bgColor: "#61DBFB", textColor: "#000000" },
  { position: [2.6, 1.05, 0], letters: "Next", bgColor: "#111111", textColor: "#ffffff" },
  { position: [-2.6, 0, 0], letters: "Node", bgColor: "#68A063", textColor: "#ffffff" },
  { position: [-0.9, 0, 0], letters: "Ex", bgColor: "#0075C9", textColor: "#ffffff" },
  { position: [0.9, 0, 0], letters: "Mongo", bgColor: "#4DB33D", textColor: "#ffffff" },
  { position: [2.6, 0, 0], letters: "SQL", bgColor: "#00758F", textColor: "#F29111" },
  { position: [-1.8, -1.05, 0], letters: "HTML", bgColor: "#E34C26", textColor: "#ffffff" },
  { position: [0, -1.05, 0], letters: "CSS", bgColor: "#663399", textColor: "#ffffff" },
  { position: [1.8, -1.05, 0], letters: "MUI", bgColor: "#2196F3", textColor: "#ffffff" },
];

export function Skills3DScene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-3, 3, 2]} color="#6366f1" intensity={0.35} />
      <pointLight position={[3, -2, 2]} color="#a855f7" intensity={0.25} />
      {techs.map((t) => (
        <TechBadgeWithLetters
          key={t.letters}
          position={t.position}
          letters={t.letters}
          bgColor={t.bgColor}
          textColor={t.textColor}
        />
      ))}
    </>
  );
}
