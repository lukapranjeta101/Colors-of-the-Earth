import type { Metadata } from "next";
import PricingClient from "./PricingClient";

export const metadata: Metadata = {
	title: "Painting & Remodeling Services in Cleveland, OH",
	description:
		"Interior and exterior painting, kitchen remodeling, and bathroom remodeling services for homeowners in Cleveland, Ohio. Quality craftsmanship at fair, honest prices.",
	alternates: { canonical: "/pricing" },
	openGraph: {
		title: "Painting & Remodeling Services in Cleveland, OH",
		description:
			"Interior and exterior painting, kitchen remodeling, and bathroom remodeling services for homeowners in Cleveland, Ohio.",
		url: "/pricing",
		images: [{ url: "/images/projects/kitchen-white.webp", width: 1200, height: 900 }],
	},
};

export default function PricingPage() {
	return <PricingClient />;
}
