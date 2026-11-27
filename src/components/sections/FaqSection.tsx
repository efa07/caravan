"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What is Hyperiux Vault?",
    a: "Vault is a source-first interaction effects library for React and Next.js. It covers scroll effects, text animations, cursor systems, page transitions, WebGL scenes, backgrounds, navigations, creative components. Effects install as editable code inside your project.",
  },
  {
    q: "How does Vault fit with a UI component library?",
    a: "Keep the UI library. Your design system handles interface primitives such as buttons, forms, cards, grids, and tabs. Vault handles how parts of the interface enter, respond, transition, and move through time.",
  },
  {
    q: "Why use Vault if I already know GSAP, Motion, or Three.js?",
    a: "Those tools give you animation and rendering primitives. Vault gives you composed interaction patterns with a working structure, production decisions, and implementation guidance already in place. You still have the source, so the underlying tools remain fully available.",
  },
  {
    q: "Do I own the code?",
    a: "The effect source is installed inside your project and can be inspected and modified locally. Usage rights follow the Free Core or Pro license attached to the effect.",
  },
  {
    q: "Will Vault effects hurt performance?",
    a: "Any interaction can hurt performance when used badly. A text reveal and a continuous WebGL scene have very different costs. Vault exposes dependencies and implementation notes so your team can make that decision with the page, device, and performance budget in mind. Test production pages on real devices before shipping.",
  },
  {
    q: "Does Vault support reduced motion?",
    a: "Effects with significant motion should include a reduced-motion strategy or implementation guidance. The final behaviour remains under your control because the source lives in your project.",
  },
  {
    q: "Can I customize the effects?",
    a: "Yes. Copy, styling, timing, easing, breakpoints, triggers, layout, mobile behaviour, and implementation code can all be changed inside your project.",
  },
  {
    q: "What do I keep if I cancel Pro?",
    a: "Code already installed in your project stays there. Access to new Pro downloads, updates, and future Pro releases follows the current subscription and license terms.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, 6);

  return (
    <section
      id="faq"
      className="relative z-10 bg-[#f4f4f4] pt-6 pb-[8%] text-[#1d1d1d] section-x"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-16 text-center font-display text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.08] font-normal tracking-[-0.03em]">
          Questions, <span className="text-[#ff5f00]">Answered.</span>
        </h2>

        <div>
          {visibleFaqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`border-b transition-colors ${
                  isOpen ? "border-[#ff5f00]" : "border-black/15"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between py-6 text-left text-base font-normal text-[#1d1d1d] md:text-lg"
                >
                  <span>{item.q}</span>
                  <span
                    className={`ml-4 text-xl font-light ${
                      isOpen ? "text-[#ff5f00]" : "text-black/45"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[#555555]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {!showAll && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="cursor-pointer border-b border-[#1d1d1d] pb-0.5 text-xs font-medium text-[#1d1d1d] transition-colors hover:border-[#ff5f00] hover:text-[#ff5f00]"
            >
              View More ↓
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
