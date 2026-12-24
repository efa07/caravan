import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { CustomScrollbar } from "@/components/CustomScrollbar";
import { Navbar } from "@/components/Navbar";
import { StructureFlowCollection } from "@/shaders/structure-flow/StructureFlowCollection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InteractiveShowcaseSection } from "@/components/sections/InteractiveShowcaseSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { RisksComparisonSection } from "@/components/sections/RisksComparisonSection";
import { HorizontalCardsSection } from "@/components/sections/HorizontalCardsSection";
import { ExploreMomentsSection } from "@/components/sections/ExploreMomentsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <Preloader />
      <CustomScrollbar />
      <div className="shader-frame pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh">
        <StructureFlowCollection
          variant="orbital-sphere"
          speed={2.14}
          particleSize={0.015}
          particleOpacity={0.80}
          orbitOpacity={0.25}
          hue={97}
          scale={1.00}
          haloOpacity={0.20}
        />
      </div>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100003] focus:bg-[#ff5f00] focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-[#111111]"
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="relative outline-none">
        <HeroSection />
        <div className="relative z-10">
          <InteractiveShowcaseSection />
          <ManifestoSection />
          <RisksComparisonSection />
          <HorizontalCardsSection />
          <ExploreMomentsSection />
          <PricingSection />
          <FaqSection />
          <FooterSection />
        </div>
      </main>

    </SmoothScrollProvider>
  );
}
