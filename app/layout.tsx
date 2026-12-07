import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import ScrollToTop from "@/components/ScrollToTop";
import "./globals.css";
import Footer from "@/components/Footer";
import { business, siteUrl } from "@/lib/site";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

const title = "Colors of the Earth | Painting & Remodeling in Cleveland, OH";
const description =
	"Colors of the Earth Painting and Remodeling provides quality interior/exterior painting, kitchen and bathroom remodeling, and home renovation services for homeowners across Cleveland, Ohio and surrounding suburbs.";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: title,
		template: "%s | Colors of the Earth",
	},
	description,
	keywords: [
		"painting and remodeling Cleveland",
		"house painter Cleveland Ohio",
		"kitchen remodeling Cleveland",
		"bathroom remodeling Cleveland",
		"exterior painting Cleveland",
		"interior painting Cleveland",
		"home remodeling contractor Cleveland",
	],
	authors: [{ name: business.name }],
	alternates: { canonical: "/" },
	robots: { index: true, follow: true },
	openGraph: {
		type: "website",
		locale: "en_US",
		url: siteUrl,
		siteName: business.shortName,
		title,
		description,
		images: [
			{
				url: "/images/projects/exterior-blue.webp",
				width: 1200,
				height: 900,
				alt: "Colors of the Earth painting and remodeling project in Cleveland, Ohio",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: ["/images/projects/exterior-blue.webp"],
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: "#335B46",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	const localBusinessSchema = {
		"@context": "https://schema.org",
		"@type": "HomeAndConstructionBusiness",
		name: business.name,
		alternateName: business.shortName,
		description: business.description,
		url: siteUrl,
		telephone: business.telephone,
		email: business.email,
		priceRange: business.priceRange,
		image: `${siteUrl}/images/projects/exterior-blue.webp`,
		areaServed: business.areaServed.map((city) => ({
			"@type": "City",
			name: `${city}, ${business.addressRegion}`,
		})),
		address: {
			"@type": "PostalAddress",
			addressLocality: business.addressLocality,
			addressRegion: business.addressRegion,
			addressCountry: "US",
		},
		makesOffer: [
			{ "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior and Exterior Painting" } },
			{ "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen and Bathroom Remodeling" } },
		],
	};

	return (
		<html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
				/>
			</head>
			<body className={`${syne.variable} ${dmSans.variable} font-sans bg-[#F7F5EF] text-[#48483E] overflow-x-hidden selection:bg-[#A4BE5B] selection:text-[#48483E]`}>
				<Navbar />
				<main id="main-content" className="pt-20 md:pt-24 min-h-screen">
					{children}
				</main>
				<ScrollToTop />
				<Footer />
			</body>
		</html>
	);
}
