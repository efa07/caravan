"use client";

import { useState } from "react";

type Category = "Scroll" | "Cursor" | "Text" | "Transitions" | "WebGL";

interface EffectCard {
  title: string;
  description: string;
  accent: string;
  badge: string;
}

const EFFECTS_BY_CATEGORY: Record<Category, EffectCard[]> = {
  Scroll: [
    {
      title: "Horizontal Feature Reveal",
      description: "Vertical scroll turned into a panoramic gallery track.",
      accent: "from-fuchsia-500/30 via-[#ff5f00]/20 to-indigo-500/30",
      badge: "01 · Burj Khalifa",
    },
    {
      title: "Rotation Slider",
      description: "A pinned slider with 3D card rotation and caption reveals.",
      accent: "from-cyan-500/30 via-sky-500/20 to-[#ff5f00]/25",
      badge: "3D Pinned Track",
    },
    {
      title: "Parallax Slider",
      description: "A pinned gallery with clip-path reveals and image parallax.",
      accent: "from-orange-500/35 via-amber-500/20 to-violet-500/30",
      badge: "Clip-Path Parallax",
    },
    {
      title: "Ribbon Drift",
      description: "Image strips that drift at alternating speeds as you scroll.",
      accent: "from-white/15 via-[#ff5f00]/20 to-neutral-800/40",
      badge: "Gradient Ribbon Drift",
    },
  ],
  Cursor: [
    {
      title: "Magnetic CTA Cluster",
      description: "Spring-damped pointer attraction with sub-pixel return.",
      accent: "from-[#ff5f00]/35 via-rose-500/20 to-black",
      badge: "Pointer Physics",
    },
    {
      title: "Velocity Trail Gallery",
      description: "Image stamps spawn along cursor velocity vectors.",
      accent: "from-amber-400/30 via-[#ff5f00]/20 to-zinc-900",
      badge: "Trail System",
    },
    {
      title: "Spotlight Mask",
      description: "Radial shader mask revealing hidden layers under pointer.",
      accent: "from-sky-400/25 via-indigo-500/20 to-black",
      badge: "Mask Reveal",
    },
    {
      title: "Context Pill Cursor",
      description: "Adaptive cursor morphing into contextual action labels.",
      accent: "from-emerald-400/25 via-[#ff5f00]/20 to-black",
      badge: "Adaptive UI",
    },
  ],
  Text: [
    {
      title: "Split Line Mask Reveal",
      description: "Overflow-clipped line and word reveals synced to scroll.",
      accent: "from-white/20 via-[#ff5f00]/25 to-black",
      badge: "Typography",
    },
    {
      title: "Kinetic Scramble",
      description: "Deterministic glyph decoding on hover or viewport entry.",
      accent: "from-[#ff5f00]/35 via-orange-600/20 to-black",
      badge: "Mono Decode",
    },
    {
      title: "Scroll Opacity Scrub",
      description: "Word-by-word luminance ramp tied to Lenis scroll progress.",
      accent: "from-violet-500/25 via-[#ff5f00]/20 to-black",
      badge: "Scrubbed",
    },
    {
      title: "Variable Weight Wave",
      description: "Pointer-proximity optical weight interpolation across glyphs.",
      accent: "from-cyan-400/25 via-blue-600/20 to-black",
      badge: "Variable Font",
    },
  ],
  Transitions: [
    {
      title: "Shutter Grid Wipe",
      description: "Staggered geometric tiles bridging App Router navigations.",
      accent: "from-[#ff5f00]/40 via-neutral-900 to-black",
      badge: "Route Wipe",
    },
    {
      title: "Clip Curtain Overlay",
      description: "Bezier-eased SVG curtain reveal with scroll restoration.",
      accent: "from-amber-500/30 via-[#ff5f00]/20 to-black",
      badge: "Curtain",
    },
    {
      title: "Shared Element Morph",
      description: "Seamless FLIP geometry handoff between index and detail.",
      accent: "from-indigo-400/30 via-[#ff5f00]/20 to-black",
      badge: "FLIP Morph",
    },
    {
      title: "Pixel Dissolve",
      description: "WebGL threshold dissolve between outgoing and incoming views.",
      accent: "from-rose-500/30 via-[#ff5f00]/25 to-black",
      badge: "Shader Wipe",
    },
  ],
  WebGL: [
    {
      title: "Orbital Vault Rings",
      description: "Scroll-coupled 3D torus ribbons with pointer parallax.",
      accent: "from-[#ff5f00]/40 via-amber-500/20 to-black",
      badge: "Three.js / R3F",
    },
    {
      title: "Plane Wave Distortion",
      description: "Custom GLSL vertex displacement driven by scroll velocity.",
      accent: "from-cyan-500/30 via-[#ff5f00]/25 to-black",
      badge: "GLSL Shader",
    },
    {
      title: "Instanced Magnetic Grid",
      description: "High-FPS instanced 3D cubes responding to raycasted pointer.",
      accent: "from-violet-500/30 via-[#ff5f00]/20 to-black",
      badge: "InstancedMesh",
    },
    {
      title: "Fluid Gradient Mesh",
      description: "Simplex-noise color field with subtle grain & bloom.",
      accent: "from-orange-500/35 via-red-500/20 to-black",
      badge: "Noise Field",
    },
  ],
};

export function ExploreMomentsSection() {
  const [category, setCategory] = useState<Category>("Scroll");
  const categories: Category[] = ["Scroll", "Cursor", "Text", "Transitions", "WebGL"];

  return (
    <section
      id="explore"
      className="relative overflow-x-clip py-[10%] text-center text-white section-x"
    >
      <h2 className="mx-auto max-w-3xl font-display text-[clamp(2.2rem,4.5vw,4.1rem)] leading-[1.08] font-normal tracking-[-0.03em]">
        Explore the Moments Your <br className="hidden sm:block" />
        Website is <span className="text-[#ff5f00]">Missing.</span>
      </h2>

      {/* Category Tabs */}
      <div className="mx-auto mt-10 inline-flex flex-wrap items-center justify-center bg-[#323232]/85 p-1">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`cursor-pointer px-4 py-2 text-xs font-medium transition-colors md:text-sm ${
              category === cat
                ? "bg-white text-[#111111]"
                : "text-white/75 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 2x2 Showcase Cards */}
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-5 text-left md:grid-cols-2">
        {EFFECTS_BY_CATEGORY[category].map((card) => (
          <div
            key={card.title}
            className="group grid grid-cols-1 overflow-hidden border border-white/15 bg-[#111111]/90 transition-colors hover:border-[#ff5f00]/60 sm:grid-cols-12"
          >
            <div
              className={`relative flex min-h-[190px] items-center justify-center overflow-hidden bg-gradient-to-br ${card.accent} p-5 sm:col-span-6`}
            >
              <div className="relative z-10 border border-white/15 bg-black/55 px-3 py-1.5 font-mono-code text-[11px] text-white/85 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                {card.badge}
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.65))]" />
            </div>

            <div className="flex flex-col justify-between p-6 sm:col-span-6">
              <div>
                <h3 className="text-lg font-medium text-white">{card.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  {card.description}
                </p>
              </div>
              <a
                href="#pricing"
                className="mt-6 inline-block w-fit border-b border-white/40 pb-0.5 text-xs text-white transition-colors group-hover:border-[#ff5f00] group-hover:text-[#ff5f00]"
              >
                Explore
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
