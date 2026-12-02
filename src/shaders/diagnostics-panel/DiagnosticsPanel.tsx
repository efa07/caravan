"use client";

import { Suspense, lazy } from "react";

import type {
  DiagnosticsPanelVariant,
  NeuformBatchEffectProps,
} from "../neuform-isolated/NeuformBatchEffects";

const DiagnosticsPanelEffect = lazy(() =>
  import("../neuform-isolated/NeuformBatchEffects").then((module) => ({
    default: module.DiagnosticsPanel,
  }))
);

export type DiagnosticsPanelProps = NeuformBatchEffectProps & {
  variant?: DiagnosticsPanelVariant;
};

const fallback = (
  <div className="threeui-background" style={{ background: "#020804" }} />
);

export function DiagnosticsPanel(props: DiagnosticsPanelProps) {
  return (
    <Suspense fallback={fallback}>
      <DiagnosticsPanelEffect {...props} />
    </Suspense>
  );
}
