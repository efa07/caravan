"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden={done}
      className={`pointer-events-none fixed inset-0 z-[100002] flex items-center justify-center bg-[#111111] transition-opacity duration-500 ${
        done ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="inline-grid grid-cols-3 gap-1 select-none">
        {Array.from({ length: 9 }).map((_, idx) => (
          <span
            key={idx}
            className="amicro-grid-square will-change-transform"
            style={{ animationDelay: `${(idx % 3) * 0.12 + Math.floor(idx / 3) * 0.12}s` }}
          />
        ))}
        <span className="sr-only">Loading</span>
      </div>
    </div>
  );
}
