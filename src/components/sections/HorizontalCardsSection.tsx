"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ICON_CLASS = "h-8 w-8";

function AiIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={ICON_CLASS}
      aria-hidden="true"
    >
      <path d="M19 6C20.2 13.4 23.6 16.8 31 18C23.6 19.2 20.2 22.6 19 30C17.8 22.6 14.4 19.2 7 18C14.4 16.8 17.8 13.4 19 6Z" />
      <path d="M30.5 25V31" />
      <path d="M27.5 28H33.5" />
      <path d="M10 26.5V30.5" />
      <path d="M8 28.5H12" />
    </svg>
  );
}

function WebDevIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={ICON_CLASS}
      aria-hidden="true"
    >
      <path d="M5 9H35V31H5V9Z" />
      <path d="M5 15H35" />
      <path d="M8 12H8.5" />
      <path d="M11.5 12H12" />
      <path d="M17 19.5L13.5 23L17 26.5" />
      <path d="M23 19.5L26.5 23L23 26.5" />
      <path d="M21.5 18.5L18.5 27.5" />
    </svg>
  );
}

function MobileIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={ICON_CLASS}
      aria-hidden="true"
    >
      <path d="M12.5 5H27.5C28.9 5 30 6.1 30 7.5V32.5C30 33.9 28.9 35 27.5 35H12.5C11.1 35 10 33.9 10 32.5V7.5C10 6.1 11.1 5 12.5 5Z" />
      <path d="M16.5 10H23.5" />
      <path d="M17 19.5H23" />
      <path d="M17 24H21" />
      <path d="M18 30.5H22" />
    </svg>
  );
}

function UiUxIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={ICON_CLASS}
      aria-hidden="true"
    >
      <path d="M5 7H25V33H5V7Z" />
      <path d="M5 13H25" />
      <path d="M11 13V33" />
      <path d="M13.5 17.5H19" />
      <path d="M13.5 22H17" />
      <path d="M23 22.5L35 28L29.5 30L26.5 35.5L23 22.5Z" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={ICON_CLASS}
      aria-hidden="true"
    >
      <path d="M30 16.7H27.9A13.3 13.3 0 1 0 15 33.3H30A8.3 8.3 0 0 0 30 16.7Z" />
      <path d="M22.5 28V19.5" />
      <path d="M19 23L22.5 19.5L26 23" />
    </svg>
  );
}

const CARDS = [
  {
    Icon: AiIcon,
    title: "AI",
    body: "Advanced generative AI solutions for content creation, chatbots, and intelligent assistants tailored to your business needs.",
  },
  {
    Icon: WebDevIcon,
    title: "Custom Web Development",
    body: "Custom web applications built with modern frameworks and best practices for optimal performance.",
  },
  {
    Icon: MobileIcon,
    title: "Mobile Apps",
    body: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
  },
  {
    Icon: UiUxIcon,
    title: "UI/UX Design",
    body: "Beautiful, intuitive interfaces designed to engage users and drive conversions.",
  },
  {
    Icon: CloudIcon,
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
              className="flex w-[78vw] max-w-[340px] shrink-0 snap-start flex-col justify-between gap-8 border border-white/10 border-t-[3px] border-t-[#ff5f00] bg-[#111111]/95 p-7 backdrop-blur-sm transition-colors hover:border-white/25 sm:w-[360px] sm:max-w-none lg:h-[400px] lg:w-[390px] lg:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center border border-white/15 bg-[#0b0b0b] text-[#ff5f00]">
                    <card.Icon />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono-code text-[11px] tracking-[0.18em] text-white/50"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl leading-snug font-normal tracking-tight text-white">
                  {card.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-white/70">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
