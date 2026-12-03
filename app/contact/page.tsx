"use client";
import Image from "next/image";
import { contact } from "@/lib/contact";
import { motion, Variants } from "framer-motion";

const reveal: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
};

const Noise = () => (
    <div className="pointer-events-none fixed inset-0 z-[100] h-full w-full opacity-[0.04] mix-blend-difference">
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#noiseFilter)" /></svg>
    </div>
);

const Crosshair = ({ className }: { className?: string }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={`absolute text-[#48483E]/20 pointer-events-none ${className}`}>
        <path d="M12 0V24M0 12H24" stroke="currentColor" strokeWidth="1" />
    </svg>
);

export default function Contact() {
    return (
        <div className="w-full relative min-h-screen bg-[#F7F5EF] overflow-hidden flex flex-col justify-center contact-page">
            <Noise />

            {/* Ambient Lighting */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20">
                <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-[radial-gradient(circle_at_center,rgba(164,190,91,0.15)_0%,transparent_60%)] transform-gpu" />
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]"></div>
            </div>

            <Crosshair className="top-32 left-12 hidden lg:block" />
            <Crosshair className="bottom-32 right-12 hidden lg:block" />

            <section className="relative w-full max-w-7xl mx-auto px-6 py-16 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">

                {/* Left Side: Typography */}
                <motion.div initial="hidden" animate="visible" variants={reveal} className="flex flex-col justify-center">

                    <h1 className="text-[12vw] md:text-[6rem] font-bold font-[family-name:var(--font-syne)] leading-[0.85] tracking-tighter uppercase text-[#48483E] mb-8">
                        LET&apos;S TALK <br /> <span className="text-[#48483E]">ABOUT IT.</span>
                    </h1>
                    <p className="text-xl text-[#48483E]/80 font-medium leading-relaxed max-w-md mx-auto lg:mx-0 mb-8 lg:mb-12">
                        Thinking about painting or remodeling your home? Get in touch and tell us what you have in mind.
                    </p>

                    <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-2xl"><Image src="/images/projects/kitchen-gray.webp" alt="Gray kitchen cabinetry from a Colors of the Earth remodeling project" fill sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover" /></div>

                    <div className="space-y-6">
                        <div>
                            <a href={contact.phoneHref} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#A4BE5B] px-6 py-4 font-bold text-[#48483E] transition-colors hover:bg-[#48483E] hover:text-[#FEFFFA]">Call Now: {contact.phone}</a>
                        </div>
                        <div>
                            <div className="text-xs font-bold uppercase tracking-widest text-[#48483E]/80 mb-2">Email</div>
                            <a href={contact.emailHref} className="inline-block max-w-full break-all py-2 text-lg sm:text-xl font-bold text-[#48483E] underline decoration-[#A4BE5B] underline-offset-4">{contact.email}</a>
                        </div>
                        <div>
                            <div className="text-xs font-bold uppercase tracking-widest text-[#48483E]/80 mb-2">Location</div>
                            <p className="text-xl font-bold text-[#48483E]">Cleveland, Ohio</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
                    className="bg-[#F7F5EF]/60 backdrop-blur-xl border border-[#48483E]/10 p-5 sm:p-8 lg:p-14 rounded-3xl shadow-xl"
                >
                    <form className="space-y-12">

                        <div className="relative group">
                            <input type="text" id="name" autoComplete="name" placeholder=" " className="peer w-full bg-transparent border-b-2 border-[#48483E]/10 py-4 text-xl text-[#48483E] focus:outline-none focus:border-[#A4BE5B] transition-colors" required />
                            <label htmlFor="name" className="absolute left-0 top-4 text-xl text-[#48483E]/80 font-medium transition-all duration-300 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#48483E] peer-focus:font-bold peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:font-bold cursor-text">
                                Your Name
                            </label>
                        </div>

                        <div className="relative group">
                            <input type="email" id="email" autoComplete="email" placeholder=" " className="peer w-full bg-transparent border-b-2 border-[#48483E]/10 py-4 text-xl text-[#48483E] focus:outline-none focus:border-[#A4BE5B] transition-colors" required />
                            <label htmlFor="email" className="absolute left-0 top-4 text-xl text-[#48483E]/80 font-medium transition-all duration-300 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#48483E] peer-focus:font-bold peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:font-bold cursor-text">
                                Email Address
                            </label>
                        </div>

                        <div className="relative group">
                            <textarea id="details" rows={4} placeholder=" " className="peer w-full bg-transparent border-b-2 border-[#48483E]/10 py-4 text-xl text-[#48483E] focus:outline-none focus:border-[#A4BE5B] transition-colors resize-none" required></textarea>
                            <label htmlFor="details" className="absolute left-0 top-4 text-xl text-[#48483E]/80 font-medium transition-all duration-300 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#48483E] peer-focus:font-bold peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:font-bold cursor-text">
                                Project details
                            </label>
                        </div>

                        <motion.button
                            type="submit"
                            whileHover={{ y: -4 }} whileTap={{ y: 2 }}
                            className="w-full bg-[#A4BE5B] text-[#48483E] px-4 py-4 rounded-full font-bold text-base md:text-lg uppercase tracking-widest hover:shadow-[0_15px_30px_rgba(164,190,91,0.3)] transition-shadow duration-300 transform-gpu will-change-transform hover:bg-[#48483E] hover:text-[#FEFFFA]"
                        >
                            Submit Inquiry
                        </motion.button>
                    </form>
                </motion.div>

            </section>
        </div>
    );
}
