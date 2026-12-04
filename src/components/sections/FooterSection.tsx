"use client";

import { useState } from "react";
import { FooterWebGLCanvas } from "../three/FooterWebGLCanvas";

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
      className="relative z-20 w-full overflow-x-clip py-[calc(var(--cvw)*7)] text-white section-x max-md:pt-24 max-md:pb-16"
    >
      <FooterWebGLCanvas />

      {/* Top Final CTA */}
      <div className="relative z-10 max-w-3xl">
        <h2 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.08] font-normal tracking-[-0.03em]">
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

        <p className="mt-5 flex items-center gap-2 text-xs text-white/55">
          <span>🔒</span>
          <span>Samara, Afar, Ethiopia · 09-15-51-59-15</span>
        </p>
      </div>

      {/* Footer Links Grid */}
      <div className="relative z-10 mt-28">
        <div className="mb-8 flex items-center gap-2 text-xs text-white/75">
          <span className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
          <span>Company</span>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-1 border-t border-white/20 pt-4 md:col-span-2">
            <h3 className="mb-4 text-xs text-white/45">Caravan</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              {[
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#explore" },
                { label: "About Us", href: "#showcase" },
                { label: "Contact", href: "#pricing" },
                { label: "FAQ", href: "#faq" },
                { label: "Partners", href: "#explore" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition-colors hover:text-[#ff5f00]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 border-t border-white/20 pt-4 md:col-span-5">
            <h3 className="mb-4 text-xs text-white/45">Services &amp; Projects</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-white/85">
              <ul className="space-y-2.5">
                {[
                  "AI",
                  "Custom Web Development",
                  "Mobile Apps",
                  "UI/UX Design",
                  "Cloud Solutions",
                ].map((item) => (
                  <li key={item}>
                    <a href="#services" className="transition-colors hover:text-[#ff5f00]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {[
                  "Mining License Registration",
                  "Construction Project Management",
                  "Plan Management",
                  "File and Archive management",
                  "Tax and Royalty Management",
                ].map((item) => (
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
            <h3 className="mb-4 text-xs text-white/45">Company</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              {[
                { label: "About Us", href: "#showcase" },
                { label: "Our Mission", href: "#showcase" },
                { label: "Quality Assured", href: "#showcase" },
                { label: "Testimonials", href: "#explore" },
                { label: "Partners", href: "#explore" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition-colors hover:text-[#ff5f00]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 border-t border-white/20 pt-4 md:col-span-3">
            <h3 className="mb-4 text-xs text-white/45">Legal</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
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

        {/* Second Row: Socials, Contact, Newsletter */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2 border-b border-white/20 pb-3 text-xs text-white/75">
              <span className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
              <span>Contact</span>
            </div>
            <ul className="space-y-2.5 text-sm text-white/85">
              {[
                { label: "info@caravantechnology.com", href: "mailto:info@caravantechnology.com" },
                { label: "09-15-51-59-15", href: "tel:+251915515915" },
                { label: "caravantechnology.com", href: "https://caravantechnology.com/" },
                { label: "Samara, Afar, Ethiopia", href: "#pricing" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition-colors hover:text-[#ff5f00]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-2 border-b border-white/20 pb-3 text-xs text-white/75">
              <span className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
              <span>Contact Us</span>
            </div>
            <a
              href="mailto:info@caravantech.com"
              className="text-sm text-white/85 transition-colors hover:text-[#ff5f00]"
            >
              info@caravantech.com
            </a>
          </div>

          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-2 text-xs text-white/75">
              <span className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
              <span>Stay in Touch</span>
            </div>
            <p className="mb-6 max-w-sm text-xs leading-relaxed text-white/55">
              Questions about your project? Reach out to our team anytime.
            </p>
            <form
              onSubmit={handleSubmit}
              className="flex items-center border-b border-white/30 pb-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer text-sm text-white transition-colors hover:text-[#ff5f00]"
              >
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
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
