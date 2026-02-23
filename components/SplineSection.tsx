"use client";

import dynamic from "next/dynamic";

const Spline = dynamic(
  () => import("@splinetool/react-spline").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[60vh] min-h-[400px] w-full items-center justify-center rounded-2xl border border-white/10 bg-black/40">
        <span className="text-zinc-500">Loading 3D scene…</span>
      </div>
    ),
  }
);

export function SplineSection() {
  return (
    <section id="spline" className="relative z-10 border-t border-white/5 bg-[#0a0812]/80 py-12 backdrop-blur-sm md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/20">
          <div className="aspect-video w-full min-h-[400px] md:min-h-[500px] [&_canvas]:!h-full [&_canvas]:!w-full">
            <Spline scene="https://prod.spline.design/RsuUSjI2O6awArkt/scene.splinecode" />
          </div>
        </div>
      </div>
    </section>
  );
}
