"use client";

import { useEffect, useRef, useState } from "react";

export function AudioOrbCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const activeRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const toggleSound = () => {
    const next = !active;
    setActive(next);
    try {
      if (next) {
        if (!audioCtxRef.current) {
          const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new Ctx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = 110;
          gain.gain.value = 0.015;
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          audioCtxRef.current = ctx;
          gainRef.current = gain;
        } else if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        if (gainRef.current) gainRef.current.gain.value = 0.015;
      } else if (gainRef.current) {
        gainRef.current.gain.value = 0;
      }
    } catch {
      // AudioContext blocked or unavailable
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let phase = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      ctx.strokeStyle = activeRef.current ? "#ff5f00" : "#ffffff";
      ctx.lineWidth = 1.6;

      const midY = h / 2;
      const startX = 10;
      const endX = w - 10;

      for (let x = startX; x <= endX; x++) {
        const norm = (x - startX) / (endX - startX);
        const env = Math.sin(norm * Math.PI);
        const amp = activeRef.current ? Math.sin(norm * 10 + phase) * 5.5 * env : 0;
        const y = midY + amp;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      phase += 0.12;
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-label={active ? "Mute ambient sound" : "Enable ambient sound"}
      title={active ? "Sound On" : "Sound Off"}
      className="relative flex h-[42px] w-[42px] cursor-pointer items-center justify-center border border-white/20 bg-[#111111]/80 transition-colors hover:border-[#ff5f00]"
    >
      <canvas ref={canvasRef} width={42} height={42} className="block" />
    </button>
  );
}
