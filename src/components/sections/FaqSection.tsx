"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What services does Caravan Technology offer?",
    a: "We specialize in tailored AI solutions, custom web development, native and cross-platform mobile apps, intuitive UI/UX design, and scalable cloud infrastructure.",
  },
  {
    q: "How does Caravan Technology ensure project quality?",
    a: "We prioritize 'Quality Assured' as a core pillar. Our team follows rigorous testing and quality control processes to ensure flawless delivery and high-performance software.",
  },
  {
    q: "Does Caravan Technology collaborate with regional institutes?",
    a: "Yes, we are a trusted partner for regional leaders, including Afar Urban Development, Afar Planning Institute, and Mining Resource Development, delivering specialized digital infrastructure.",
  },
  {
    q: "When was Caravan Technology founded?",
    a: "Founded in 2021, Caravan Technology has grown from a local startup to a trusted partner by leveraging cutting-edge technology to solve real-world problems.",
  },
  {
    q: "Can you build AI-integrated software?",
    a: "Absolutely. We provide advanced generative AI solutions, including intelligent assistants and custom chatbots, integrated seamlessly into your business ecosystem.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-10 bg-[#f4f4f4] pt-6 pb-[8%] text-[#1d1d1d] section-x"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="faq-heading"
          className="mb-14 text-center font-display text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.08] font-normal tracking-[-0.03em]"
        >
          Questions, <span className="text-[#ff5f00]">Answered.</span>
        </h2>

        <div>
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div
                key={item.q}
                className={`border-b transition-colors ${
                  isOpen ? "border-[#ff5f00]" : "border-black/15"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-normal text-[#1d1d1d] md:text-lg"
                  >
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`shrink-0 font-mono-code text-lg transition-colors ${
                        isOpen ? "text-[#ff5f00]" : "text-[#666666]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[#555555]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-12 text-center text-sm text-[#555555]">
          Still have questions?{" "}
          <a
            href="mailto:info@caravantechnology.com"
            className="font-medium text-[#1d1d1d] underline decoration-[#ff5f00] decoration-2 underline-offset-4 transition-colors hover:text-[#ff5f00]"
          >
            Email our team
          </a>
          .
        </p>
      </div>
    </section>
  );
}
