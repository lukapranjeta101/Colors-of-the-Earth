"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectShowcase() {
    const [paused, setPaused] = useState(false);

    return (
        <section className="bg-[#F7F5EF] py-16 md:py-32 relative z-10 overflow-hidden" aria-labelledby="showcase-heading">
            <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-center md:items-end gap-6 border-b-2 border-[#48483E]/10 pb-8">
                <div>
                    <span className="justify-center md:justify-start text-sm font-bold tracking-widest uppercase text-[#48483E] mb-4 flex items-center gap-4"><span className="w-8 h-px bg-[#A4BE5B]" />Showcase</span>
                    <h2 id="showcase-heading" className="text-center md:text-left text-4xl md:text-7xl font-bold font-[family-name:var(--font-syne)] tracking-tighter">RECENT PROJECTS.</h2>
                </div>
                <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? "Resume automatic project scrolling" : "Pause automatic project scrolling"} className="showcase-pause rounded-full border border-[#48483E]/25 px-5 py-3 text-sm font-semibold text-[#48483E] transition-colors hover:bg-[#A4BE5B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#48483E]">
                    {paused ? "Resume slideshow" : "Pause slideshow"}
                </button>
            </div>
            <div className="showcase-window" data-paused={paused}>
                <div className="showcase-track">
                    {[0, 1].map((copy) => (
                        <div className="showcase-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                            {projects.map((project) => (
                                <article className="showcase-card group text-center md:text-left" key={project.id}>
                                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6 bg-[#48483E]/10">
                                        <Image src={project.img} alt={copy === 0 ? project.alt : ""} fill sizes="(max-width: 767px) 80vw, (max-width: 1023px) 400px, 500px" className="object-cover" />
                                    </div>
                                    <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-4">
                                        <div>
                                            <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-syne)] font-bold">{project.title}</h3>
                                            <p className="text-[#48483E]/80 mt-2 font-medium">{project.type}</p>
                                        </div>
                                        <Link href="/work" tabIndex={copy === 1 ? -1 : undefined} aria-label={`View our work: ${project.title}`} className="w-12 h-12 shrink-0 rounded-full border border-[#48483E]/20 flex items-center justify-center hover:bg-[#A4BE5B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#48483E]">↗</Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
