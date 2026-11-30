import Image from "next/image";

export default function BeforeAfter() {
  return (
    <figure className="w-full">
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {[
          { label: "Before", src: "deck-before", alt: "Original deck with peeling paint and weathered wood railings" },
          { label: "After", src: "deck-after", alt: "The deck rebuilt with new wood, railings and stairs" },
        ].map((photo) => (
          <div key={photo.src} className="relative aspect-[3/5] overflow-hidden rounded-2xl bg-[#48483E]/10">
            <Image src={`/images/projects/${photo.src}.webp`} alt={photo.alt} fill preload sizes="(max-width: 1023px) 46vw, 24vw" className="object-cover" />
            <span className="absolute left-3 top-3 rounded-full bg-[#F7F5EF] px-4 py-2 text-sm font-bold text-[#48483E] shadow-sm">{photo.label}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-center text-sm text-[#48483E]/70">
        <span className="font-semibold">A fresh start for a weathered deck.</span>
        <span>Our work, from start to finish.</span>
      </figcaption>
    </figure>
  );
}
