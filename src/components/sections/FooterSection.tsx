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
          Build the Interaction Layer Your Website{" "}
          <span className="text-[#ff5f00]">is Missing.</span>
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#explore"
            className="flex h-11 items-center gap-2.5 border border-white/25 bg-black/30 px-5 text-sm font-medium text-white transition-colors hover:border-white"
          >
            <span className="inline-block h-1.5 w-1.5 bg-white" />
            <span>Browse All Effects</span>
          </a>
          <a
            href="#pricing"
            className="flex h-11 items-center gap-2.5 bg-[#ff5f00] px-5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#ff731f]"
          >
            <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
            <span>Upgrade to Pro</span>
          </a>
        </div>

        <p className="mt-5 flex items-center gap-2 text-xs text-white/55">
          <span>🔒</span>
          <span>70+ effects free, forever. No credit card.</span>
        </p>
      </div>

      {/* Footer Links Grid */}
      <div className="relative z-10 mt-28">
        <div className="mb-8 flex items-center gap-2 text-xs text-white/75">
          <span className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
          <span>Platform</span>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-1 border-t border-white/20 pt-4 md:col-span-2">
            <h3 className="mb-4 text-xs text-white/45">Vault</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              {["Documentation", "Pricing", "Blog", "Community", "NPM", "MCP"].map(
                (item) => (
                  <li key={item}>
                    <a href="#showcase" className="transition-colors hover:text-[#ff5f00]">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="col-span-2 border-t border-white/20 pt-4 md:col-span-5">
            <h3 className="mb-4 text-xs text-white/45">Categories</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-white/85">
              <ul className="space-y-2.5">
                {[
                  "All Effects",
                  "WebGL",
                  "Text",
                  "Backgrounds",
                  "Buttons",
                  "Carousels",
                ].map((item) => (
                  <li key={item}>
                    <a href="#explore" className="transition-colors hover:text-[#ff5f00]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {[
                  "Scroll",
                  "Components",
                  "Navigation",
                  "Cursor",
                  "Transitions",
                  "Loaders",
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
            <h3 className="mb-4 text-xs text-white/45">Documents</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              {["Introduction", "Installation", "CLI", "Dependencies", "License"].map(
                (item) => (
                  <li key={item}>
                    <a href="#showcase" className="transition-colors hover:text-[#ff5f00]">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="col-span-1 border-t border-white/20 pt-4 md:col-span-3">
            <h3 className="mb-4 text-xs text-white/45">Legal</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              {[
                "License Agreement",
                "Terms of Service",
                "Privacy Policy",
                "Refund Policy",
              ].map((item) => (
                <li key={item}>
                  <a href="#footer" className="transition-colors hover:text-[#ff5f00]">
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
              <span>Socials</span>
            </div>
            <ul className="space-y-2.5 text-sm text-white/85">
              {["Twitter / X", "LinkedIn", "GitHub", "Instagram"].map((item) => (
                <li key={item}>
                  <a href="#footer" className="transition-colors hover:text-[#ff5f00]">
                    {item}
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
              href="mailto:hello@hyperiux.com"
              className="text-sm text-white/85 transition-colors hover:text-[#ff5f00]"
            >
              hello@hyperiux.com
            </a>
          </div>

          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-2 text-xs text-white/75">
              <span className="inline-block h-1.5 w-1.5 bg-[#ff5f00]" />
              <span>New effects, in your inbox</span>
            </div>
            <p className="mb-6 max-w-sm text-xs leading-relaxed text-white/55">
              Every new drop, plus the occasional behind-the-scenes build. No
              spam. Unsubscribe anytime.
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
          <p>© 2026 Hyperiux. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#explore" className="transition-colors hover:text-white">
              AI Component Catalogue
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              Hey AI, Learn About Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
