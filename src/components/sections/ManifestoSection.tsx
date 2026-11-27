"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "Scroll systems, cursor effects, text reveals, page transitions, and WebGL scenes, refined on real client launches. Preview the moment you need, install it with one command, then tune it in your own repo. It’s not a black box. It’s not another UI kit. It’s real, inspectable code you own.";

export function ManifestoSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = containerRef.current?.querySelectorAll(".manifesto-word");
      if (!words) return;
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 55%",
            scrub: true,
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[70vh] items-center justify-center py-[10%] section-x"
    >
      <p className="max-w-4xl text-center font-display text-[clamp(1.35rem,2.4vw,2.15rem)] leading-[1.38] font-normal tracking-[-0.02em] text-white">
        {STATEMENT.split(" ").map((word, idx) => (
          <span key={idx} className="manifesto-word mr-[0.28em] inline-block">
            {word}
          </span>
        ))}
      </p>
    </section>
  );
}
