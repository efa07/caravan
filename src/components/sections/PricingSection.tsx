"use client";

import { useState } from "react";

export function PricingSection() {
  const [view, setView] = useState<"contact" | "location">("contact");

  return (
    <section
      id="pricing"
      className="relative z-20 bg-[#f4f4f4] py-[7%] text-[#1d1d1d] section-x"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.06] font-normal tracking-[-0.03em]">
            Your Vision, <span className="text-[#ff5f00]">Our</span>
            <br />
            <span className="text-[#ff5f00]">Expertise.</span>
          </h2>

          {/* Contact / Location Toggle */}
          <div className="inline-flex w-fit items-center border border-black/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setView("contact")}
              className={`cursor-pointer px-4 py-2 text-xs font-medium transition-colors ${
                view === "contact"
                  ? "bg-[#111111] text-white"
                  : "text-[#555555] hover:text-[#111111]"
              }`}
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setView("location")}
              className={`flex cursor-pointer items-center gap-2 px-4 py-2 text-xs font-medium transition-colors ${
                view === "location"
                  ? "bg-[#111111] text-white"
                  : "text-[#555555] hover:text-[#111111]"
              }`}
            >
              <span>Location</span>
              <span className="text-[#ff5f00]">Ethiopia</span>
            </button>
          </div>
        </div>

        {/* Two Info Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Services */}
          <div className="flex flex-col justify-between border border-black/10 bg-white p-8 md:p-10">
            <div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-normal tracking-tight">Services</h3>
              </div>
              <p className="mt-1 text-xs text-[#666666]">
                What we build for your business
              </p>

              <div className="mt-8 flex items-baseline gap-1">
                <span className="font-display text-6xl font-normal tracking-tight tabular-nums">
                  5
                </span>
                <span className="text-xs text-[#666666]">core services</span>
              </div>

              <p className="mt-4 text-xs text-[#666666]">
                {view === "contact"
                  ? "info@caravantech.com"
                  : "Samara, Afar, Ethiopia"}
              </p>
              <p className="mt-1 text-xs text-[#ff5f00]">
                Quality Assured
              </p>

              <hr className="my-7 border-black/10" />

              <ul className="space-y-3.5 text-sm text-[#333333]">
                {[
                  "AI",
                  "Custom Web Development",
                  "Mobile Apps",
                  "UI/UX Design",
                  "Cloud Solutions",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center bg-[#ff5f00] text-[10px] text-white">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="mailto:info@caravantechnology.com"
              className="mt-10 inline-flex h-11 w-fit items-center gap-2.5 border border-black/20 px-5 text-sm font-medium text-[#111111] transition-colors hover:border-[#ff5f00] hover:text-[#ff5f00]"
            >
              <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
              <span>Let&apos;s Talk</span>
            </a>
          </div>

          {/* Partners */}
          <div className="bg-dot-grid relative flex flex-col justify-between bg-[#111111] p-8 text-white md:p-10">
            <span className="absolute top-6 right-8 text-xs font-medium text-[#ff5f00]">
              Trusted Partner
            </span>

            <div>
              <h3 className="text-2xl font-normal tracking-tight">
                Regional<span className="text-[#ff5f00]"> Leaders</span>
              </h3>
              <p className="mt-1 text-xs text-white/60">
                Institutes we collaborate with
              </p>

              <div className="mt-8 flex items-baseline gap-1">
                <span className="font-display text-6xl font-normal tracking-tight tabular-nums">
                  30+
                </span>
                <span className="text-xs text-white/60">clients</span>
              </div>

              <p className="mt-4 text-xs text-white/60">
                {view === "contact"
                  ? "09-15-51-59-15"
                  : "Founded in 2021"}
              </p>
              <p className="mt-1 text-xs text-[#ff5f00]">
                Since 2021
              </p>

              <hr className="my-7 border-white/10" />

              <ul className="space-y-3.5 text-sm text-white/85">
                {[
                  "Afar Urban Development and Construction",
                  "Afar Planning and Development",
                  "Afar Mining Resource Development",
                  "Afar Planning Institute",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center bg-[#ff5f00] text-[10px] text-white">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="mailto:info@caravantechnology.com"
              className="mt-10 inline-flex h-11 w-fit items-center gap-2.5 bg-[#ff5f00] px-5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#ff731f]"
            >
              <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
              <span>Contact Us</span>
            </a>
          </div>
        </div>

        {/* Bottom Contact Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-6 text-xs text-[#666666] md:flex-row">
          <p className="font-medium text-[#1d1d1d]">
            Building innovative software solutions for the modern world.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>info@caravantechnology.com</span>
            <span>+251-915-515-915</span>
            <span>Samara, Afar, Ethiopia</span>
            <span>caravantechnology.com</span>
          </div>
        </div>
      </div>
    </section>
  );
}