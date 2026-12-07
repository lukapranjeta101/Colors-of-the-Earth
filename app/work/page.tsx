import type { Metadata } from "next";
import WorkClient from "./WorkClient";

export const metadata: Metadata = {
	title: "Our Work | Painting & Remodeling Portfolio in Cleveland, OH",
	description:
		"Browse real painting and remodeling projects by Colors of the Earth across Cleveland, Ohio — kitchen and bathroom remodels, exterior painting, decks, and more.",
	alternates: { canonical: "/work" },
	openGraph: {
		title: "Our Work | Painting & Remodeling Portfolio in Cleveland, OH",
		description:
			"Browse real painting and remodeling projects by Colors of the Earth across Cleveland, Ohio.",
		url: "/work",
		images: [{ url: "/images/projects/kitchen-white.webp", width: 1200, height: 900 }],
	},
};

export default function WorkPage() {
	return <WorkClient />;
}
