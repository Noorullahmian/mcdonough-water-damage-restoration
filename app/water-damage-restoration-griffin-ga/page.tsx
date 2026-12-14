import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Water Damage Restoration in Griffin, GA | Mold & Flood Cleanup 24/7",
  description: "Water damage or mold in Griffin? Call (470) 745-9798. Local crews pull out the water, dry your home and remove mold, any hour.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/water-damage-restoration-griffin-ga/" },
  openGraph: {
    title: "Water Damage Restoration in Griffin, GA | Mold & Flood Cleanup 24/7",
    description: "Water damage or mold in Griffin? Call (470) 745-9798. Local crews pull out the water, dry your home and remove mold, any hour.",
    url: "https://mcdonoughwaterdamagerestoration.us/water-damage-restoration-griffin-ga/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-water-damage-restoration-griffin-ga-hero.jpg", alt: "Water damage restoration in Griffin, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Water Damage Restoration in Griffin, GA | Mold & Flood Cleanup 24/7",
    description: "Water damage or mold in Griffin? Call (470) 745-9798. Local crews pull out the water, dry your home and remove mold, any hour.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-water-damage-restoration-griffin-ga-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/water-damage-restoration-griffin-ga/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-water-damage-restoration-griffin-ga-hero.jpg" || undefined}
      heroAlt={"Water damage restoration in Griffin, GA" || undefined}
      secondImg={"/images/mcdonough-water-damage-restoration-griffin-ga-second.jpg" || undefined}
      secondAlt={"Griffin, GA home" || undefined}
      mapPlace={"Griffin, GA"}
      mapTitle={"Map of Griffin, GA"}
      eyebrow={"Griffin, GA · Open 24 Hours"}
    />
  );
}
