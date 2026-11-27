"use client";

import { useEffect, useState } from "react";

export function CustomScrollbar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const thumbHeight = 64;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 z-[9999] hidden h-screen w-[5px] bg-white/5 md:block"
    >
      <div
        className="w-full bg-gradient-to-b from-[#ff5f00] to-[#ff2a00] transition-transform duration-75 will-change-transform"
        style={{
          height: `${thumbHeight}px`,
          transform: `translateY(calc(${progress} * (100vh - ${thumbHeight}px)))`,
        }}
      />
    </div>
  );
}
