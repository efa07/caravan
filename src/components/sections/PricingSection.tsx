"use client";

import { useState } from "react";

export function PricingSection() {
  const [billing, setBilling] = useState<"quarterly" | "yearly">("quarterly");

  const proPrice = billing === "quarterly" ? 9 : 7;
  const proPlusPrice = billing === "quarterly" ? 19 : 14;

  return (
    <section
      id="pricing"
      className="relative z-20 bg-[#f4f4f4] py-[7%] text-[#1d1d1d] section-x"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.06] font-normal tracking-[-0.03em]">
            Two Plans. <span className="text-[#ff5f00]">Every</span>
            <br />
            <span className="text-[#ff5f00]">Moment Covered.</span>
          </h2>

          {/* Billing Toggle */}
          <div className="inline-flex w-fit items-center border border-black/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setBilling("quarterly")}
              className={`cursor-pointer px-4 py-2 text-xs font-medium transition-colors ${
                billing === "quarterly"
                  ? "bg-[#111111] text-white"
                  : "text-[#555555] hover:text-[#111111]"
              }`}
            >
              Quarterly
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`flex cursor-pointer items-center gap-2 px-4 py-2 text-xs font-medium transition-colors ${
                billing === "yearly"
                  ? "bg-[#111111] text-white"
                  : "text-[#555555] hover:text-[#111111]"
              }`}
            >
              <span>Yearly</span>
              <span className="text-[#ff5f00]">Save 27%</span>
            </button>
          </div>
        </div>

        {/* Two Plan Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* PRO */}
          <div className="flex flex-col justify-between border border-black/10 bg-white p-8 md:p-10">
            <div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-normal tracking-tight">PRO</h3>
              </div>
              <p className="mt-1 text-xs text-[#666666]">
                For developers shipping polished interfaces
              </p>

              <div className="mt-8 flex items-baseline gap-1">
                <span className="text-xl text-[#1d1d1d]">$</span>
                <span className="font-display text-6xl font-normal tracking-tight tabular-nums">
                  {proPrice}
                </span>
                <span className="text-xs text-[#666666]">/mo</span>
              </div>

              <p className="mt-4 text-xs text-[#666666]">
                {billing === "quarterly"
                  ? "Billed $27 every 3 months"
                  : "Billed $84 every year"}
              </p>
              <p className="mt-1 text-xs text-[#ff5f00]">
                Go yearly for 3 template credits a year
              </p>

              <hr className="my-7 border-black/10" />

              <ul className="space-y-3.5 text-sm text-[#333333]">
                {[
                  "Every component in the vault",
                  "5 installs a day · copies, CLI & MCP",
                  "Template credits on yearly billing only",
                  "Hyperiux CLI install + auth",
                  "Code you own · commercial use",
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
              href="#footer"
              className="mt-10 inline-flex h-11 w-fit items-center gap-2.5 border border-black/20 px-5 text-sm font-medium text-[#111111] transition-colors hover:border-[#ff5f00] hover:text-[#ff5f00]"
            >
              <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
              <span>Start Pro</span>
            </a>
          </div>

          {/* PRO+ */}
          <div className="bg-dot-grid relative flex flex-col justify-between bg-[#111111] p-8 text-white md:p-10">
            <span className="absolute top-6 right-8 text-xs font-medium text-[#ff5f00]">
              Most Complete
            </span>

            <div>
              <h3 className="text-2xl font-normal tracking-tight">
                PRO<span className="text-[#ff5f00]">+</span>
              </h3>
              <p className="mt-1 text-xs text-white/60">
                For builders who ship whole sites
              </p>

              <div className="mt-8 flex items-baseline gap-1">
                <span className="text-xl text-white">$</span>
                <span className="font-display text-6xl font-normal tracking-tight tabular-nums">
                  {proPlusPrice}
                </span>
                <span className="text-xs text-white/60">/mo</span>
              </div>

              <p className="mt-4 text-xs text-white/60">
                {billing === "quarterly"
                  ? "Billed $57 every 3 months"
                  : "Billed $168 every year"}
              </p>
              <p className="mt-1 text-xs text-[#ff5f00]">
                1 template credit every quarter
              </p>

              <hr className="my-7 border-white/10" />

              <ul className="space-y-3.5 text-sm text-white/85">
                {[
                  "Everything: every component & the full template catalogue",
                  "10 installs a day · copies, CLI & MCP",
                  "1 template credit every quarter · full catalogue",
                  "Occasional freebies, on the house",
                  "Priority access to new drops",
                  "Code you own · commercial use",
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
              href="#footer"
              className="mt-10 inline-flex h-11 w-fit items-center gap-2.5 bg-[#ff5f00] px-5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#ff731f]"
            >
              <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
              <span>Get Pro+</span>
            </a>
          </div>
        </div>

        {/* Bottom Trust Guarantees */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-6 text-xs text-[#666666] md:flex-row">
          <p className="font-medium text-[#1d1d1d]">
            Your credits are worth more than the plan.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Cancel anytime</span>
            <span>Installed code stays in its projects if you cancel</span>
            <span>INR pricing for India, plus GST</span>
            <span>Secure self-serve checkout</span>
          </div>
        </div>
      </div>
    </section>
  );
}
