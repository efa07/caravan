"use client";

import { Suspense, lazy } from "react";

import type { NeuformIsolatedEffectProps } from "../neuform-isolated/NeuformIsolatedEffects";
import type { OrbitalSphereBackgroundProps } from "../orbital-sphere/OrbitalSphereBackground";

const LogicCoreField = lazy(() =>
  import("../neuform-isolated/NeuformIsolatedEffects").then((module) => ({
    default: module.LogicCoreField,
  }))
);

const OrbitalSphereBackground = lazy(() =>
  import("../orbital-sphere/OrbitalSphereBackground").then((module) => ({
    default: module.OrbitalSphereBackground,
  }))
);

type LogicCoreVariantProps = NeuformIsolatedEffectProps & {
  variant: "logic-core";
};

type OrbitalSphereVariantProps = OrbitalSphereBackgroundProps & {
  variant: "orbital-sphere";
};

export type StructureFlowCollectionProps =
  | LogicCoreVariantProps
  | OrbitalSphereVariantProps;

const fallback = (
  <div className="threeui-background" style={{ background: "#050607" }} />
);

export function StructureFlowCollection(props: StructureFlowCollectionProps) {
  if (props.variant === "logic-core") {
    const { variant, ...rest } = props;
    return (
      <Suspense fallback={fallback}>
        <LogicCoreField {...rest} />
      </Suspense>
    );
  }

  if (props.variant === "orbital-sphere") {
    const { variant, ...rest } = props;
    return (
      <Suspense fallback={fallback}>
        <OrbitalSphereBackground {...rest} />
      </Suspense>
    );
  }

  return null;
}
