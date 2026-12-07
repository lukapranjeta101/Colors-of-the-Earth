import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
	title: "Contact Us | Cleveland Painting & Remodeling Contractor",
	description:
		"Get a quote from Colors of the Earth for painting or remodeling in Cleveland, Ohio and nearby suburbs. Call 440-867-3754 or send your project details.",
	alternates: { canonical: "/contact" },
	openGraph: {
		title: "Contact Us | Cleveland Painting & Remodeling Contractor",
		description:
			"Get a quote from Colors of the Earth for painting or remodeling in Cleveland, Ohio and nearby suburbs.",
		url: "/contact",
		images: [{ url: "/images/projects/kitchen-gray.webp", width: 1200, height: 900 }],
	},
};

export default function ContactPage() {
	return <ContactClient />;
}
