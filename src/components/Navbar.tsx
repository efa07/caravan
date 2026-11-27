"use client";

import { useEffect, useState } from "react";
import { AudioOrbCanvas } from "./three/AudioOrbCanvas";

function HyperiuxLogo() {
  return (
    <svg
      className="h-full w-full object-contain text-[#ff5f00]"
      width="351"
      height="43"
      viewBox="0 0 351 43"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="HYPERIUX"
    >
      <path d="M315.441 6.10352e-05H306.862L320.055 15.9603L324.019 21.0695L306.862 42.139H315.591L332.597 21.0695L328.555 15.9603L315.441 6.10352e-05Z" fill="currentColor" />
      <path d="M350.055 6.10352e-05H341.326L332.598 10.6853L336.962 15.9527L350.055 6.10352e-05Z" fill="currentColor" />
      <path d="M349.905 42.139L341.176 42.139L332.598 31.7548L336.962 26.3369L349.905 42.139Z" fill="currentColor" />
      <path d="M264.874 6.10352e-05H258.252V34.0122L269.088 42.139H289.555L300.391 34.0122V6.10352e-05H293.769V29.9349C293.769 30.4164 293.539 30.8688 293.149 31.152L287.543 35.2293C287.286 35.4164 286.976 35.5172 286.658 35.5172H271.985C271.667 35.5172 271.357 35.4164 271.1 35.2293L265.494 31.152C265.104 30.8688 264.874 30.4164 264.874 29.9349V6.10352e-05Z" fill="currentColor" />
      <rect x="244.406" y="6.10352e-05" width="6.62183" height="42.1389" fill="currentColor" />
      <path d="M195.043 0.000183105H228.002V6.62202H201.665V42.2896H195.043V0.000183105Z" fill="currentColor" />
      <path d="M233.269 24.0796L237.182 18.1404V6.62202V0.000183105H195.043V6.62202H230.56V15.8023L225.594 24.0796H233.269Z" fill="currentColor" />
      <path d="M221.078 17.7586H201.664V24.3804H217.466L229.205 42.139H237.163L221.078 17.7586Z" fill="currentColor" />
      <path d="M182.401 24.3804V17.7585H162.235L153.205 27.9923H162.084L165.245 24.3804H182.401Z" fill="currentColor" />
      <path d="M158.322 0H188.421V6.62183H161.031L152.904 15.9526V35.5171H188.421V42.1389H146.282V12.0397L158.322 0Z" fill="currentColor" />
      <rect x="97.5234" y="17.7585" width="6.62183" height="24.3804" fill="currentColor" />
      <path d="M139.662 0H97.5234V6.62183H133.041V17.7586H111.15L104.534 24.3804H133.643L139.662 18.0595V0Z" fill="currentColor" />
      <path d="M55.3826 10.8357L55.3826 0H48.7607L48.7607 14.8991L66.5754 24.2299L66.5193 42.1389H73.1411V24.2299L90.8997 14.7486V0H84.2779V10.8357L69.8302 18.4786L55.3826 10.8357Z" fill="currentColor" />
      <rect width="6.62183" height="42.1389" fill="currentColor" />
      <rect x="35.5166" width="6.62183" height="42.1389" fill="currentColor" />
      <rect x="6.62305" y="17.7585" width="28.8953" height="6.62183" fill="currentColor" />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"effects" | "docs" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 z-[1000] hidden w-full items-center justify-between px-[calc(var(--cvw)*4.5)] py-6 lg:flex">
        <a href="#hero-v3" className="block h-[18px] w-[144px] shrink-0">
          <HyperiuxLogo />
        </a>

        <div
          className={`relative flex h-[52px] items-center gap-7 px-7 text-sm font-normal text-white transition-all duration-300 ${
            scrolled
              ? "border border-white/15 bg-[#111111]/75 shadow-xl backdrop-blur-md"
              : "bg-transparent"
          }`}
        >
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "effects" ? null : "effects")}
              className="flex cursor-pointer items-center gap-2 transition-colors hover:text-[#ff5f00]"
            >
              <span>Effects</span>
              <span className="inline-flex h-5 w-5 items-center justify-center bg-white/10 text-xs text-[#ff5f00]">
                +
              </span>
            </button>
            {openMenu === "effects" && (
              <div
                onMouseLeave={() => setOpenMenu(null)}
                className="absolute top-10 left-0 w-52 border border-white/15 bg-[#141414]/95 p-3 shadow-2xl backdrop-blur-md"
              >
                {["Scroll", "Cursor", "Text", "Transitions", "WebGL", "Loaders"].map(
                  (cat) => (
                    <a
                      key={cat}
                      href="#explore"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-1.5 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-[#ff5f00]"
                    >
                      {cat}
                    </a>
                  )
                )}
              </div>
            )}
          </div>

          <a href="#explore" className="transition-colors hover:text-[#ff5f00]">
            Templates
          </a>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "docs" ? null : "docs")}
              className="flex cursor-pointer items-center gap-2 transition-colors hover:text-[#ff5f00]"
            >
              <span>Docs</span>
              <span className="inline-flex h-5 w-5 items-center justify-center bg-white/10 text-xs text-[#ff5f00]">
                +
              </span>
            </button>
            {openMenu === "docs" && (
              <div
                onMouseLeave={() => setOpenMenu(null)}
                className="absolute top-10 left-0 w-48 border border-white/15 bg-[#141414]/95 p-3 shadow-2xl backdrop-blur-md"
              >
                {["Introduction", "Installation", "CLI", "Dependencies", "License"].map(
                  (item) => (
                    <a
                      key={item}
                      href="#showcase"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-1.5 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-[#ff5f00]"
                    >
                      {item}
                    </a>
                  )
                )}
              </div>
            )}
          </div>

          <a href="#pricing" className="transition-colors hover:text-[#ff5f00]">
            Pricing
          </a>
          <a href="#faq" className="transition-colors hover:text-[#ff5f00]">
            Community
          </a>
          <a href="#footer" className="transition-colors hover:text-[#ff5f00]">
            Blog
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <AudioOrbCanvas />
          <a
            href="#pricing"
            className="flex h-[42px] items-center gap-2.5 bg-[#ff5f00] px-5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#ff731f]"
          >
            <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
            <span>Sign In</span>
          </a>
        </div>
      </nav>

      {/* Mobile Header */}
      <div className="fixed top-0 left-0 z-[1000] flex w-full items-center justify-between bg-[#111111]/75 px-5 py-4 backdrop-blur-md lg:hidden">
        <a href="#hero-v3" className="block h-[16px] w-[124px]">
          <HyperiuxLogo />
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
              { label: "Effects", href: "#explore" },
              { label: "Templates", href: "#explore" },
              { label: "Docs", href: "#showcase" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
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
            href="#pricing"
            onClick={() => setMobileOpen(false)}
            className="flex h-12 w-full items-center justify-center gap-2 bg-[#ff5f00] text-base font-medium text-[#111111]"
          >
            <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
            <span>Sign In</span>
          </a>
        </div>
      )}
    </>
  );
}
