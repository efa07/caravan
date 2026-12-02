"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    icon: "/icons/motion-identity.svg",
    title: "AI",
    body: "Advanced generative AI solutions for content creation, chatbots, and intelligent assistants tailored to your business needs.",
  },
  {
    icon: "/icons/source-code.svg",
    title: "Custom Web Development",
    body: "Custom web applications built with modern frameworks and best practices for optimal performance.",
  },
  {
    icon: "/icons/dependency-honest.svg",
    title: "Mobile Apps",
    body: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
  },
  {
    icon: "/icons/agency-grade.svg",
    title: "UI/UX Design",
    body: "Beautiful, intuitive interfaces designed to engage users and drive conversions.",
  },
  {
    icon: "/icons/free-entry.svg",
    title: "Cloud Solutions",
    body: "Scalable cloud infrastructure and deployment strategies for modern applications.",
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
      id="services"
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
