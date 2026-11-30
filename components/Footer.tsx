import Image from "next/image";
export default function Footer() {
    return (
        <footer className="bg-[#48483E] text-[#FEFFFA] py-20 border-t border-[#FEFFFA]/15">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="md:col-span-2">
                    {/* Business logo */}
                    <div className="flex items-center gap-4 mb-6">
                        <Image
                            src="/images/brand/colors-of-the-earth-transparent.png"
                            alt="Colors of the Earth Painting & Remodeling"
                            width={1572}
                            height={1001}
                            className="h-auto w-60 max-w-full"
                        />
                    </div>
                    <p className="text-[#FEFFFA]/80 max-w-sm text-sm leading-relaxed">
                        Quality painting and remodeling for homeowners in Cleveland, Ohio. Bringing new life to your home, one project at a time.
                    </p>
                </div>

                <div>
                    <h4 className="font-[family-name:var(--font-syne)] font-bold text-lg mb-6">Navigation</h4>
                    <ul className="space-y-4 text-sm text-[#FEFFFA]/80 font-medium">
                        <li><a href="/" className="hover:text-[#A4BE5B] transition-colors">Home</a></li>
                        <li><a href="/work" className="hover:text-[#A4BE5B] transition-colors">Our Work</a></li>
                        <li><a href="/pricing" className="hover:text-[#A4BE5B] transition-colors">Services</a></li>
                        <li><a href="/contact" className="hover:text-[#A4BE5B] transition-colors">Contact</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-[family-name:var(--font-syne)] font-bold text-lg mb-6">Socials</h4>
                    <ul className="space-y-4 text-sm text-[#FEFFFA]/80 font-medium">
                        <li><a href="#" className="hover:text-[#A4BE5B] transition-colors">Facebook ↗</a></li>
                        <li><a href="#" className="hover:text-[#A4BE5B] transition-colors">Instagram ↗</a></li>
                        <li><a href="#" className="hover:text-[#A4BE5B] transition-colors">Google ↗</a></li>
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
