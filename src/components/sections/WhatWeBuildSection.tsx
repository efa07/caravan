"use client";

import { useState } from "react";

interface ServiceLayer {
  id: string;
  code: string;
  label: string;
  summary: string;
}

const SERVICE_LAYERS: ServiceLayer[] = [
  {
    id: "ai",
    code: "L4",
    label: "AI Solutions",
    summary: "Intelligent automation, LLM workflows, and predictive systems",
  },
  {
    id: "software",
    code: "L3",
    label: "Custom Software",
    summary: "Tailored web platforms, APIs, and enterprise architectures",
  },
  {
    id: "mobile",
    code: "L2",
    label: "Mobile Apps",
    summary: "Native-feel iOS and Android experiences built for scale",
  },
  {
    id: "cloud",
    code: "L1",
    label: "Cloud Infrastructure",
    summary: "Resilient deployment pipelines, security, and high availability",
  },
];

function IsometricStackGraphic({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  // Ordered top-to-bottom visually: L4 (top) -> L1 (bottom)
  const layerOffsets = [
    { id: "ai", y: 68, baseOpacity: 0.95 },
    { id: "software", y: 132, baseOpacity: 0.78 },
    { id: "mobile", y: 196, baseOpacity: 0.65 },
    { id: "cloud", y: 260, baseOpacity: 0.55 },
  ];

  return (
    <div className="relative flex h-full min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F12] p-6 shadow-2xl md:min-h-[500px] md:p-8">
      {/* Subtle dot-grid texture & faint radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_52%_48%,rgba(255,95,0,0.14),transparent_62%)]"
      />

      {/* Top status bar inside visual */}
      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-wider text-white/50 uppercase">
        <span className="flex items-center gap-2 font-mono-code">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f00]" />
          Architecture Stack
        </span>
        <span className="font-mono-code text-white/55">Interactive Layers</span>
      </div>

      {/* Scaled Isometric Wireframe Stack */}
      <div className="relative z-10 my-auto flex items-center justify-center py-4">
        <svg
          viewBox="0 0 555 390"
          className="h-auto w-full max-w-[490px] select-none"
          aria-hidden="true"
          focusable="false"
        >
          {/* Central vertical axis guide */}
          <line
            x1="210"
            y1="42"
            x2="210"
            y2="345"
            stroke="rgba(255, 95, 0, 0.25)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Render bottom-to-top so upper layers overlap lower layers cleanly */}
          {[...layerOffsets].reverse().map((layer, revIdx) => {
            const service = SERVICE_LAYERS.find((s) => s.id === layer.id)!;
            const isActive = activeId === layer.id;
            const cy = layer.y;
            const dx = 124;
            const dy = 52;
            const cx = 210;

            const topPoint = `${cx},${cy - dy}`;
            const rightPoint = `${cx + dx},${cy}`;
            const bottomPoint = `${cx},${cy + dy}`;
            const leftPoint = `${cx - dx},${cy}`;

            const strokeColor = isActive
              ? "#ff5f00"
              : `rgba(255, 255, 255, ${layer.baseOpacity * 0.65})`;
            const fillColor = isActive
              ? "rgba(255, 95, 0, 0.16)"
              : `rgba(255, 255, 255, ${0.03 + revIdx * 0.012})`;

            // Callout anchor on right edge of diamond
            const calloutStartX = cx + dx * 0.62;
            const calloutStartY = cy + dy * 0.38;
            const calloutEndX = 374;

            return (
              <g
                key={layer.id}
                onClick={() => onSelect(layer.id)}
                onMouseEnter={() => onSelect(layer.id)}
                className="cursor-pointer transition-all duration-300"
                style={{
                  transform: isActive ? "translateY(-4px)" : "translateY(0px)",
                  transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {/* Subtle extruded rim for depth */}
                <polygon
                  points={`${cx + dx},${cy} ${cx},${cy + dy} ${cx},${cy + dy + 8} ${cx + dx},${cy + 8}`}
                  fill={
                    isActive
                      ? "rgba(255, 95, 0, 0.22)"
                      : "rgba(255, 255, 255, 0.05)"
                  }
                />
                <polygon
                  points={`${cx - dx},${cy} ${cx},${cy + dy} ${cx},${cy + dy + 8} ${cx - dx},${cy + 8}`}
                  fill={
                    isActive
                      ? "rgba(255, 95, 0, 0.12)"
                      : "rgba(255, 255, 255, 0.03)"
                  }
                />

                {/* Main isometric diamond */}
                <polygon
                  points={`${topPoint} ${rightPoint} ${bottomPoint} ${leftPoint}`}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={isActive ? 1.8 : 1.15}
                />

                {/* Inner wireframe grid accent */}
                <line
                  x1={cx - dx * 0.5}
                  y1={cy - dy * 0.5}
                  x2={cx + dx * 0.5}
                  y2={cy + dy * 0.5}
                  stroke={
                    isActive
                      ? "rgba(255, 95, 0, 0.45)"
                      : "rgba(255, 255, 255, 0.12)"
                  }
                  strokeWidth="0.9"
                />
                <line
                  x1={cx + dx * 0.5}
                  y1={cy - dy * 0.5}
                  x2={cx - dx * 0.5}
                  y2={cy + dy * 0.5}
                  stroke={
                    isActive
                      ? "rgba(255, 95, 0, 0.45)"
                      : "rgba(255, 255, 255, 0.12)"
                  }
                  strokeWidth="0.9"
                />

                {/* Callout connector line + label */}
                <line
                  x1={calloutStartX}
                  y1={calloutStartY}
                  x2={calloutEndX}
                  y2={calloutStartY}
                  stroke={
                    isActive
                      ? "rgba(255, 95, 0, 0.8)"
                      : "rgba(255, 255, 255, 0.2)"
                  }
                  strokeWidth="1"
                />
                <circle
                  cx={calloutStartX}
                  cy={calloutStartY}
                  r={isActive ? 3.2 : 2.2}
                  fill={isActive ? "#ff5f00" : "rgba(255, 255, 255, 0.5)"}
                />
                <text
                  x={calloutEndX + 8}
                  y={calloutStartY + 4}
                  fill={isActive ? "#ffffff" : "rgba(255, 255, 255, 0.55)"}
                  fontSize="11.5"
                  fontWeight={isActive ? "600" : "400"}
                  fontFamily="var(--font-mono), monospace"
                >
                  {service.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom active layer readout */}
      <div className="relative z-10 flex flex-col gap-1.5 border-t border-white/10 pt-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <span className="shrink-0 font-mono-code text-[#ff5f00]">
          {SERVICE_LAYERS.find((s) => s.id === activeId)?.code} ·{" "}
          {SERVICE_LAYERS.find((s) => s.id === activeId)?.label}
        </span>
        <span className="text-white/70">
          {SERVICE_LAYERS.find((s) => s.id === activeId)?.summary}
        </span>
      </div>
    </div>
  );
}

export function WhatWeBuildSection() {
  const [activeId, setActiveId] = useState<string>("ai");

  return (
    <section
      id="block-code"
      className="relative flex min-h-svh items-center border-b border-black/10 bg-[#f4f4f4] py-20 text-[#1d1d1d] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          {/* Left Column: Copy, Scannable Service Pillars, Trust Signal & CTA */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 font-mono-code text-xs tracking-[0.2em] text-[#666666] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#ff5f00]" />
              02 / What we build
            </p>

            <h2 className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.9rem)] leading-[1.04] font-normal tracking-[-0.03em] text-[#1d1d1d]">
              What we build<span className="text-[#ff5f00]">.</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[#555555]">
              Caravan Technology engineers scalable digital products—from
              intelligent AI workflows to resilient cloud platforms built for
              real-world growth.
            </p>

            {/* Scannable interactive service rows */}
            <div className="mt-7 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {SERVICE_LAYERS.map((service) => {
                const isActive = activeId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveId(service.id)}
                    onClick={() => setActiveId(service.id)}
                    className={`group flex min-h-[48px] w-full cursor-pointer items-center justify-between border px-4 py-3 text-left transition-all duration-200 ${
                      isActive
                        ? "border-[#ff5f00] bg-white shadow-xs"
                        : "border-black/10 bg-white/60 hover:border-black/25 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono-code text-[11px] font-medium ${
                          isActive ? "text-[#ff5f00]" : "text-[#666666]"
                        }`}
                      >
                        {service.code}
                      </span>
                      <span className="text-sm font-medium text-[#1d1d1d]">
                        {service.label}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`text-xs transition-transform duration-200 ${
                        isActive
                          ? "translate-x-0 text-[#ff5f00]"
                          : "-translate-x-1 text-[#666666] group-hover:translate-x-0"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Client trust signal + CTA */}
            <div className="mt-8 flex flex-col gap-5 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-lg font-medium tracking-tight text-[#1d1d1d]">
                  30+ Clients
                </p>
                <p className="text-xs text-[#666666]">
                  Trusted across Ethiopia
                </p>
              </div>

              <a
                href="#explore"
                className="inline-flex h-11 w-fit items-center gap-2.5 bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#ff5f00] hover:text-[#111111]"
              >
                <span className="inline-block h-1.5 w-1.5 bg-[#ff5f00] transition-colors" />
                <span>See our work</span>
              </a>
            </div>
          </div>

          {/* Right Column: Deep Charcoal Isometric Architecture Graphic */}
          <div className="lg:col-span-7">
            <IsometricStackGraphic
              activeId={activeId}
              onSelect={setActiveId}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
