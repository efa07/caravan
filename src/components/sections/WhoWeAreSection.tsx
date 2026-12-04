"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const METRICS = [
  {
    index: "01",
    number: "30",
    suffix: "+",
    label: "Clients",
  },
  {
    index: "02",
    number: "100",
    suffix: "+",
    label: "Digital Experiences",
  },
  {
    index: "03",
    number: "50",
    suffix: "+",
    label: "Projects Delivered",
  },
];

type DisciplineId = "developers" | "designers" | "innovators";

const DISCIPLINES: {
  id: DisciplineId;
  label: string;
  tag: string;
  focusLabel: string;
  coords: [number, number];
}[] = [
  {
    id: "developers",
    label: "DEVELOPERS",
    tag: "01",
    focusLabel: "Engineering reliable, scalable software systems",
    coords: [0.32, 0.42],
  },
  {
    id: "designers",
    label: "DESIGNERS",
    tag: "02",
    focusLabel: "Crafting thoughtful, enduring digital interfaces",
    coords: [0.66, 0.38],
  },
  {
    id: "innovators",
    label: "INNOVATORS",
    tag: "03",
    focusLabel: "Building forward-looking digital experiences",
    coords: [0.5, 0.64],
  },
];

function StudioNetworkCanvas({
  activeDiscipline,
}: {
  activeDiscipline: DisciplineId;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const focusRef = useRef<DisciplineId>(activeDiscipline);

  useEffect(() => {
    focusRef.current = activeDiscipline;
  }, [activeDiscipline]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    let connectDist = 125;

    const annotations = [
      "CARAVAN",
      "01",
      "30+",
      "100+",
      "50+",
      "DEV",
      "DES",
      "INN",
    ];

    interface Node {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      cluster: DisciplineId;
      label?: string;
    }

    interface Streak {
      x: number;
      y: number;
      len: number;
      speed: number;
      alpha: number;
    }

    let nodes: Node[] = [];
    let streaks: Streak[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isCompact = width < 420;
      const nodeCount = isCompact ? 22 : 36;
      const streakCount = isCompact ? 10 : 16;
      connectDist = isCompact ? 92 : 130;

      const clusterKeys: DisciplineId[] = [
        "developers",
        "designers",
        "innovators",
      ];

      nodes = Array.from({ length: nodeCount }, (_, i) => {
        const cluster = clusterKeys[i % 3];
        const disc = DISCIPLINES.find((d) => d.id === cluster)!;
        const spread = isCompact ? 0.26 : 0.28;
        const bx =
          (disc.coords[0] + (Math.random() - 0.5) * spread * 2) * width;
        const by =
          (disc.coords[1] + (Math.random() - 0.5) * spread * 2) * height;
        const clampedX = Math.max(32, Math.min(width - 64, bx));
        const clampedY = Math.max(66, Math.min(height - 82, by));

        return {
          x: clampedX,
          y: clampedY,
          baseX: clampedX,
          baseY: clampedY,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: (isCompact ? 1.3 : 1.5) + Math.random() * 1.9,
          alpha: 0.4 + Math.random() * 0.55,
          cluster,
          label:
            i % (isCompact ? 6 : 5) === 0
              ? annotations[i % annotations.length]
              : undefined,
        };
      });

      streaks = Array.from({ length: streakCount }, () => ({
        x: 20 + Math.random() * Math.max(40, width - 40),
        y: Math.random() * height,
        len: (isCompact ? 36 : 52) + Math.random() * (isCompact ? 68 : 115),
        speed: 0.26 + Math.random() * 0.55,
        alpha: 0.1 + Math.random() * 0.25,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.012;

      const activeCluster = focusRef.current;
      const activeDisc = DISCIPLINES.find((d) => d.id === activeCluster)!;
      const anchorX = activeDisc.coords[0] * width;
      const anchorY = activeDisc.coords[1] * height;

      // Subtle architectural orbital ring centered near active discipline
      ctx.save();
      ctx.strokeStyle = "rgba(255, 95, 0, 0.12)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.arc(anchorX, anchorY, Math.min(width, height) * 0.22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.36,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();

      // Vertical precision light streaks
      for (const s of streaks) {
        if (!prefersReduced) {
          s.y -= s.speed;
          if (s.y + s.len < 0) {
            s.y = height + 20;
            s.x = 20 + Math.random() * Math.max(40, width - 40);
          }
        }
        const grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + s.len);
        grad.addColorStop(0, "rgba(255, 95, 0, 0)");
        grad.addColorStop(0.5, `rgba(255, 95, 0, ${s.alpha})`);
        grad.addColorStop(1, "rgba(255, 95, 0, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x, s.y + s.len);
        ctx.stroke();
      }

      // Update node positions with gentle drift + subtle pointer attraction
      for (const n of nodes) {
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;

          // Gentle spring back toward home region
          n.x += (n.baseX - n.x) * 0.004;
          n.y += (n.baseY - n.y) * 0.004;

          if (n.x < 30 || n.x > width - 60) n.vx *= -1;
          if (n.y < 64 || n.y > height - 80) n.vy *= -1;

          if (pointerRef.current.active) {
            const px = pointerRef.current.x * width;
            const py = pointerRef.current.y * height;
            const dx = px - n.x;
            const dy = py - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 1) {
              n.x += (dx / dist) * 0.35;
              n.y += (dy / dist) * 0.35;
            }
          }
        }
      }

      // Network links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const aFocused = a.cluster === activeCluster;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < connectDist) {
            const bothFocused = aFocused && b.cluster === activeCluster;
            const baseLine = (1 - dist / connectDist) * (bothFocused ? 0.42 : 0.16);
            ctx.strokeStyle = bothFocused
              ? `rgba(255, 95, 0, ${baseLine})`
              : `rgba(255, 195, 150, ${baseLine})`;
            ctx.lineWidth = bothFocused ? 1.05 : 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Pointer proximity links
      if (pointerRef.current.active && !prefersReduced) {
        const px = pointerRef.current.x * width;
        const py = pointerRef.current.y * height;
        for (const n of nodes) {
          const dist = Math.hypot(px - n.x, py - n.y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(255, 95, 0, ${(1 - dist / 130) * 0.38})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // Nodes & technical annotations
      for (const n of nodes) {
        const isFocused = n.cluster === activeCluster;
        const pulse = prefersReduced ? 1 : 0.88 + Math.sin(time * 2 + n.baseX) * 0.12;
        const radius = n.r * (isFocused ? 1.25 : 0.9) * pulse;

        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, radius * 5.5);
        glow.addColorStop(
          0,
          isFocused
            ? `rgba(255, 95, 0, ${n.alpha * 0.72})`
            : `rgba(255, 165, 100, ${n.alpha * 0.35})`
        );
        glow.addColorStop(1, "rgba(255, 95, 0, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius * 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isFocused
          ? "#ff5f00"
          : `rgba(255, 224, 200, ${n.alpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (n.label && n.x < width - 72) {
          ctx.fillStyle = isFocused
            ? "rgba(255, 190, 140, 0.85)"
            : "rgba(255, 255, 255, 0.36)";
          ctx.font = "9.5px monospace";
          ctx.fillText(n.label, n.x + 8, n.y + 3);
        }
      }

      // Active cluster crosshair marker
      ctx.save();
      ctx.strokeStyle = "rgba(255, 95, 0, 0.65)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(anchorX - 8, anchorY);
      ctx.lineTo(anchorX + 8, anchorY);
      ctx.moveTo(anchorX, anchorY - 8);
      ctx.lineTo(anchorX, anchorY + 8);
      ctx.stroke();
      ctx.restore();

      if (!prefersReduced) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    if (prefersReduced) {
      renderFrame();
    } else {
      raf = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / Math.max(1, rect.width),
      y: (e.clientY - rect.top) / Math.max(1, rect.height),
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const currentDisc = DISCIPLINES.find((d) => d.id === activeDiscipline)!;

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-black/15 bg-[#0D0F12] shadow-[0_28px_70px_-22px_rgba(0,0,0,0.38)] sm:aspect-[4/3] lg:aspect-auto lg:h-[540px]"
    >
      {/* Atmospheric glow + architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_48%_46%,rgba(255,95,0,0.18),transparent_64%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Interactive Network Canvas */}
      <canvas ref={canvasRef} className="relative z-10 block size-full" />

      {/* Precision Corner Ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 z-20 h-2.5 w-2.5 border-t border-l border-[#ff5f00]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 z-20 h-2.5 w-2.5 border-t border-r border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 z-20 h-2.5 w-2.5 border-b border-l border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 z-20 h-2.5 w-2.5 border-r border-b border-[#ff5f00]/60"
      />

      {/* Top Editorial Telemetry Bar */}
      <div className="pointer-events-none absolute inset-x-5 top-4 z-20 flex items-center justify-between font-mono-code text-[10px] tracking-[0.14em] text-white/50 uppercase sm:inset-x-6 sm:top-5 sm:text-[11px]">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f00]" />
          CARAVAN TECHNOLOGY
        </span>
        <span className="hidden text-white/35 sm:inline">01 / STUDIO</span>
      </div>

      {/* Bottom Integrated Cluster Readout */}
      <div className="pointer-events-none absolute inset-x-5 bottom-4 z-20 flex items-end justify-between gap-4 border-t border-white/10 pt-3 font-mono-code text-[10px] sm:inset-x-6 sm:bottom-5 sm:text-[11px]">
        <div className="space-y-0.5">
          <span className="block tracking-wider text-[#ff5f00]">
            [{currentDisc.tag}] · {currentDisc.label}
          </span>
          <span className="block text-white/60">{currentDisc.focusLabel}</span>
        </div>
        <span className="shrink-0 text-white/40">ABOUT US</span>
      </div>
    </div>
  );
}

export function WhoWeAreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeDiscipline, setActiveDiscipline] =
    useState<DisciplineId>("developers");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".who-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="block-effects"
      ref={sectionRef}
      aria-labelledby="who-we-are-heading"
      className="relative scroll-mt-24 overflow-x-clip border-b border-black/10 bg-[#f4f4f4] py-20 text-[#1d1d1d] sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Top Editorial Meta Strip */}
        <div className="who-reveal mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5 sm:mb-12">
          <p className="flex items-center gap-3 font-mono-code text-xs tracking-[0.2em] text-[#555555] uppercase">
            <span className="h-[2px] w-8 shrink-0 bg-[#ff5f00]" />
            <span>01 / Who we are</span>
          </p>
          <span className="font-mono-code text-[11px] tracking-[0.16em] text-[#777777] uppercase">
            Engineering &amp; Design Collective
          </span>
        </div>

        {/* Main Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Left Column: Interactive Network Visualization */}
          <div className="who-reveal relative order-2 lg:order-1 lg:col-span-6">
            <StudioNetworkCanvas activeDiscipline={activeDiscipline} />
          </div>

          {/* Right Column: Expressive Editorial Heading, Copy, Interactive Disciplines & CTAs */}
          <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-4">
            <h2
              id="who-we-are-heading"
              className="who-reveal font-display text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[0.96] font-normal tracking-[-0.04em] text-[#1d1d1d]"
            >
              <span className="block text-[#1d1d1d]">Who</span>
              <span className="block">
                we are<span className="text-[#ff5f00]">.</span>
              </span>
            </h2>

            <p className="who-reveal mt-6 max-w-[44ch] text-base leading-[1.68] text-[#4a4a4a] sm:mt-7 sm:text-[17px]">
              We are a team of passionate developers, designers, and innovators
              dedicated to creating exceptional digital experiences.
            </p>

            {/* Interactive Core Discipline Selector synced with Network Visual */}
            <div className="who-reveal mt-8 border-y border-black/10 py-4">
              <span className="mb-3 block font-mono-code text-[10px] tracking-[0.18em] text-[#777777] uppercase">
                Core Disciplines — Select to Inspect Node Cluster
              </span>
              <div
                role="tablist"
                aria-label="Core Studio Disciplines"
                className="flex flex-wrap gap-2"
              >
                {DISCIPLINES.map((disc) => {
                  const isActive = activeDiscipline === disc.id;
                  return (
                    <button
                      key={disc.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDiscipline(disc.id)}
                      onMouseEnter={() => setActiveDiscipline(disc.id)}
                      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 border px-3.5 py-1.5 font-mono-code text-[11px] tracking-[0.12em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5f00] ${
                        isActive
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-black/15 bg-white/80 text-[#333333] hover:border-[#ff5f00] hover:text-[#111111]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 transition-colors ${
                          isActive ? "bg-[#ff5f00]" : "bg-black/25"
                        }`}
                      />
                      <span>{disc.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons matching site's architectural square-dot language */}
            <div className="who-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#explore"
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-3 bg-[#111111] px-6 text-sm font-medium text-white transition-all duration-200 hover:bg-[#ff5f00] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5f00] sm:w-auto"
              >
                <span className="h-1.5 w-1.5 bg-[#ff5f00] transition-colors group-hover:bg-[#111111]" />
                <span>Meet the Team</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>

              <a
                href="#block-code"
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 border border-black/20 bg-transparent px-6 text-sm font-medium text-[#1d1d1d] transition-all duration-200 hover:border-[#ff5f00] hover:text-[#ff5f00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5f00] sm:w-auto"
              >
                <span>Discover our story</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Typography-Driven Editorial Statistics Ledger */}
        <div className="who-reveal mt-16 border-t border-black/15 pt-10 sm:mt-20 lg:mt-24">
          <div className="grid grid-cols-1 divide-y divide-black/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`group flex flex-col justify-between py-6 transition-colors sm:py-2 ${
                  idx === 0
                    ? "sm:pr-8"
                    : idx === 1
                      ? "sm:px-8"
                      : "sm:pl-8"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[11px] tracking-[0.18em] text-[#777777]">
                    {metric.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-black/15 transition-all duration-300 group-hover:w-12 group-hover:bg-[#ff5f00]"
                  />
                </div>

                <div className="mt-5 flex items-baseline gap-0.5 font-display text-[clamp(2.5rem,4vw,3.75rem)] leading-none font-normal tracking-[-0.04em] text-[#1d1d1d] tabular-nums">
                  <span>{metric.number}</span>
                  <span className="text-[#ff5f00]">{metric.suffix}</span>
                </div>

                <div className="mt-3">
                  <p className="text-sm font-medium text-[#1d1d1d]">
                    {metric.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
