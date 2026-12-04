"use client";

import { useState } from "react";

type Category = "Projects" | "Partners" | "Testimonials" | "Company";

interface EffectCard {
  title: string;
  description: string;
  accent: string;
  badge: string;
}

const EFFECTS_BY_CATEGORY: Record<Category, EffectCard[]> = {
  Projects: [
    {
      title: "Mining License Registration",
      description:
        "Expert assistance in navigating mining regulations and securing necessary licenses. We streamline the registration process and ensure compliance with all regulatory standards.",
      accent: "from-fuchsia-500/30 via-[#ff5f00]/20 to-indigo-500/30",
      badge: "Regulatory Compliance · Licensing",
    },
    {
      title: "Construction Project Management",
      description:
        "Comprehensive management for large-scale construction projects ensuring timely delivery. Featuring advanced project management tools and risk analysis capabilities.",
      accent: "from-cyan-500/30 via-sky-500/20 to-[#ff5f00]/25",
      badge: "Project Management · Risk Analysis",
    },
    {
      title: "Plan Management",
      description:
        "Strategic planning and oversight for organizational growth and efficiency. We help businesses optimize their resources and implement long-term strategic plans.",
      accent: "from-orange-500/35 via-amber-500/20 to-violet-500/30",
      badge: "Optimization · Strategic Planning",
    },
    {
      title: "File and Archive management",
      description:
        "Secure and efficient management of digital and physical archives. Built with modern technologies like Python and Vue.js for maximum reliability.",
      accent: "from-white/15 via-[#ff5f00]/20 to-neutral-800/40",
      badge: "Python · Vue.js",
    },
    {
      title: "Tax and Royalty Management",
      description:
        "Specialized financial services for managing taxes and royalties compliance. Providing accurate financial reporting and ensuring tax regulation adherence.",
      accent: "from-[#ff5f00]/35 via-rose-500/20 to-black",
      badge: "Financial Reporting · Tax Compliance",
    },
  ],
  Partners: [
    {
      title: "Afar Urban Development and Construction",
      description:
        "Partnering to deliver innovative digital solutions for urban development and construction management in the Afar region.",
      accent: "from-amber-400/30 via-[#ff5f00]/20 to-zinc-900",
      badge: "Trusted Partner",
    },
    {
      title: "Afar Planning and Development",
      description:
        "Collaborating on strategic planning tools and digital infrastructure to support regional development initiatives.",
      accent: "from-sky-400/25 via-indigo-500/20 to-black",
      badge: "Trusted Partner",
    },
    {
      title: "Afar Mining Resource Development",
      description:
        "Providing specialized software solutions for mining resource management, commerce platforms, and license registration.",
      accent: "from-emerald-400/25 via-[#ff5f00]/20 to-black",
      badge: "Trusted Partner",
    },
    {
      title: "Afar Planning Institute",
      description:
        "Supporting research and planning excellence through custom software tools for data analysis and institutional management.",
      accent: "from-white/20 via-[#ff5f00]/25 to-black",
      badge: "Trusted Partner",
    },
  ],
  Testimonials: [
    {
      title: "Ahmed Hassan",
      description:
        "Caravan Technology delivered our construction management platform ahead of schedule. Their expertise in modern web technologies is exceptional.",
      accent: "from-[#ff5f00]/35 via-orange-600/20 to-black",
      badge: "Director, Afar Urban Development",
    },
    {
      title: "Fatima Ali",
      description:
        "The team's dedication to quality and performance is unmatched. They delivered our project ahead of schedule and exceeded all expectations.",
      accent: "from-violet-500/25 via-[#ff5f00]/20 to-black",
      badge: "Project Director, Afar Planning",
    },
    {
      title: "Mohammed Ibrahim",
      description:
        "Their mining commerce platform transformed how we handle transactions. The Flutter and Vue.js solution they built is incredibly fast and reliable.",
      accent: "from-cyan-400/25 via-blue-600/20 to-black",
      badge: "CTO, Afar Mining Resource",
    },
    {
      title: "Sara Yusuf",
      description:
        "Caravan Technology provided us with the perfect balance of technical skill and business understanding. A truly collaborative partner.",
      accent: "from-[#ff5f00]/40 via-neutral-900 to-black",
      badge: "Product Owner, Afar Planning Institute",
    },
  ],
  Company: [
    {
      title: "50+",
      description: "Projects",
      accent: "from-amber-500/30 via-[#ff5f00]/20 to-black",
      badge: "Track Record",
    },
    {
      title: "30+",
      description: "Clients across Ethiopia",
      accent: "from-indigo-400/30 via-[#ff5f00]/20 to-black",
      badge: "Track Record",
    },
    {
      title: "5+",
      description: "Years",
      accent: "from-rose-500/30 via-[#ff5f00]/25 to-black",
      badge: "Since 2021",
    },
    {
      title: "100%",
      description: "Satisfaction",
      accent: "from-[#ff5f00]/40 via-amber-500/20 to-black",
      badge: "Track Record",
    },
  ],
};

export function ExploreMomentsSection() {
  const [category, setCategory] = useState<Category>("Projects");
  const categories: Category[] = ["Projects", "Partners", "Testimonials", "Company"];

  return (
    <section
      id="explore"
      className="relative overflow-x-clip py-[10%] text-center text-white section-x"
    >
      <h2 className="mx-auto max-w-3xl font-display text-[clamp(2.2rem,4.5vw,4.1rem)] leading-[1.08] font-normal tracking-[-0.03em]">
        Showcasing Our Latest <br className="hidden sm:block" />
        Projects and <span className="text-[#ff5f00]">Success Stories.</span>
      </h2>

      {/* Category Tabs */}
      <div className="mx-auto mt-10 inline-flex flex-wrap items-center justify-center bg-[#323232]/85 p-1">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`cursor-pointer px-4 py-2 text-xs font-medium transition-colors md:text-sm ${
              category === cat
                ? "bg-white text-[#111111]"
                : "text-white/75 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 2x2 Showcase Cards */}
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-5 text-left md:grid-cols-2">
        {EFFECTS_BY_CATEGORY[category].map((card) => (
          <div
            key={card.title}
            className="group grid grid-cols-1 overflow-hidden border border-white/15 bg-[#111111]/90 transition-colors hover:border-[#ff5f00]/60 sm:grid-cols-12"
          >
            <div
              className={`relative flex min-h-[190px] items-center justify-center overflow-hidden bg-gradient-to-br ${card.accent} p-5 sm:col-span-6`}
            >
              <div className="relative z-10 border border-white/15 bg-black/55 px-3 py-1.5 font-mono-code text-[11px] text-white/85 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                {card.badge}
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.65))]" />
            </div>

            <div className="flex flex-col justify-between p-6 sm:col-span-6">
              <div>
                <h3 className="text-lg font-medium text-white">{card.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  {card.description}
                </p>
              </div>
              <a
                href="#pricing"
                className="mt-6 inline-block w-fit border-b border-white/40 pb-0.5 text-xs text-white transition-colors group-hover:border-[#ff5f00] group-hover:text-[#ff5f00]"
              >
                Explore
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
