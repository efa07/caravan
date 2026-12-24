"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AudioOrbCanvas } from "./three/AudioOrbCanvas";

const NAV_LINKS = [
  { label: "About Us", href: "#showcase" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#pricing" },
];

function CaravanLogo() {
  return (
    <img
      src="/logo-caravan.png"
      alt=""
      width={612}
      height={408}
      className="h-full w-auto object-contain"
    />
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    window.dispatchEvent(new Event("caravan:unlock-scroll"));
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    window.dispatchEvent(new Event("caravan:lock-scroll"));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    drawerRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = [
        ...Array.from(
          headerRef.current?.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled])"
          ) ?? []
        ),
        ...Array.from(
          drawerRef.current?.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled])"
          ) ?? []
        ),
      ];
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.dispatchEvent(new Event("caravan:unlock-scroll"));
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen, closeMenu]);

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed top-0 left-0 z-[1000] hidden w-full items-center justify-between px-[calc(var(--cvw)*4.5)] py-6 lg:flex"
      >
        <a
          href="#hero-v3"
          aria-label="Caravan Technology — back to top"
          className="block h-16 w-auto shrink-0"
        >
          <CaravanLogo />
        </a>

        <div
          className={`relative flex h-[52px] items-center gap-7 px-7 text-sm font-normal text-white transition-all duration-300 ${
            scrolled
              ? "border border-white/15 bg-[#111111]/75 shadow-xl backdrop-blur-md"
              : "bg-transparent"
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#ff5f00]"
            >
              {link.label}
            </a>
          ))}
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
      <div
        ref={headerRef}
        className="fixed top-0 left-0 z-[1000] flex w-full items-center justify-between bg-[#111111]/80 px-5 py-3.5 backdrop-blur-md lg:hidden"
      >
        <a
          href="#hero-v3"
          aria-label="Caravan Technology — back to top"
          className="block h-10 w-auto"
        >
          <CaravanLogo />
        </a>
        <div className="flex items-center gap-2.5">
          <AudioOrbCanvas />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => (mobileOpen ? closeMenu() : setMobileOpen(true))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-[42px] w-[42px] cursor-pointer flex-col items-center justify-center gap-1.5 border border-white/20 bg-[#111111] transition-colors hover:border-white/50"
          >
            <span
              aria-hidden="true"
              className={`h-[1.5px] w-4 bg-white transition-transform ${
                mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              aria-hidden="true"
              className={`h-[1.5px] w-4 bg-white transition-transform ${
                mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          ref={drawerRef}
          className="fixed inset-0 z-[990] flex flex-col justify-between overflow-y-auto bg-[#111111] px-6 pt-24 pb-10 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col text-2xl font-normal">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-white transition-colors hover:text-[#ff5f00]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:info@caravantechnology.com"
            onClick={closeMenu}
            className="mt-10 flex h-12 w-full items-center justify-center gap-2 bg-[#ff5f00] text-base font-medium text-[#111111] transition-colors hover:bg-[#ff731f]"
          >
            <span className="inline-block h-1.5 w-1.5 bg-[#111111]" />
            <span>Let&apos;s Talk</span>
          </a>
        </div>
      )}
    </>
  );
}
