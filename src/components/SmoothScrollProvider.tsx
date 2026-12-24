"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    const lockScroll = () => lenis.stop();
    const unlockScroll = () => lenis.start();

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("caravan:lock-scroll", lockScroll);
    window.addEventListener("caravan:unlock-scroll", unlockScroll);

    return () => {
      window.removeEventListener("caravan:lock-scroll", lockScroll);
      window.removeEventListener("caravan:unlock-scroll", unlockScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
