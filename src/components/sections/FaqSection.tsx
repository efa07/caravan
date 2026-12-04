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

        {!showAll && FAQS.length > 6 && (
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
