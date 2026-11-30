"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
            className="fixed top-0 left-0 right-0 z-50 bg-[#48483E] border-b border-[#FEFFFA]/10"
        >
            <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-4 group">
                    <Image
                        src="/images/brand/colors-of-the-earth-transparent.png"
                        alt="Colors of the Earth Painting & Remodeling"
                        width={1572}
                        height={1001}
                        preload
                        className="h-20 w-auto shrink-0 object-contain group-hover:rotate-180 group-focus-visible:rotate-180 transition-transform duration-700 ease-in-out"
                    />
                </Link>
                <div className="hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-widest text-[#FEFFFA]">
                    <Link href="/work" className="hover:text-[#A4BE5B] transition-colors">Our Work</Link>
                    <Link href="/pricing" className="hover:text-[#A4BE5B] transition-colors">Services</Link>
                    <Link href="/contact" passHref>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-[#A4BE5B] text-[#48483E] px-8 py-3 rounded-full hover:shadow-[0_4px_15px_rgba(164,190,91,0.25)] transition-shadow duration-300 cursor-pointer inline-block hover:bg-[#FEFFFA] hover:text-[#48483E]"
                        >
                            Let&apos;s Talk
                        </motion.div>
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
}
