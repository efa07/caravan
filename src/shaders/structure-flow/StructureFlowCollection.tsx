"use client";

import { Suspense, lazy } from "react";

import type { NeuformIsolatedEffectProps } from "../neuform-isolated/NeuformIsolatedEffects";

const LogicCoreField = lazy(() =>
  import("../neuform-isolated/NeuformIsolatedEffects").then((module) => ({
    default: module.LogicCoreField,
  }))
);

export type StructureFlowCollectionProps = NeuformIsolatedEffectProps & {
  variant: "logic-core";
};

const fallback = (
  <div className="threeui-background" style={{ background: "#050607" }} />
);

export function StructureFlowCollection({
  variant,
  ...props
}: StructureFlowCollectionProps) {
  if (variant !== "logic-core") return null;
  return (
    <Suspense fallback={fallback}>
      <LogicCoreField {...props} />
    </Suspense>
  );
}
