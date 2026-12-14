import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Water Damage Restoration Stockbridge, GA | Water Removal & Flood Cleanup 24/7",
  description: "Stockbridge water damage repair, water removal and flood cleanup for homes in 30281, from upstairs leaks to wet lower levels. Day or night, call (470) 745-9798.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/water-damage-restoration-stockbridge-ga/" },
  openGraph: {
    title: "Water Damage Restoration Stockbridge, GA | Water Removal & Flood Cleanup 24/7",
    description: "Stockbridge water damage repair, water removal and flood cleanup for homes in 30281, from upstairs leaks to wet lower levels. Day or night, call (470) 745-9798.",
    url: "https://mcdonoughwaterdamagerestoration.us/water-damage-restoration-stockbridge-ga/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-water-damage-restoration-stockbridge-ga-hero.jpg", alt: "Water damage restoration in Stockbridge, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Water Damage Restoration Stockbridge, GA | Water Removal & Flood Cleanup 24/7",
    description: "Stockbridge water damage repair, water removal and flood cleanup for homes in 30281, from upstairs leaks to wet lower levels. Day or night, call (470) 745-9798.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-water-damage-restoration-stockbridge-ga-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/water-damage-restoration-stockbridge-ga/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-water-damage-restoration-stockbridge-ga-hero.jpg" || undefined}
      heroAlt={"Water damage restoration in Stockbridge, GA" || undefined}
      secondImg={"/images/mcdonough-water-damage-restoration-stockbridge-ga-second.jpg" || undefined}
      secondAlt={"Stockbridge, GA home exterior" || undefined}
      mapPlace={"Stockbridge, GA"}
      mapTitle={"Map of Stockbridge, GA"}
      eyebrow={"Stockbridge, GA · Open 24 Hours"}
    />
  );
}
