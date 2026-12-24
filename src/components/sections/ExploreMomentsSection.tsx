"use client";

import { useRef, useState } from "react";

type Category = "Projects" | "Partners" | "Testimonials" | "Company";

interface ShowcaseCard {
  title: string;
  description: string;
  badge: string;
}

const CATEGORIES: Category[] = [
  "Projects",
  "Partners",
  "Testimonials",
  "Company",
];

const CARDS_BY_CATEGORY: Record<Category, ShowcaseCard[]> = {
  Projects: [
    {
      title: "Mining License Registration",
      description:
        "Expert assistance in navigating mining regulations and securing necessary licenses. We streamline the registration process and ensure compliance with all regulatory standards.",
      badge: "Regulatory Compliance · Licensing",
    },
    {
      title: "Construction Project Management",
      description:
        "Comprehensive management for large-scale construction projects ensuring timely delivery. Featuring advanced project management tools and risk analysis capabilities.",
      badge: "Project Management · Risk Analysis",
    },
    {
      title: "Plan Management",
      description:
        "Strategic planning and oversight for organizational growth and efficiency. We help businesses optimize their resources and implement long-term strategic plans.",
      badge: "Optimization · Strategic Planning",
    },
    {
      title: "File and Archive management",
      description:
        "Secure and efficient management of digital and physical archives. Built with modern technologies like Python and Vue.js for maximum reliability.",
      badge: "Python · Vue.js",
    },
    {
      title: "Tax and Royalty Management",
      description:
        "Specialized financial services for managing taxes and royalties compliance. Providing accurate financial reporting and ensuring tax regulation adherence.",
      badge: "Financial Reporting · Tax Compliance",
    },
  ],
  Partners: [
    {
      title: "Afar Urban Development and Construction",
      description:
        "Partnering to deliver innovative digital solutions for urban development and construction management in the Afar region.",
      badge: "Trusted Partner",
    },
    {
      title: "Afar Planning and Development",
      description:
        "Collaborating on strategic planning tools and digital infrastructure to support regional development initiatives.",
      badge: "Trusted Partner",
    },
    {
      title: "Afar Mining Resource Development",
      description:
        "Providing specialized software solutions for mining resource management, commerce platforms, and license registration.",
      badge: "Trusted Partner",
    },
    {
      title: "Afar Planning Institute",
      description:
        "Supporting research and planning excellence through custom software tools for data analysis and institutional management.",
      badge: "Trusted Partner",
    },
  ],
  Testimonials: [
    {
      title: "Ahmed Hassan",
      description:
        "Caravan Technology delivered our construction management platform ahead of schedule. Their expertise in modern web technologies is exceptional.",
      badge: "Director, Afar Urban Development",
    },
    {
      title: "Fatima Ali",
      description:
        "The team's dedication to quality and performance is unmatched. They delivered our project ahead of schedule and exceeded all expectations.",
      badge: "Project Director, Afar Planning",
    },
    {
      title: "Mohammed Ibrahim",
      description:
        "Their mining commerce platform transformed how we handle transactions. The Flutter and Vue.js solution they built is incredibly fast and reliable.",
      badge: "CTO, Afar Mining Resource",
    },
    {
      title: "Sara Yusuf",
      description:
        "Caravan Technology provided us with the perfect balance of technical skill and business understanding. A truly collaborative partner.",
      badge: "Product Owner, Afar Planning Institute",
    },
  ],
  Company: [
    {
      title: "50+",
      description: "Projects",
      badge: "Track Record",
    },
    {
      title: "30+",
      description: "Clients across Ethiopia",
      badge: "Track Record",
    },
    {
      title: "5+",
      description: "Years",
      badge: "Since 2021",
    },
    {
      title: "100%",
      description: "Satisfaction",
      badge: "Track Record",
    },
  ],
};

export function ExploreMomentsSection() {
  const [category, setCategory] = useState<Category>("Projects");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const cards = CARDS_BY_CATEGORY[category];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % CATEGORIES.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = CATEGORIES.length - 1;
    }
    if (nextIndex === null) return;

    event.preventDefault();
    setCategory(CATEGORIES[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="relative overflow-x-clip py-[10%] text-center text-white section-x"
    >
      <p className="mx-auto flex w-fit items-center gap-3 font-mono-code text-xs tracking-[0.2em] text-white/65 uppercase">
        <span aria-hidden="true" className="h-px w-8 bg-[#ff5f00]" />
        05 / Selected work
      </p>

      <h2
        id="explore-heading"
        className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.2rem,4.5vw,4.1rem)] leading-[1.08] font-normal tracking-[-0.03em]"
      >
        Showcasing Our Latest <br className="hidden sm:block" />
        Projects and <span className="text-[#ff5f00]">Success Stories.</span>
      </h2>

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Showcase categories"
        className="mx-auto mt-10 inline-flex flex-wrap items-center justify-center gap-1 border border-white/10 bg-[#171717]/90 p-1"
      >
        {CATEGORIES.map((cat, index) => {
          const isActive = category === cat;
          return (
            <button
              key={cat}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`explore-tab-${cat.toLowerCase()}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="explore-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setCategory(cat)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`min-h-11 cursor-pointer px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-white text-[#111111]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Showcase Cards */}
      <div
        id="explore-panel"
        role="tabpanel"
        aria-labelledby={`explore-tab-${category.toLowerCase()}`}
        className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-5 text-left md:grid-cols-2"
      >
        {cards.map((card, index) => {
          const isLastOddCard =
            cards.length % 2 === 1 && index === cards.length - 1;

          return (
            <article
              key={card.title}
              className={`group grid grid-cols-1 overflow-hidden border border-white/15 bg-[#111111]/90 transition-colors hover:border-[#ff5f00]/60 lg:grid-cols-12 ${
                isLastOddCard ? "md:col-span-2" : ""
              }`}
            >
              <div className="relative flex min-h-[150px] items-center justify-center overflow-hidden border-b border-white/10 bg-[#0d0f12] p-6 lg:col-span-5 lg:min-h-[190px] lg:border-r lg:border-b-0">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
                    backgroundSize: "22px 22px",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,95,0,0.16),transparent_60%)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-4 left-4 z-10 font-mono-code text-[11px] tracking-[0.18em] text-[#ff5f00]"
                >
                  {category.slice(0, 2).toUpperCase()}—{String(index + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 z-10 h-2.5 w-2.5 border-r border-b border-white/25"
                />
                <span className="relative z-10 border border-white/15 bg-[#111111] px-3 py-1.5 text-center font-mono-code text-[11px] text-white/85 transition-colors duration-300 group-hover:border-[#ff5f00]/70">
                  {card.badge}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 lg:col-span-7">
                <div>
                  <h3
                    className={
                      category === "Company"
                        ? "font-display text-3xl font-normal tracking-tight text-white tabular-nums"
                        : "text-lg font-medium text-white"
                    }
                  >
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {card.description}
                  </p>
                </div>
                {category !== "Company" && (
                  <a
                    href="#pricing"
                    className="mt-6 inline-flex w-fit items-center gap-2 border-b border-white/40 pb-0.5 text-sm text-white transition-colors group-hover:border-[#ff5f00] group-hover:text-[#ff5f00]"
                  >
                    <span>Start a project</span>
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
