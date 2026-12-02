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
          <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#999999] uppercase">
                <span className="h-px w-8 bg-[#ff5f00]" />
                {screen.index} / {screen.label}
              </p>
            </div>
            <div className="lg:col-span-9">
              <h3 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-normal tracking-[-0.03em]">
                {screen.title}
              </h3>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#666666]">
                {screen.body}
              </p>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
