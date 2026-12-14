import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Emergency Water Extraction McDonough, GA | 24/7 Water Removal",
  description: "Water on the floor in McDonough? Call (470) 745-9798. A local crew pulls out the water fast, any hour, and starts drying the same day.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/emergency-water-extraction/" },
  openGraph: {
    title: "Emergency Water Extraction McDonough, GA | 24/7 Water Removal",
    description: "Water on the floor in McDonough? Call (470) 745-9798. A local crew pulls out the water fast, any hour, and starts drying the same day.",
    url: "https://mcdonoughwaterdamagerestoration.us/emergency-water-extraction/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-emergency-water-extraction-hero.jpg", alt: "Emergency water extraction in McDonough, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emergency Water Extraction McDonough, GA | 24/7 Water Removal",
    description: "Water on the floor in McDonough? Call (470) 745-9798. A local crew pulls out the water fast, any hour, and starts drying the same day.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-emergency-water-extraction-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/emergency-water-extraction/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-emergency-water-extraction-hero.jpg" || undefined}
      heroAlt={"Emergency water extraction in McDonough, GA" || undefined}
      secondImg={"/images/mcdonough-emergency-water-extraction-second.jpg" || undefined}
      secondAlt={"Water extraction from carpet in McDonough, GA" || undefined}
      mapPlace={"McDonough, GA"}
      mapTitle={"Map of McDonough, GA"}
      eyebrow={"McDonough, GA · Open 24 Hours"}
    />
  );
}
