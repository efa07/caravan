"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    icon: "/icons/motion-identity.svg",
    title: "Motion identity, not decoration",
    body: "Every effect should reinforce attention, hierarchy, brand feel, or interaction feedback. If motion does not earn its place, it does not belong.",
  },
  {
    icon: "/icons/source-code.svg",
    title: "Source code you own",
    body: "Vault is built for people who want control. Every effect lands in your repo as real, inspectable code. No runtime dependency on us. No lock-in. Change anything, keep everything.",
  },
  {
    icon: "/icons/dependency-honest.svg",
    title: "Dependency-honest",
    body: "Effects use serious tools where they are needed: GSAP, Motion, Three.js, WebGL, Lenis, React, and Next.js. No surprise magic. No mystery layer.",
  },
  {
    icon: "/icons/agency-grade.svg",
    title: "Agency-grade creative frontend",
    body: "Vault is built from Hyperiux’s creative frontend discipline. These effects are refined on launches we actually shipped. Designed with reduced-motion, mobile, and cleanup considerations. Proven where it counts, not just in a sandbox.",
  },
  {
    icon: "/icons/free-entry.svg",
    title: "Free entry, clear upgrade",
    body: "Start with 70+ free effects. Upgrade to Pro when you need the full library, advanced systems, complete packs, and ongoing drops.",
  },
];

export function HorizontalCardsSection() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const trigger = triggerRef.current;
      if (!track || !trigger) return;

      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 140);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={triggerRef}
      className="relative z-20 w-full overflow-hidden py-16 text-white lg:flex lg:min-h-screen lg:items-center lg:py-0"
    >
      <div
        ref={trackRef}
        className="flex flex-col gap-6 px-[calc(var(--cvw)*4.5)] lg:flex-row lg:items-stretch lg:gap-8"
      >
        {CARDS.map((card) => (
          <article
            key={card.title}
            className="flex min-h-[380px] w-full shrink-0 flex-col justify-between border border-white/10 border-t-[3px] border-t-[#ff5f00] bg-[#111111]/95 p-8 backdrop-blur-sm transition-colors hover:border-white/25 lg:h-[460px] lg:w-[390px]"
          >
            <div>
              <div className="mb-8 h-10 w-10">
                <img
                  src={card.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
              </div>
              <h3 className="font-display text-2xl leading-snug font-normal tracking-tight text-white">
                {card.title}
              </h3>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-white/65">
              {card.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
