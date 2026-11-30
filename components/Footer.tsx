import Link from "next/link";
import Image from "next/image";
export default function Footer() {
    return (
        <footer className="bg-[#48483E] text-[#FEFFFA] py-12 md:py-20 text-center md:text-left border-t border-[#FEFFFA]/15">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="md:col-span-2">
                    {/* Business logo */}
                    <div className="flex justify-center md:justify-start items-center gap-4 mb-6">
                        <Image
                            src="/images/brand/colors-of-the-earth-transparent.png"
                            alt="Colors of the Earth Painting & Remodeling"
                            width={1572}
                            height={1001}
                            className="h-auto w-60 max-w-full"
                        />
                    </div>
                    <p className="text-[#FEFFFA]/80 max-w-sm mx-auto md:mx-0 text-sm leading-relaxed">
                        Quality painting and remodeling for homeowners in Cleveland, Ohio. Bringing new life to your home, one project at a time.
                    </p>
                </div>

                <div>
                    <h4 className="font-[family-name:var(--font-syne)] font-bold text-lg mb-6">Navigation</h4>
                    <ul className="space-y-4 text-sm text-[#FEFFFA]/80 font-medium">
                        <li><Link href="/" className="inline-flex min-h-11 items-center hover:text-[#A4BE5B] transition-colors">Home</Link></li>
                        <li><Link href="/work" className="inline-flex min-h-11 items-center hover:text-[#A4BE5B] transition-colors">Our Work</Link></li>
                        <li><Link href="/pricing" className="inline-flex min-h-11 items-center hover:text-[#A4BE5B] transition-colors">Services</Link></li>
                        <li><Link href="/contact" className="inline-flex min-h-11 items-center hover:text-[#A4BE5B] transition-colors">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-[family-name:var(--font-syne)] font-bold text-lg mb-6">Socials</h4>
                    <ul className="space-y-4 text-sm text-[#FEFFFA]/80 font-medium">
                        <li><a href="#" className="inline-flex min-h-11 items-center hover:text-[#A4BE5B] transition-colors">Facebook ↗</a></li>
                        <li><a href="#" className="inline-flex min-h-11 items-center hover:text-[#A4BE5B] transition-colors">Instagram ↗</a></li>
                        <li><a href="#" className="inline-flex min-h-11 items-center hover:text-[#A4BE5B] transition-colors">Google ↗</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 border-t border-[#FEFFFA]/15 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#FEFFFA]/80 font-medium tracking-widest uppercase">
                <p>© {new Date().getFullYear()} Colors of the Earth Painting and Remodeling. All rights reserved.</p>
                <p className="mt-4 md:mt-0">Cleveland, Ohio</p>
            </div>
        </footer>
    );
}
