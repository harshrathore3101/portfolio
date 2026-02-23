"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const Scene = dynamic(() => import("./FloatingScene").then((mod) => mod.Scene), {
  ssr: false,
});

type MouseOffset = { x: number; y: number };

export function FloatingSceneWrapper({ mouseOffset = { x: 0, y: 0 } }: { mouseOffset?: MouseOffset }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <Suspense
        fallback={
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a14] via-[#0f0d1a] to-[#0a0812]" />
        }
      >
        <Canvas
          camera={{ position: [0, 0, 4], fov: 55 }}
          gl={{ alpha: true, antialias: true }}
          className="!absolute inset-0"
        >
          <Scene mouseOffset={mouseOffset} />
        </Canvas>
      </Suspense>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a14]/80 via-[#0f0d1a]/60 to-[#0a0812]/90 pointer-events-none" />
    </div>
  );
}
