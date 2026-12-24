"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "Founded in 2021, Caravan Technology has grown from a small startup to a trusted partner for businesses worldwide. Our mission is to leverage cutting-edge technology to solve real-world problems and drive digital transformation.";

export function ManifestoSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
