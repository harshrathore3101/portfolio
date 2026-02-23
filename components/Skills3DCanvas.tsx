"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const Skills3DScene = dynamic(
  () => import("./Skills3DScene").then((mod) => mod.Skills3DScene),
  { ssr: false }
);

export function Skills3DCanvas() {
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 md:h-[380px]">
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center text-zinc-500">
            Loading 3D…
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 0, 7], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
          className="!absolute inset-0"
        >
          <Skills3DScene />
        </Canvas>
      </Suspense>
    </div>
  );
}
