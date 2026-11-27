"use client";

import {
  OrbitalSphereBackground,
  type OrbitalSphereBackgroundProps,
} from "../orbital-sphere/OrbitalSphereBackground";

export type StructureFlowCollectionProps =
  OrbitalSphereBackgroundProps & {
    variant: "orbital-sphere";
  };

export function StructureFlowCollection({
  variant,
  ...props
}: StructureFlowCollectionProps) {
  if (variant !== "orbital-sphere") return null;
  return <OrbitalSphereBackground {...props} />;
}
