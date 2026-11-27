"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROWS = [
  {
    risk: "Dropped Frames",
    detail: "Precise timing and sequencing tuned against actual hardware*",
    fix: "Timing",
  },
  {
    risk: "Motion Noise",
    detail: "Motion that supports content, not distracts from it.",
    fix: "Restraint",
  },
  {
    risk: "Device Motion Off",
    detail: "Respects user preferences and accessibility out of the box.",
    fix: "Reduced-Motion",
  },
  {
    risk: "Jank & Layout Shift",
    detail: "No unexplained CLS, no jank, no dropped frames as standard.",
    fix: "Performance Budget",
  },
  {
    risk: "Hidden Bundle Size",
    detail: "Dependency-honest. Every effect pulls in only what's needed.",
    fix: "Dependency Clarity",
  },
  {
    risk: "Touch Devices",
    detail: "Responsive behavior built for touch and smaller screens.",
    fix: "Mobile Fallbacks",
  },
  {
    risk: "Memory Leaks",
    detail: "No leaks, no ghosts, no lingering listeners.",
    fix: "Cleanup On Unmount",
  },
];

export function RisksComparisonSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".risk-row", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".risk-table",
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full overflow-hidden py-[7%] text-white section-x"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.08] font-normal tracking-[-0.03em]">
          Good Motion is <span className="text-[#ff5f00]">Harder</span>
          <br />
          Than it Looks
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/75">
          Anyone can add a fade. What&apos;s hard is everything around it. Get
          timing, restraint, or performance wrong, and the moment meant to
          impress becomes the reason the site feels worse. Most teams see that
          risk and drop their ambitions to play it safe. And your interface ends
          up looking like everyone else&apos;s. Vault is engineered around that
          discipline by default, not as an afterthought.
        </p>
      </div>

      <div className="risk-table mx-auto mt-20 max-w-6xl">
        <div className="mb-4 flex items-center justify-between px-4 text-xs text-white/75">
          <span>The Risks</span>
          <span>What Vault Fixes</span>
        </div>

        <div className="space-y-3">
          {ROWS.map((row) => (
            <div
              key={row.risk}
              className="risk-row grid grid-cols-1 items-center gap-3 border border-white/10 bg-[#171717]/90 px-4 py-3.5 transition-colors hover:border-white/25 md:grid-cols-12"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="text-sm text-white/90">{row.risk}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#111111] text-xs text-red-500">
                  ✕
                </span>
              </div>

              <div className="font-mono-code text-xs text-white/60 md:col-span-6 md:text-center">
                {row.detail}
              </div>

              <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                <span className="text-sm text-white/90">{row.fix}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#111111] text-xs text-emerald-500">
                  ✓
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
