"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROWS = [
  {
    risk: "Unreliable Delivery",
    detail: "Rigorous testing and quality control processes for flawless delivery.",
    fix: "Quality Assured",
  },
  {
    risk: "Mining Regulations",
    detail: "Streamlined registration ensuring compliance with all regulatory standards.",
    fix: "Regulatory Compliance",
  },
  {
    risk: "Project Delays",
    detail: "Comprehensive management for large-scale projects ensuring timely delivery.",
    fix: "Project Management",
  },
  {
    risk: "Archive Security",
    detail: "Secure and efficient management of digital and physical archives.",
    fix: "Secure Archives",
  },
  {
    risk: "Tax Regulation",
    detail: "Accurate financial reporting and ensuring tax regulation adherence.",
    fix: "Tax Compliance",
  },
  {
    risk: "Scaling Demand",
    detail: "Scalable cloud infrastructure and deployment strategies for modern applications.",
    fix: "Cloud Solutions",
  },
  {
    risk: "Fragmented Platforms",
    detail: "Native and cross-platform mobile applications with exceptional user experiences.",
    fix: "Cross-Platform",
  },
];

export function RisksComparisonSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
      aria-labelledby="risks-heading"
      className="relative z-20 w-full overflow-hidden py-[7%] text-white section-x"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2
          id="risks-heading"
          className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.08] font-normal tracking-[-0.03em]"
        >
          Quality Software is <span className="text-[#ff5f00]">Harder</span>
          <br />
          Than it Looks
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/75">
          From mining license registration to construction project management,
          we are a trusted partner for regional leaders, delivering specialized
          digital infrastructure. We streamline complex processes and ensure
          compliance with all regulatory standards, so your organization can
          focus on growth and efficiency.
        </p>
      </div>

      <div className="risk-table mx-auto mt-20 max-w-6xl">
        <div className="mb-4 flex items-center justify-between px-4 font-mono-code text-[11px] tracking-[0.14em] text-white/65 uppercase">
          <span>The Challenges</span>
          <span>How Caravan Delivers</span>
        </div>

        <ul className="flex flex-col gap-3">
          {ROWS.map((row) => (
            <li
              key={row.risk}
              className="risk-row grid grid-cols-1 items-center gap-3 border border-white/10 bg-[#171717]/90 px-4 py-3.5 transition-colors hover:border-white/25 md:grid-cols-12"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="text-sm text-white/90">
                  <span className="sr-only">Challenge: </span>
                  {row.risk}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#111111] text-xs text-white/50"
                >
                  ✕
                </span>
              </div>

              <div className="font-mono-code text-sm leading-relaxed text-white/70 md:col-span-6 md:text-center">
                {row.detail}
              </div>

              <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                <span className="text-sm text-white/90">
                  <span className="sr-only">Caravan delivers: </span>
                  {row.fix}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#111111] text-xs text-[#ff5f00]"
                >
                  ✓
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
