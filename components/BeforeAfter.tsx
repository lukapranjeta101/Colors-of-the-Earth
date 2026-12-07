"use client";

import Image from "next/image";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./BeforeAfter.module.css";

export default function BeforeAfter() {
  const [paused, setPaused] = useState(false);

  return (
    <figure className="mx-auto w-full max-w-[520px]">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#E9E8E1] shadow-[0_16px_48px_-20px_rgba(72,72,62,0.35)] ring-1 ring-[#48483E]/10">
        <div className="absolute inset-0 bg-[#E9E8E1]">
          <Image src="/images/projects/deck-before-expanded-v2.jpeg" alt="Original deck with peeling paint and weathered wood railings" fill preload sizes="(max-width: 567px) calc(100vw - 48px), 520px" className="object-contain" />
          <span className="absolute left-4 top-4 rounded-full bg-[#F7F5EF]/95 px-4 py-2 text-sm font-bold text-[#48483E] shadow-sm sm:left-6 sm:top-6">Before</span>
        </div>
        <div className={`absolute inset-0 bg-[#E9E8E1] ${styles.after}`} style={{ animationPlayState: paused ? "paused" : "running" }}>
          <Image src="/images/projects/deckimage.jpeg" alt="Rebuilt wooden entry deck with new stairs and railings beside the home" fill preload sizes="(max-width: 567px) calc(100vw - 48px), 520px" className="object-contain" />
          <span className="absolute left-4 top-4 rounded-full bg-[#A4BE5B] px-4 py-2 text-sm font-bold text-[#48483E] shadow-sm sm:left-6 sm:top-6">After</span>
        </div>
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-[#48483E]/70">
        <p className="font-semibold text-[#48483E]">A fresh start for a weathered deck.</p>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play automatic comparison" : "Pause automatic comparison"} className="flex shrink-0 items-center gap-2 rounded-full border border-[#48483E]/20 px-3 py-2 text-xs font-semibold text-[#48483E] transition-colors hover:bg-[#48483E]/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#48483E]">
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {paused ? "Play" : "Pause"}
        </button>
      </figcaption>
    </figure>
  );
}
