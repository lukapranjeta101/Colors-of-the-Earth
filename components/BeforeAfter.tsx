"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export default function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const phase = useRef(0);
  const playing = !paused && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    let previous: number | undefined;
    const tick = (time: number) => {
      if (previous !== undefined) phase.current += Math.min(time - previous, 64) / 12000 * Math.PI * 2;
      previous = time;
      setPosition(50 + 42 * Math.sin(phase.current));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <figure className="mx-auto w-full max-w-[520px]">
      <div className="relative aspect-square overflow-hidden rounded-3xl shadow-[0_16px_48px_-20px_rgba(72,72,62,0.35)] ring-1 ring-[#48483E]/10 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[#48483E]">
        <Image src="/images/projects/deckimage.jpeg" alt="Rebuilt wooden entry deck with new stairs and railings beside the home" fill preload sizes="(max-width: 567px) calc(100vw - 48px), 520px" className="object-contain" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image src="/images/projects/deck-before-generated.jpeg" alt="AI-generated illustration of a weathered deck with peeling white paint before renovation" fill preload sizes="(max-width: 567px) calc(100vw - 48px), 520px" className="object-contain" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-4 flex justify-between sm:inset-x-6 sm:top-6">
          <span className="rounded-full bg-[#F7F5EF]/95 px-4 py-2 text-sm font-bold text-[#48483E] shadow-sm">Before</span>
          <span className="rounded-full bg-[#A4BE5B] px-4 py-2 text-sm font-bold text-[#48483E] shadow-sm">After</span>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.2)]" style={{ left: `${position}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-[#F7F5EF] text-[#48483E] shadow-lg">
            <ChevronLeft size={18} /><ChevronRight size={18} />
          </span>
        </div>
        <input
          type="range" min={0} max={100} step={0.1} value={position}
          aria-label="Compare before and after deck images"
          aria-valuetext={`${Math.round(position)} percent before image visible`}
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
          onPointerDown={() => setPaused(true)}
          onKeyDown={() => setPaused(true)}
          onChange={(event) => {
            const next = Number(event.target.value);
            setPaused(true);
            setPosition(next);
            phase.current = Math.asin(Math.max(-1, Math.min(1, (next - 50) / 42)));
          }}
        />
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-[#48483E]/70">
        <p className="font-semibold text-[#48483E]">A fresh start for a weathered deck.</p>
        {!reducedMotion && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={playing ? "Pause automatic comparison" : "Play automatic comparison"} className="flex shrink-0 items-center gap-2 rounded-full border border-[#48483E]/20 px-3 py-2 text-xs font-semibold text-[#48483E] transition-colors hover:bg-[#48483E]/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#48483E]">
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? "Pause" : "Play"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
