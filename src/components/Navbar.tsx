"use client";

import { useEffect, useState } from "react";
import { AudioOrbCanvas } from "./three/AudioOrbCanvas";

function CaravanLogo() {
  return (
    <img
      src="/logo-caravan.png"
      alt="Caravan-Technology"
      className="h-full w-full object-contain object-left"
    />
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 z-[1000] hidden w-full items-center justify-between px-[calc(var(--cvw)*4.5)] py-6 lg:flex">
        <a href="#hero-v3" className="block h-[70px] w-[180px] shrink-0">
          <CaravanLogo />
        </a>

        <div
          className={`relative flex h-[52px] items-center gap-7 px-7 text-sm font-normal text-white transition-all duration-300 ${
            scrolled
              ? "border border-white/15 bg-[#111111]/75 shadow-xl backdrop-blur-md"
              : "bg-transparent"
          }`}
        >
          <a href="#showcase" className="transition-colors hover:text-[#ff5f00]">
            About Us
          </a>
          <a href="#faq" className="transition-colors hover:text-[#ff5f00]">
            FAQ
          </a>
          <a href="#pricing" className="transition-colors hover:text-[#ff5f00]">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <AudioOrbCanvas />
          <a
            href="mailto:info@caravantechnology.com"
            className="flex h-[42px] items-center gap-2.5 bg-[#ff5f00] px-5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#ff731f]"
          >
            <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
            <span>Let&apos;s Talk</span>
          </a>
        </div>
      </nav>

      {/* Mobile Header */}
      <div className="fixed top-0 left-0 z-[1000] flex w-full items-center justify-between bg-[#111111]/75 px-5 py-4 backdrop-blur-md lg:hidden">
        <a href="#hero-v3" className="block h-[16px] w-[124px]">
          <CaravanLogo />
        </a>
        <div className="flex items-center gap-2.5">
          <AudioOrbCanvas />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="flex h-[42px] w-[42px] cursor-pointer flex-col items-center justify-center gap-1.5 border border-white/20 bg-[#111111]"
          >
            <span
              className={`h-[1.5px] w-4 bg-white transition-transform ${
                mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-4 bg-white transition-transform ${
                mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[990] flex flex-col justify-between bg-[#111111] px-6 pt-24 pb-10 lg:hidden">
          <div className="flex flex-col gap-5 text-2xl font-normal">
            {[
              { label: "About Us", href: "#showcase" },
              { label: "FAQ", href: "#faq" },
              { label: "Contact", href: "#pricing" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 pb-3 text-white transition-colors hover:text-[#ff5f00]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="mailto:info@caravantechnology.com"
            onClick={() => setMobileOpen(false)}
            className="flex h-12 w-full items-center justify-center gap-2 bg-[#ff5f00] text-base font-medium text-[#111111]"
          >
            <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
            <span>Let&apos;s Talk</span>
          </a>
        </div>
      )}
    </>
  );
}
