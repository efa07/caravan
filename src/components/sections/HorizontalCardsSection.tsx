"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    image: "/images/services/ai.png",
    title: "AI",
    body: "Advanced generative AI solutions for content creation, chatbots, and intelligent assistants tailored to your business needs.",
  },
  {
    image: "/images/services/web-development.png",
    title: "Custom Web Development",
    body: "Custom web applications built with modern frameworks and best practices for optimal performance.",
  },
  {
    image: "/images/services/mobile-apps.png",
    title: "Mobile Apps",
    body: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
  },
  {
    image: "/images/services/ui-ux-design.png",
    title: "UI/UX Design",
    body: "Beautiful, intuitive interfaces designed to engage users and drive conversions.",
  },
  {
    image: "/images/services/cloud-solutions.png",
    title: "Cloud Solutions",
    body: "Scalable cloud infrastructure and deployment strategies for modern applications.",
  },
];

export function HorizontalCardsSection() {
  const triggerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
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
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="services"
      ref={triggerRef}
      aria-labelledby="services-heading"
      className="relative z-20 w-full overflow-hidden py-16 text-white lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="flex items-end justify-between gap-6 px-[calc(var(--cvw)*4.5)] lg:pt-20">
        <div>
          <p className="flex items-center gap-3 font-mono-code text-xs tracking-[0.2em] text-white/65 uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-[#ff5f00]" />
            04 / Services
          </p>
          <h2
            id="services-heading"
            className="mt-4 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] font-normal tracking-[-0.03em]"
          >
            What we do<span className="text-[#ff5f00]">.</span>
          </h2>
        </div>
        <p
          aria-hidden="true"
          className="hidden shrink-0 items-center gap-3 pb-2 text-xs text-white/55 lg:flex motion-reduce:hidden"
        >
          <span>Scroll to explore</span>
          <span className="inline-block h-px w-10 bg-white/30" />
        </p>
      </div>

      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(var(--cvw)*4.5)] pb-2 scroll-pl-[calc(var(--cvw)*4.5)] lg:mt-12 lg:snap-none lg:overflow-visible lg:pb-0 motion-reduce:flex-wrap motion-reduce:overflow-visible">
        <div
          ref={trackRef}
          className="flex items-stretch gap-5 lg:gap-8 motion-reduce:flex-wrap"
        >
          {CARDS.map((card, index) => (
            <article
              key={card.title}
              className="group flex w-[78vw] max-w-[340px] shrink-0 snap-start flex-col border border-white/10 border-t-[3px] border-t-[#ff5f00] bg-[#111111]/95 backdrop-blur-sm transition-colors hover:border-white/25 sm:w-[360px] sm:max-w-none lg:min-h-[430px] lg:w-[390px]"
            >
              <div className="relative overflow-hidden border-b border-white/10">
                <img
                  src={card.image}
                  alt=""
                  width={768}
                  height={432}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-5 right-7 font-mono-code text-[11px] tracking-[0.18em] text-white/55 lg:right-8"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-7 pt-6 lg:p-8 lg:pt-6">
                <h3 className="font-display text-2xl leading-snug font-normal tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-auto text-sm leading-relaxed text-white/70">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
