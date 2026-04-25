"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const ParticleField = dynamic(
  () =>
    import("@/components/three/ParticleField").then((m) => ({
      default: m.ParticleField,
    })),
  { ssr: false }
);

export function ParticleFieldLoader() {
  return (
    <Suspense fallback={null}>
      <ParticleField />
    </Suspense>
  );
}
