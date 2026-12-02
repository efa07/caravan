"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.35,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const stack = ["Python", "Vue.js", "Flutter"];

  return (
    <main
      id="hero-v3"
      ref={sectionRef}
      className="relative flex min-h-[90svh] w-full flex-col justify-between overflow-x-clip pt-[22vh] pb-16 [@media(max-height:860px)]:pt-[18vh] [@media(max-height:860px)]:pb-10 [@media(max-height:700px)]:pt-[10vh] [@media(max-height:700px)]:pb-8 section-x"
    >
      {/* Main Hero Grid */}
      <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-8 [@media(max-height:700px)]:gap-6">
        <div className="lg:col-span-7">
          <h1
            onMouseEnter={() => setRevealed(true)}
            onMouseLeave={() => setRevealed(false)}
            className="hero-stagger font-display text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[1.08] font-normal tracking-[-0.035em] text-white"
          >
            <span
              className={`transition-colors duration-300 ${
                revealed ? "text-[#ff5f00]" : "text-white"
              }`}
            >
              Building the Future
            </span>{" "}
            <br className="hidden sm:block" />
            with Caravan <br className="hidden sm:block" />
            <span className="text-[#ff5f00]">Technology.</span>
          </h1>
        </div>

        <div className="hero-stagger flex flex-col items-start gap-7 lg:col-span-5 lg:pl-8">
          <p className="max-w-md text-sm leading-relaxed text-white/80 md:text-[15px]">
            We transform innovative ideas into powerful digital solutions.
            Your vision, our expertise.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#services"
              className="flex h-11 items-center gap-2.5 border border-white/25 bg-black/30 px-5 text-sm font-medium text-white transition-colors hover:border-white"
            >
              <span className="inline-block h-1.5 w-1.5 bg-white" />
              <span>Our Services</span>
            </a>
            <a
              href="mailto:info@arhotechnology.com"
              className="flex h-11 items-center gap-2.5 bg-[#ff5f00] px-5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#ff731f]"
            >
              <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
              <span>Let&apos;s Talk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Lower Hero Trust Strip & Easter Egg Hint */}
      <div className="mt-20 flex flex-col items-center gap-8 text-center [@media(max-height:860px)]:mt-10 [@media(max-height:700px)]:mt-6 [@media(max-height:700px)]:gap-4">
        <p className="text-xs tracking-wide text-white/45 uppercase">
          Built on the tools your team already trusts
        </p>

        <div className="w-full max-w-4xl overflow-hidden border-y border-white/10 py-4">
          <div className="animate-vault-marquee flex w-max items-center gap-12 whitespace-nowrap">
            {Array.from({ length: 8 }, () => stack)
              .flat()
              .map((item, idx) => (
              <span
                key={idx}
                className="font-mono-code text-sm tracking-wider text-white/60 transition-colors hover:text-[#ff5f00]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <p className="text-xs text-white/40 transition-colors">
          {revealed
            ? "You found it — building the future with Arho Technology."
            : "Psst, the first sentence is hiding something ."}
        </p>
      </div>
    </main>
  );
}
