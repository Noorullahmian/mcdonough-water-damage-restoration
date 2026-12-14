import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Water Extraction & Water Damage Restoration Lovejoy, GA | 24/7",
  description: "Water on the floor in Lovejoy? Call (470) 745-9798 for emergency water removal and drying, day or night, from a crew next door in Henry County.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/water-damage-restoration-lovejoy-ga/" },
  openGraph: {
    title: "Water Extraction & Water Damage Restoration Lovejoy, GA | 24/7",
    description: "Water on the floor in Lovejoy? Call (470) 745-9798 for emergency water removal and drying, day or night, from a crew next door in Henry County.",
    url: "https://mcdonoughwaterdamagerestoration.us/water-damage-restoration-lovejoy-ga/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-water-damage-restoration-lovejoy-ga-hero.jpg", alt: "Water damage restoration in Lovejoy, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Water Extraction & Water Damage Restoration Lovejoy, GA | 24/7",
    description: "Water on the floor in Lovejoy? Call (470) 745-9798 for emergency water removal and drying, day or night, from a crew next door in Henry County.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-water-damage-restoration-lovejoy-ga-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/water-damage-restoration-lovejoy-ga/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-water-damage-restoration-lovejoy-ga-hero.jpg" || undefined}
      heroAlt={"Water damage restoration in Lovejoy, GA" || undefined}
      secondImg={"/images/mcdonough-water-damage-restoration-lovejoy-ga-second.jpg" || undefined}
      secondAlt={"Lovejoy, GA home" || undefined}
      mapPlace={"Lovejoy, GA"}
      mapTitle={"Map of Lovejoy, GA"}
      eyebrow={"Lovejoy, GA · Open 24 Hours"}
    />
  );
}
