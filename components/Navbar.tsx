"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { contact } from "@/lib/contact";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [{ href: "/", label: "Home" }, { href: "/work", label: "Our Work" }, { href: "/pricing", label: "Services" }];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const navRef = useRef<HTMLElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        const dismiss = (event: PointerEvent) => {
            if (!navRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const escape = (event: KeyboardEvent) => {
            if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
        };
        document.addEventListener("pointerdown", dismiss);
        document.addEventListener("keydown", escape);
            return () => {
            document.removeEventListener("pointerdown", dismiss);
            document.removeEventListener("keydown", escape);
        };
    }, [open]);

    useEffect(() => {
        const desktop = window.matchMedia("(min-width: 768px)");
        const resize = () => { if (desktop.matches) setOpen(false); };
        desktop.addEventListener("change", resize);
        return () => desktop.removeEventListener("change", resize);
    }, []);

    return (
        <nav ref={navRef} aria-label="Main navigation" className="fixed top-0 inset-x-0 z-[60] bg-[#48483E] border-b border-[#FEFFFA]/10">
            <div className="relative max-w-7xl mx-auto px-4 md:px-6 h-20 md:h-24 flex items-center justify-center md:justify-between">
                <Link href="/" onClick={() => setOpen(false)} className="group rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4BE5B]">
                    <Image src="/images/brand/colors-of-the-earth-transparent.png" alt="Colors of the Earth Painting & Remodeling" width={1572} height={1001} preload sizes="(max-width: 767px) 101px, 126px" className="h-16 md:h-20 w-auto object-contain group-hover:rotate-180 group-focus-visible:rotate-180 transition-transform duration-700 ease-in-out" />
                </Link>
                <a href={contact.phoneHref} aria-label={`Call now: ${contact.phone}`} className="absolute left-4 md:hidden inline-flex min-h-11 items-center rounded-full bg-[#A4BE5B] px-3 text-xs font-bold text-[#48483E]">Call Now</a>
                <button ref={toggleRef} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen(!open)} className="absolute right-4 md:hidden flex h-12 w-12 items-center justify-center rounded-full border border-[#FEFFFA]/30 text-[#FEFFFA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A4BE5B]">
                    {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
                </button>
                <div className="hidden md:flex items-center gap-4 lg:gap-8 text-sm font-bold uppercase tracking-widest text-[#FEFFFA]">
                    {links.slice(1).map(({ href, label }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="py-3 hover:text-[#A4BE5B] transition-colors">{label}</Link>)}
                    <a href={contact.phoneHref} aria-label={`Call now: ${contact.phone}`} className="inline-flex min-h-11 items-center rounded-full bg-[#A4BE5B] px-5 py-3 text-[#48483E] hover:bg-[#FEFFFA] transition-colors">Call Now</a>
                </div>
            </div>
            <div id="mobile-navigation" hidden={!open} className="md:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-[#FEFFFA]/15 px-6 py-4 shadow-xl">
                {links.map(({ href, label }) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className={`my-1 block rounded-xl px-4 py-4 text-center text-lg font-semibold focus-visible:outline-2 focus-visible:outline-[#A4BE5B] ${pathname === href ? "bg-[#A4BE5B] text-[#48483E]" : "text-[#FEFFFA] hover:bg-[#FEFFFA]/10"}`}>{label}</Link>)}
                <a href={contact.phoneHref} onClick={() => setOpen(false)} aria-label={`Call now: ${contact.phone}`} className="my-1 block rounded-xl bg-[#A4BE5B] px-4 py-4 text-center text-lg font-semibold text-[#48483E]">Call Now</a>
            </div>
        </nav>
    );
}
