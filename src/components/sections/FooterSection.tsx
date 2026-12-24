"use client";

import { useState } from "react";
import { FooterWebGLCanvas } from "../three/FooterWebGLCanvas";

const CARAVAN_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#explore" },
  { label: "About Us", href: "#showcase" },
  { label: "Contact", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Partners", href: "#explore" },
];

const SERVICE_LINKS = [
  "AI",
  "Custom Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "Cloud Solutions",
];

const PROJECT_LINKS = [
  "Mining License Registration",
  "Construction Project Management",
  "Plan Management",
  "File and Archive management",
  "Tax and Royalty Management",
];

const COMPANY_LINKS = [
  { label: "About Us", href: "#showcase" },
  { label: "Our Mission", href: "#showcase" },
  { label: "Quality Assured", href: "#block-tune" },
  { label: "Testimonials", href: "#explore" },
  { label: "Partners", href: "#explore" },
];

const CONTACT_LINKS: {
  label: string;
  href?: string;
  external?: boolean;
}[] = [
  {
    label: "info@caravantechnology.com",
    href: "mailto:info@caravantechnology.com",
  },
  { label: "+251 915 515 915", href: "tel:+251915515915" },
  {
    label: "caravantechnology.com",
    href: "https://caravantechnology.com/",
    external: true,
  },
  { label: "Samara, Afar, Ethiopia" },
];

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      aria-labelledby="footer-heading"
      className="relative z-20 w-full overflow-x-clip py-[calc(var(--cvw)*7)] text-white section-x max-md:pt-24 max-md:pb-16"
    >
      <FooterWebGLCanvas />

      {/* Top Final CTA */}
      <div className="relative z-10 max-w-3xl">
        <h2
          id="footer-heading"
          className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.08] font-normal tracking-[-0.03em]"
        >
          Get In <span className="text-[#ff5f00]">Touch.</span>
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#explore"
            className="flex h-11 items-center gap-2.5 border border-white/25 bg-black/30 px-5 text-sm font-medium text-white transition-colors hover:border-white"
          >
            <span className="inline-block h-1.5 w-1.5 bg-white" />
            <span>Our Portfolio</span>
          </a>
          <a
            href="mailto:info@caravantechnology.com"
            className="flex h-11 items-center gap-2.5 bg-[#ff5f00] px-5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#ff731f]"
          >
            <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
            <span>Let&apos;s Talk</span>
          </a>
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/65">
          <span>Samara, Afar, Ethiopia</span>
          <span aria-hidden="true" className="h-3 w-px bg-white/25" />
          <a
            href="tel:+251915515915"
            className="transition-colors hover:text-white"
          >
            +251 915 515 915
          </a>
        </p>
      </div>

      {/* Footer Links Grid */}
      <div className="relative z-10 mt-28">
        <div className="mb-8 flex items-center gap-2 text-xs text-white/75">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
          <span>Company</span>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-1 border-t border-white/20 pt-4 md:col-span-2">
            <h3 className="mb-4 text-xs font-normal text-white/60">Caravan</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white/85">
              {CARAVAN_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition-colors hover:text-[#ff5f00]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 border-t border-white/20 pt-4 md:col-span-5">
            <h3 className="mb-4 text-xs font-normal text-white/60">
              Services &amp; Projects
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-white/85">
              <ul className="flex flex-col gap-2.5">
                {SERVICE_LINKS.map((item) => (
                  <li key={item}>
                    <a href="#services" className="transition-colors hover:text-[#ff5f00]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="flex flex-col gap-2.5">
                {PROJECT_LINKS.map((item) => (
                  <li key={item}>
                    <a href="#explore" className="transition-colors hover:text-[#ff5f00]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-span-1 border-t border-white/20 pt-4 md:col-span-2">
            <h3 className="mb-4 text-xs font-normal text-white/60">Company</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white/85">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition-colors hover:text-[#ff5f00]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 border-t border-white/20 pt-4 md:col-span-3">
            <h3 className="mb-4 text-xs font-normal text-white/60">Legal</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white/85">
              {["Terms of Service", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="transition-colors hover:text-[#ff5f00]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Second Row: Contact, Newsletter */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="mb-4 flex items-center gap-2 border-b border-white/20 pb-3 text-xs text-white/75">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
              <span>Contact</span>
            </div>
            <ul className="grid grid-cols-1 gap-x-10 gap-y-2.5 text-sm text-white/85 sm:grid-cols-2">
              {CONTACT_LINKS.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="transition-colors hover:text-[#ff5f00]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-2 border-b border-white/20 pb-3 text-xs text-white/75">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
              <span>Stay in Touch</span>
            </div>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/65">
              Questions about your project? Reach out to our team anytime.
            </p>
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-4 border-b border-white/30 pb-2 transition-colors focus-within:border-[#ff5f00]"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Your email"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/55"
              />
              <button
                type="submit"
                disabled={subscribed}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#ff5f00] disabled:cursor-default disabled:text-white/65"
              >
                <span>{subscribed ? "Subscribed" : "Subscribe"}</span>
                {subscribed && <span aria-hidden="true">✓</span>}
              </button>
            </form>
            <p
              role="status"
              aria-live="polite"
              className="mt-3 min-h-5 text-sm text-[#ff731f]"
            >
              {subscribed ? "Thanks — we'll be in touch soon." : ""}
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>© 2026 Caravan Technology. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#explore" className="transition-colors hover:text-white">
              Our Portfolio
            </a>
            <a href="#showcase" className="transition-colors hover:text-white">
              About Caravan Technology
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
