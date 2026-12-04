import { WhatWeBuildSection } from "./WhatWeBuildSection";
import { WhoWeAreSection } from "./WhoWeAreSection";
import { QualityAssuredSection } from "./QualityAssuredSection";

export function InteractiveShowcaseSection() {
  return (
    <>
      {/* Intro screen */}
      <section
        id="showcase"
        className="relative isolate scroll-mt-24 bg-[#f4f4f4] pt-[9%] pb-20 text-[#1d1d1d] section-x"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 border-b border-black/10 pb-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="max-w-[200px] text-xs leading-relaxed text-[#555555]">
                Digital Innovation Hub
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(2rem,4.3vw,3.85rem)] leading-[1.08] font-normal tracking-[-0.03em]">
                A Trusted Partner for <br className="hidden md:block" />
                Businesses <span className="text-[#ff5f00]">Worldwide.</span>
              </h2>
            </div>
          </div>
        </div>
      </section>

      <WhoWeAreSection />
      <WhatWeBuildSection />
      <QualityAssuredSection />
    </>
  );
}
