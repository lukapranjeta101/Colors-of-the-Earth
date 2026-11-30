"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, Variants, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";
import ProjectShowcase from "@/components/ProjectShowcase";

const customEase = [0.76, 0, 0.24, 1] as const;

const reveal: Variants = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.8, // Cut down from 1s
			ease: customEase
		}
	}
};

const viewProps = { once: true, margin: "0px 0px -100px 0px" };

// 1. GLOBAL NOISE TEXTURE
const Noise = () => (
	<div className="pointer-events-none fixed inset-0 z-[100] h-full w-full opacity-[0.04] mix-blend-difference">
		<svg viewBox="0 0 200 200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
			<filter id="noiseFilter">
				<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
			</filter>
			<rect width="100%" height="100%" filter="url(#noiseFilter)" />
		</svg>
	</div>
);

// 2. TRUE PARALLAX IMAGE COMPONENT
const ParallaxImage = ({ src, alt, className }: { src: string, alt: string, className?: string }) => {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
	const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

	return (
		<div ref={ref} className={`relative overflow-hidden ${className}`}>
			<motion.div style={{ y }} className="parallax-media absolute inset-0 w-full h-[130%] -top-[15%] will-change-transform"><Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, 65vw" className="object-cover" /></motion.div>
			<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
		</div>
	);
};

// 3. ARCHITECTURAL GRAPHICS COMPONENTS
const Crosshair = ({ className }: { className?: string }) => (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={`absolute text-[#48483E]/20 pointer-events-none ${className}`}>
		<path d="M12 0V24M0 12H24" stroke="currentColor" strokeWidth="1" />
	</svg>
);

const CircularText = ({ className }: { className?: string }) => (
	<motion.div
		animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
		className={`absolute pointer-events-none transform-gpu ${className}`}
	>
		<svg viewBox="0 0 100 100" width="120" height="120" className="text-[#48483E]/80 fill-current">
			<path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
			<text fontSize="11" fontWeight="bold" letterSpacing="3">
				<textPath href="#circlePath" startOffset="0%">QUALITY CRAFTSMANSHIP • COLORS OF THE EARTH •</textPath>
			</text>
		</svg>
	</motion.div>
);

const WireframeGlobe = ({ className }: { className?: string }) => (
	<motion.div
		animate={{ rotateY: 360, rotateX: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
		className={`absolute pointer-events-none transform-gpu text-[#F7F5EF]/10 ${className}`}
	>
		<svg width="150" height="150" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
			<circle cx="50" cy="50" r="45" />
			<ellipse cx="50" cy="50" rx="45" ry="15" />
			<ellipse cx="50" cy="50" rx="15" ry="45" />
			<path d="M5 50H95M50 5V95" />
		</svg>
	</motion.div>
);


export default function Home() {

	return (
		<div className="w-full relative home-page">
			<Noise />

            {/* Real project photography leads the homepage. */}
            <section className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:min-h-[740px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-16">
                <div>
                    <h1 className="text-[15vw] sm:text-[6rem] lg:text-[6.5rem] font-bold font-[family-name:var(--font-syne)] leading-[0.9] tracking-tighter text-[#48483E]">BRINGING<br />NEW LIFE.</h1>
                    <p className="mx-auto lg:mx-0 mt-8 max-w-lg text-lg leading-relaxed text-[#48483E]/70">Quality painting and remodeling in Cleveland, Ohio. Helping homeowners transform their spaces with quality craftsmanship at affordable prices.</p>
                    <div className="mt-8 flex flex-wrap justify-center lg:justify-start items-center gap-6">
                        <Link href="/work" className="rounded-full bg-[#A4BE5B] px-8 py-4 font-bold text-[#48483E] transition-colors hover:bg-[#48483E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4BE5B] hover:text-[#FEFFFA]">See Our Work</Link>
                        <Link href="/contact" className="border-b border-[#A4BE5B] py-2 font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4BE5B]">Get In Touch</Link>
                    </div>
                </div>
                <BeforeAfter />
            </section>

			{/* 2. THE PHILOSOPHY */}
			<section className="bg-[#F7F5EF] py-16 md:py-32 border-t border-[#48483E]/5 relative z-10 overflow-hidden">
				{/* Graphic: Circular Text rotating in the background */}
				<CircularText className="-left-10 top-20 hidden lg:block" />

				<div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center relative z-10">
					<motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={viewProps} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }} className="w-full shadow-2xl rounded-3xl overflow-hidden transform-gpu will-change-transform">
						<ParallaxImage src="/images/projects/painting-in-progress.webp" alt="Colors of the Earth painter working on a blue home exterior" className="aspect-[4/5] bg-gray-200" />
					</motion.div>

					<motion.div initial="hidden" whileInView="visible" viewport={viewProps} variants={reveal}>
						<span className="text-sm font-bold tracking-widest uppercase text-[#48483E] mb-6 flex items-center gap-4">
							<span className="w-12 h-px bg-[#A4BE5B]"></span> Our Philosophy
						</span>
						<h2 className="text-4xl md:text-7xl font-bold font-[family-name:var(--font-syne)] tracking-tighter mb-8 leading-tight">
							QUALITY WORK. FAIR PRICES.
						</h2>
						<p className="text-[#48483E]/70 text-lg leading-relaxed mb-6 font-medium">
							At Colors of the Earth, we believe every home deserves quality work and attention to detail.
						</p>
						<p className="text-[#48483E]/70 text-lg leading-relaxed mb-10 font-medium">
							For seven years, we&apos;ve helped Cleveland homeowners improve their spaces through painting and remodeling, at a price that makes sense.
						</p>
						<Link href="/pricing" className="border-b-2 border-[#A4BE5B] pb-1 text-[#48483E] font-bold uppercase tracking-widest text-sm hover:opacity-50 transition-opacity">
							See Our Services
						</Link>
					</motion.div>
				</div>
			</section>

			{/* MASSIVE PARALLAX BREAK */}
			<section className="w-full h-[45svh] md:h-[80vh] relative overflow-hidden bg-[#48483E]">
				<ParallaxImage src="/images/projects/exterior-porch.webp" alt="Newly painted home exterior" className="absolute inset-0 w-full h-full opacity-60" />
				<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
					<motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={viewProps} transition={{ duration: 1 }} className="px-5 text-center text-[#FEFFFA] text-4xl md:text-9xl font-bold font-[family-name:var(--font-syne)] tracking-tighter mix-blend-overlay transform-gpu will-change-transform">
						ATTENTION TO DETAIL.
					</motion.h2>
				</div>
			</section>

			{/* 3. TECHNICAL ARCHITECTURE */}
			<section className="bg-[#F7F5EF] text-[#48483E] py-16 md:py-32 relative z-10 overflow-hidden">
				<div className="absolute inset-0 bg-[linear-gradient(to_right,#48483e0a_1px,transparent_1px),linear-gradient(to_bottom,#48483e0a_1px,transparent_1px)] bg-[size:40px_40px]"></div>

				{/* Graphic: Rotating 3D Wireframe Globe */}
				<WireframeGlobe className="-right-10 top-1/2 -translate-y-1/2 opacity-50 hidden lg:block" />

				<div className="max-w-7xl mx-auto px-6 relative z-10">
					<motion.div initial="hidden" whileInView="visible" viewport={viewProps} variants={reveal} className="mb-20 text-center">
						<h2 className="text-4xl md:text-7xl font-bold font-[family-name:var(--font-syne)] tracking-tighter mb-6">BUILT ON <span className="text-[#48483E]">EXPERIENCE.</span></h2>
						<p className="text-[#48483E]/80 max-w-2xl mx-auto text-lg font-medium">Every project matters. We bring years of hands-on experience to every home we work on, with an eye for detail and a commitment to doing the job right.</p>
					</motion.div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
						{[
							{ stat: "7", label: "Years in Business", desc: "Proudly serving homeowners across Cleveland." },
							{ stat: "Local", label: "Cleveland-Based", desc: "Based right here in Cleveland, Ohio." },
							{ stat: "Fair", label: "Honest Pricing", desc: "Quality craftsmanship at prices that make sense." },
							{ stat: "Full", label: "Full-Service", desc: "From painting to remodeling, we handle it all." }
						].map((metric, idx) => (
							<motion.div
								key={metric.label}
								initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewProps} transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] as const }}
								className="border border-[#A4BE5B]/20 p-8 rounded-3xl bg-[#F7F5EF]/50 backdrop-blur-md hover:border-[#A4BE5B]/50 hover:bg-[#A4BE5B]/10 transition-colors group relative overflow-hidden transform-gpu will-change-transform"
							>
								<div className="absolute inset-0 bg-gradient-to-br from-[#A4BE5B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
								<div className="text-4xl md:text-5xl font-[family-name:var(--font-syne)] font-bold text-[#48483E] mb-4 relative z-10">{metric.stat}</div>
								<div className="font-bold uppercase tracking-widest text-sm text-[#48483E] mb-4 relative z-10">{metric.label}</div>
								<p className="text-[#48483E]/80 text-sm leading-relaxed relative z-10">{metric.desc}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<ProjectShowcase />

			{/* 5. MASSIVE CALL TO ACTION */}
			<section className="bg-[#F7F5EF] py-20 md:py-40 rounded-t-[3rem] border-t border-[#A4BE5B]/10 relative z-20 overflow-hidden">
				{/* Graphic: Massive Watermark Crosshair in background */}
				<Crosshair className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 text-[#48483E]/5 opacity-50 scale-[3]" />

				<div className="max-w-7xl mx-auto px-6 text-center relative z-10">
					<motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={viewProps} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }} className="text-4xl md:text-8xl font-bold font-[family-name:var(--font-syne)] tracking-tighter mb-12 uppercase leading-none transform-gpu will-change-transform">
						Ready to transform <br /> your <span className="text-[#48483E]">home?</span>
					</motion.h2>
					<motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewProps} transition={{ duration: 0.8, delay: 0.2 }}>
						<Link href="/contact" passHref>
							<motion.div whileHover={{ y: -8 }} whileTap={{ y: 2 }} className="inline-block bg-[#A4BE5B] text-[#48483E] px-12 py-5 rounded-full font-bold text-lg hover:shadow-[0_20px_40px_rgba(164,190,91,0.35)] transition-all duration-300 cursor-pointer transform-gpu will-change-transform hover:bg-[#48483E] hover:text-[#FEFFFA]">
								Start Your Project
							</motion.div>
						</Link>
					</motion.div>
				</div>
			</section>

		</div>
	);
}
