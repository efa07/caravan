"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShowcaseWebGLCanvas,
  type ShowcaseTab,
} from "../three/ShowcaseWebGLCanvas";

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { id: "block-effects", label: "180+ effects" },
  { id: "block-code", label: "Code you own" },
  { id: "block-tune", label: "Tune everything" },
];

const EASINGS: Record<string, string> = {
  Expo: "expo.out",
  Smooth: "power2.out",
  Back: "back.out(1.7)",
  Elastic: "elastic.out(1, 0.45)",
};

export function InteractiveShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tuneTextRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [tab, setTab] = useState<ShowcaseTab>("Scroll");
  const [hoveredCanvas, setHoveredCanvas] = useState(false);

  const [duration, setDuration] = useState(1.4);
  const [stagger, setStagger] = useState(0.06);
  const [easing, setEasing] = useState<keyof typeof EASINGS>("Expo");

  useEffect(() => {
    const ctx = gsap.context(() => {
      NAV_ITEMS.forEach((item, idx) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const replayTuneAnimation = () => {
    if (!tuneTextRef.current) return;
    const chars = tuneTextRef.current.querySelectorAll(".tune-char");
    gsap.killTweensOf(chars);
    gsap.fromTo(
      chars,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease: EASINGS[easing],
      }
    );
  };

  useEffect(() => {
    replayTuneAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, stagger, easing]);

  const tuneSentence = "Tune it until it feels right.";

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative isolate bg-[#f4f4f4] py-[7%] text-[#1d1d1d] section-x"
    >
      {/* Top Intro Header */}
      <div className="mb-20 grid grid-cols-1 gap-8 border-b border-black/10 pb-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="max-w-[200px] text-xs leading-relaxed text-[#555555]">
            Production-grade motion, without the production complexity.
          </p>
        </div>
        <div className="lg:col-span-8">
          <h2 className="font-display text-[clamp(2rem,4.3vw,3.85rem)] leading-[1.08] font-normal tracking-[-0.03em]">
            Built for Teams Where the <br className="hidden md:block" />
            Frontend <span className="text-[#ff5f00]">is the Brand.</span>
          </h2>
        </div>
      </div>

      {/* Sticky Left + Scrolling Right Showcase */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex flex-row gap-6 lg:sticky lg:top-[30vh] lg:flex-col lg:gap-3">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`font-display text-lg transition-colors duration-300 md:text-2xl lg:text-3xl ${
                  activeIndex === idx
                    ? "font-medium text-[#1d1d1d]"
                    : "text-[#c4c4c4] hover:text-[#777777]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-28 lg:col-span-8">
          {/* Block 1: 180+ effects */}
          <div id="block-effects" className="space-y-6">
            <div
              onMouseEnter={() => setHoveredCanvas(true)}
              onMouseLeave={() => setHoveredCanvas(false)}
              className="relative h-[380px] w-full overflow-hidden bg-[#111111] md:h-[460px]"
            >
              <ShowcaseWebGLCanvas activeTab={tab} hovered={hoveredCanvas} />

              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5">
                <div className="pointer-events-auto flex items-center gap-1 self-start border border-white/15 bg-black/60 p-1 backdrop-blur-sm">
                  {(["Scroll", "Cursor", "Text"] as ShowcaseTab[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`cursor-pointer px-3 py-1 text-xs transition-colors ${
                        tab === t
                          ? "bg-[#ff5f00] font-medium text-[#111111]"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="flex items-end justify-between">
                  <span className="text-xs font-medium text-white/90">
                    {tab === "Scroll"
                      ? "Scroll Distortion"
                      : tab === "Cursor"
                      ? "Magnetic Field"
                      : "Kinetic Geometry"}
                  </span>
                  <span className="font-mono-code text-[11px] text-white/45">
                    Interactive WebGL · Move Pointer
                  </span>
                </div>
              </div>
            </div>

            <div className="max-w-md space-y-2">
              <h3 className="text-xl font-medium text-[#1d1d1d]">
                Every moment, already built.
              </h3>
              <p className="text-sm leading-relaxed text-[#666666]">
                Scroll systems, cursor presence, text reveals, transitions,
                loaders and WebGL scenes. Preview exactly how each one behaves
                before it touches your project.
              </p>
            </div>
          </div>

          {/* Block 2: Code you own */}
          <div id="block-code" className="space-y-6">
            <div className="grid grid-cols-1 gap-px border border-black/15 bg-white/10 bg-[#111111] font-mono-code text-xs text-white md:grid-cols-2">
              {/* Terminal & File */}
              <div className="flex flex-col justify-between bg-[#111111] p-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/40">
                    <span className="h-2 w-2 rounded-full bg-[#ff5f00]" />
                    <span>amazing_project</span>
                  </div>
<p className="text-white/90">
                    <span className="text-[#ff5f00]">$</span> npx caravan add
                    split-canvas
                  </p>
                  <p className="text-emerald-400">
                    ✓ Configured components &amp; utils
                  </p>
                  <p className="pt-2 text-white/90">
                    <span className="text-[#ff5f00]">$</span> npx caravan add
                    split-canvas
                  </p>
                  <p className="text-emerald-400">
                    ✓ Installed 3 files into components/effects/split-canvas
                  </p>
                </div>

                <div className="mt-6 border border-white/10 bg-[#171717] p-3.5 text-[11px] text-white/75">
                  <div className="mb-2 border-b border-white/10 pb-1.5 text-white/45">
                    app/page.jsx
                  </div>
                  <pre className="overflow-x-auto leading-relaxed">
{`import SplitCanvas from "@/components/effects/split-canvas";

export default function Page() {
  return <SplitCanvas intensity={0.85} />;
}`}
                  </pre>
                </div>
              </div>

              {/* File Tree */}
              <div className="bg-[#141414] p-5">
                <div className="mb-4 border-b border-white/10 pb-2 text-white/50">
                  amazing_project / Components
                </div>
                <ul className="space-y-2 text-[11px]">
                  <li className="text-white/70">▸ app</li>
                  <li className="pl-4 text-white/50">page.jsx</li>
                  <li className="text-white/90">▾ components</li>
                  <li className="pl-4 text-white/90">▾ effects</li>
                  <li className="pl-8 text-[#ff5f00]">▾ split-canvas</li>
                  <li className="flex items-center justify-between pl-12 text-white/85">
                    <span>index.jsx</span>
                    <span className="text-emerald-400">+ Added</span>
                  </li>
                  <li className="flex items-center justify-between pl-12 text-white/85">
                    <span>SplitCanvasComp.jsx</span>
                    <span className="text-emerald-400">+ Added</span>
                  </li>
                  <li className="flex items-center justify-between pl-12 text-white/85">
                    <span>content.js</span>
                    <span className="text-emerald-400">+ Added</span>
                  </li>
                  <li className="pl-4 text-white/50">▸ ui</li>
                </ul>
              </div>
            </div>

            <div className="max-w-md space-y-2">
              <h3 className="text-xl font-medium text-[#1d1d1d]">
                One command. Real files.
              </h3>
              <p className="text-sm leading-relaxed text-[#666666]">
                The Caravan CLI adds only the effect you asked for and only the
                files it needs. No runtime dependency on us, no lock-in. Inspect
                it, change it, keep it.
              </p>
            </div>
          </div>

          {/* Block 3: Tune everything */}
          <div id="block-tune" className="space-y-6">
            <div className="grid grid-cols-1 border border-black/10 bg-[#eaeaea] md:grid-cols-12">
              {/* Live Animated Preview */}
              <div className="flex min-h-[260px] flex-col items-center justify-center border-b border-black/10 p-8 md:col-span-7 md:border-r md:border-b-0">
                <div
                  ref={tuneTextRef}
                  className="flex flex-wrap justify-center overflow-hidden text-center text-2xl font-normal tracking-tight text-[#1d1d1d] md:text-3xl"
                >
                  {tuneSentence.split("").map((ch, idx) => (
                    <span key={idx} className="tune-char inline-block">
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={replayTuneAnimation}
                  className="mt-6 cursor-pointer border border-black/20 px-3 py-1 text-xs text-[#444444] transition-colors hover:border-[#ff5f00] hover:text-[#ff5f00]"
                >
                  ↻ Replay
                </button>
              </div>

              {/* Controls */}
              <div className="flex flex-col justify-center gap-6 p-6 md:col-span-5">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-[#555555]">
                    <span>Duration</span>
                    <span className="font-mono-code text-[#1d1d1d]">
                      {duration.toFixed(2)}s
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.4}
                    step={0.05}
                    value={duration}
                    onChange={(e) => setDuration(parseFloat(e.target.value))}
                    className="vault-slider w-full"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-[#555555]">
                    <span>Stagger</span>
                    <span className="font-mono-code text-[#1d1d1d]">
                      {stagger.toFixed(3)}s
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.01}
                    max={0.12}
                    step={0.005}
                    value={stagger}
                    onChange={(e) => setStagger(parseFloat(e.target.value))}
                    className="vault-slider w-full"
                  />
                </div>

                <div className="space-y-2">
                  <span className="block text-xs text-[#555555]">Easing</span>
                  <div className="grid grid-cols-4 bg-[#c8c8c8] p-0.5 text-xs">
                    {(Object.keys(EASINGS) as Array<keyof typeof EASINGS>).map(
                      (eName) => (
                        <button
                          key={eName}
                          type="button"
                          onClick={() => setEasing(eName)}
                          className={`cursor-pointer py-1.5 transition-colors ${
                            easing === eName
                              ? "bg-white font-medium text-[#1d1d1d] shadow-xs"
                              : "text-white hover:text-[#1d1d1d]"
                          }`}
                        >
                          {eName}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            <p className="max-w-lg text-sm leading-relaxed text-[#666666]">
              Copy, layout, timing, easing, breakpoints, hover states, mobile
              fallbacks and reduced-motion behaviour are all yours to tune. Try
              it: drag the sliders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
