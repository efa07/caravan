"use client";

import { useEffect, useRef } from "react";

export function AudioOrbCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    let phase = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      ctx.strokeStyle = "#ff5f00";
      ctx.lineWidth = 1.6;

      const midY = h / 2;
      const startX = 10;
      const endX = w - 10;

      for (let x = startX; x <= endX; x++) {
        const norm = (x - startX) / (endX - startX);
        const env = Math.sin(norm * Math.PI);
        const amp = Math.sin(norm * 10 + phase) * 5.5 * env;
        const y = midY + amp;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      phase += 0.12;
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    if (prefersReduced) {
      draw();
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative flex h-[42px] w-[42px] items-center justify-center border border-white/20 bg-[#111111]/80"
    >
      <canvas ref={canvasRef} width={42} height={42} className="block" />
    </div>
  );
}
