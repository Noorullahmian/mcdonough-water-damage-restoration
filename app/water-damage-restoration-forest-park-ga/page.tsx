import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Water Damage Restoration Forest Park, GA | Water Extraction & Cleanup 24/7",
  description: "Water damage in Forest Park? Call (470) 745-9798. A local crew handles water extraction, flood cleanup and mold removal near Gillem and Hwy 54, any hour.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/water-damage-restoration-forest-park-ga/" },
  openGraph: {
    title: "Water Damage Restoration Forest Park, GA | Water Extraction & Cleanup 24/7",
    description: "Water damage in Forest Park? Call (470) 745-9798. A local crew handles water extraction, flood cleanup and mold removal near Gillem and Hwy 54, any hour.",
    url: "https://mcdonoughwaterdamagerestoration.us/water-damage-restoration-forest-park-ga/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-water-damage-restoration-forest-park-ga-hero.jpg", alt: "Water damage restoration in Forest Park, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Water Damage Restoration Forest Park, GA | Water Extraction & Cleanup 24/7",
    description: "Water damage in Forest Park? Call (470) 745-9798. A local crew handles water extraction, flood cleanup and mold removal near Gillem and Hwy 54, any hour.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-water-damage-restoration-forest-park-ga-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/water-damage-restoration-forest-park-ga/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-water-damage-restoration-forest-park-ga-hero.jpg" || undefined}
      heroAlt={"Water damage restoration in Forest Park, GA" || undefined}
      secondImg={"/images/mcdonough-water-damage-restoration-forest-park-ga-second.jpg" || undefined}
      secondAlt={"Forest Park, GA home" || undefined}
      mapPlace={"Forest Park, GA"}
      mapTitle={"Map of Forest Park, GA"}
      eyebrow={"Forest Park, GA · Open 24 Hours"}
    />
  );
}
