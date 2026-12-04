"use client";

import { CrtBackgroundScene } from "@/shaders/crt/CrtBackgroundScene";

const QA_METRICS = [
  { value: "99.9%", label: "Uptime Target", icon: "◆" },
  { value: "100%", label: "Peer Reviewed", icon: "◈" },
  { value: "24/7", label: "Monitoring & CI", icon: "▣" },
];

const QA_PILLARS = ["AUTOMATED TESTING", "CODE REVIEWS", "PERFORMANCE AUDITS"];

export function QualityAssuredSection() {
  return (
    <section
      id="block-tune"
      className="relative flex min-h-svh scroll-mt-24 items-center overflow-x-clip border-b border-black/10 bg-[#f4f4f4] py-16 text-[#1d1d1d] sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          {/* Left Visual Panel (2nd on mobile, 1st on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F12] shadow-2xl sm:aspect-[4/3] lg:aspect-auto lg:h-[520px] lg:min-h-[480px] lg:rounded-3xl">
              <div className="shader-frame pointer-events-none">
                <CrtBackgroundScene
                  variant="terminal"
                  speed={1.00}
                  typeSpeed={1.00}
                  motion={1.00}
                  hue={-109}
                  saturation={1.00}
                  brightness={1.00}
                  opacity={1.00}
                />
              </div>

              {/* Subtle corner labels */}
              <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-between font-mono-code text-[10px] tracking-wider text-white/55 uppercase sm:inset-x-6 sm:top-5 sm:text-[11px]">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f00]" />
                  QA Terminal
                </span>
                <span>All Checks Passing</span>
              </div>

              <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-center justify-between border-t border-white/10 pt-3 font-mono-code text-[10px] text-white/55 sm:inset-x-6 sm:bottom-5 sm:text-[11px]">
                <span>Unit · Integration · E2E</span>
                <span className="text-[#ff5f00]">03 / Verification</span>
              </div>
            </div>
          </div>

          {/* Right Content Column (1st on mobile, 2nd on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#777777] uppercase">
              <span className="h-px w-8 shrink-0 bg-[#ff5f00]" />
              03 / Quality Assured
            </p>

            <h3 className="mt-4 font-display text-3xl leading-[1.06] font-normal tracking-[-0.03em] text-[#1d1d1d] sm:mt-5 sm:text-4xl lg:text-5xl">
              Quality Assured<span className="text-[#ff5f00]">.</span>
            </h3>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#555555] sm:mt-5 sm:text-base">
              We prioritize &ldquo;Quality Assured&rdquo; as a core pillar. Our
              team follows rigorous testing and quality control processes to
              ensure flawless delivery and high-performance software.
            </p>

            {/* Responsive Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#faq"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 text-sm font-medium text-white transition-all duration-200 hover:bg-[#ff5f00] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5f00] sm:w-auto"
              >
                <span>View QA Standards</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="mailto:info@caravantechnology.com"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-black/15 bg-white/85 px-6 text-sm font-medium text-[#1d1d1d] transition-all duration-200 hover:border-[#ff5f00] hover:text-[#ff5f00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5f00] sm:w-auto"
              >
                <span>Start a Project</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* Responsive 3-Column Metrics Row */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-9 sm:grid-cols-3 sm:gap-4">
              {QA_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-black/10 bg-white/85 p-3.5 transition-colors hover:border-[#ff5f00]/50 sm:p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-medium tracking-tight text-[#1d1d1d] sm:text-2xl">
                      {metric.value}
                    </span>
                    <span className="text-xs text-[#ff5f00]" aria-hidden="true">
                      {metric.icon}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#666666]">{metric.label}</p>
                </div>
              ))}
            </div>

            {/* QA Pillar Pill Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6">
              {QA_PILLARS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-black/10 bg-black/[0.04] px-3 py-1 font-mono-code text-[11px] tracking-wider text-[#444444]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
