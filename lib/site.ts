// Vercel redirects the apex domain to www (308) — canonical/OG/schema/sitemap
// URLs must match that resolved host, or Google sees a mismatched signal.
export const siteUrl = "https://www.colorsoftheearthllc.com";

export const business = {
    name: "Colors of the Earth Painting and Remodeling",
    shortName: "Colors of the Earth",
    description:
        "Colors of the Earth Painting and Remodeling provides quality interior and exterior painting, kitchen and bathroom remodeling, and home renovation services for homeowners across Greater Cleveland, Ohio.",
    telephone: "+14408673754",
    phoneDisplay: "440-867-3754",
    email: "JDaugherty1994@gmail.com",
    addressLocality: "Cleveland",
    addressRegion: "OH",
    priceRange: "$$",
    yearsInBusiness: 7,
    // Service-area business (no public storefront) — west side through
    // east side of Greater Cleveland per Joel.
    areaServed: [
        "Cleveland",
        "Lakewood",
        "Rocky River",
        "Westlake",
        "Bay Village",
        "Cleveland Heights",
        "Shaker Heights",
        "Euclid",
        "Richmond Heights",
        "Willoughby",
        "Willoughby Hills",
        "Mentor",
        "Painesville",
        "Beachwood",
    ],
};
