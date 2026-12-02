"use client";

import { Suspense, lazy } from "react";

import type { NeuformBatchEffectProps } from "../neuform-isolated/NeuformBatchEffects";

const ParticleDrift = lazy(() =>
  import("../neuform-isolated/NeuformBatchEffects").then((module) => ({
    default: module.ParticleDrift,
  }))
);

export type ConstellationFieldProps = NeuformBatchEffectProps & {
  variant: "particle-drift";
};

const fallback = (
  <div className="threeui-background" style={{ background: "#030509" }} />
);

export function ConstellationField({
  variant,
  ...props
}: ConstellationFieldProps) {
  if (variant !== "particle-drift") return null;
  return (
    <Suspense fallback={fallback}>
      <ParticleDrift {...props} />
    </Suspense>
  );
}
