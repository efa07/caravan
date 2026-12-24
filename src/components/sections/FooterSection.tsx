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

export function FooterSection() {
  return (
    <footer
      id="footer"
      aria-labelledby="footer-heading"
      className="relative z-20 w-full overflow-x-clip py-[calc(var(--cvw)*7)] text-white section-x max-md:pt-24 max-md:pb-16"
    >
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
          <span>Addis Ababa, Ethiopia</span>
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

        {/* Bottom Copyright */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>© 2026 Caravan Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
