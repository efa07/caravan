import { ConstellationField } from "@/shaders/constellation-field/ConstellationField";
import { CrtBackgroundScene } from "@/shaders/crt/CrtBackgroundScene";
import { DiagnosticsPanel } from "@/shaders/diagnostics-panel/DiagnosticsPanel";

const SCREENS = [
  {
    id: "block-effects",
    index: "01",
    label: "Who we are",
    title: "Who we are.",
    body: "We are a team of passionate developers, designers, and innovators dedicated to creating exceptional digital experiences.",
  },
  {
    id: "block-code",
    index: "02",
    label: "What we build",
    title: "What we build.",
    body: "Arho Technology builds innovative software, AI solutions, mobile apps, and cloud infrastructure. Trusted by 30+ clients across Ethiopia.",
  },
  {
    id: "block-tune",
    index: "03",
    label: "Quality Assured",
    title: "Quality Assured.",
    body: "We prioritize 'Quality Assured' as a core pillar. Our team follows rigorous testing and quality control processes to ensure flawless delivery and high-performance software.",
  },
];

function ScreenVisual({ id }: { id: string }) {
  if (id === "block-tune") {
    return (
      <CrtBackgroundScene
        variant="terminal"
        speed={1.00}
        typeSpeed={1.00}
        motion={1.00}
        hue={-109}
        saturation={1.00}
        brightness={1.00}
        opacity={1.00}
      />
    );
  }

  if (id === "block-code") {
    return (
      <DiagnosticsPanel
        variant="layers"
        mode="dark"
        speed={1.00}
        size={1.00}
        opacity={1.00}
        hue={0}
        saturation={1.00}
        brightness={1.00}
      />
    );
  }

  return (
    <ConstellationField
      variant="particle-drift"
      mode="dark"
      speed={1.00}
      size={1.00}
      length={1.00}
      density={1.00}
      opacity={1.00}
      hue={180}
      saturation={1.00}
      brightness={1.00}
    />
  );
}

export function InteractiveShowcaseSection() {
  return (
    <>
      {/* Intro screen */}
      <section
        id="showcase"
        className="relative isolate scroll-mt-24 bg-[#f4f4f4] pt-[9%] pb-20 text-[#1d1d1d] section-x"
      >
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

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {SCREENS.map((screen) => (
            <a
              key={screen.id}
              href={`#${screen.id}`}
              className="font-display text-lg text-[#1d1d1d] transition-colors duration-300 hover:text-[#ff5f00] md:text-2xl"
            >
              {screen.label}
            </a>
          ))}
        </div>
      </section>

      {/* One full screen per link */}
      {SCREENS.map((screen) => (
        <section
          key={screen.id}
          id={screen.id}
          className="relative flex min-h-svh scroll-mt-24 items-center border-b border-black/10 bg-[#f4f4f4] py-24 text-[#1d1d1d] section-x"
        >
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left: screen visual */}
            <div className="relative order-2 h-[320px] w-full overflow-hidden border border-black/10 bg-[#030509] md:h-[420px] lg:order-1 lg:h-[540px]">
              <div className="shader-frame pointer-events-none">
                <ScreenVisual id={screen.id} />
              </div>
            </div>

            {/* Right: copy */}
            <div className="order-1 lg:order-2">
              <p className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#999999] uppercase">
                <span className="h-px w-8 bg-[#ff5f00]" />
                {screen.index} / {screen.label}
              </p>
              <h3 className="mt-5 font-display text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[1.02] font-normal tracking-[-0.03em]">
                {screen.title}
              </h3>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#666666]">
                {screen.body}
              </p>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
