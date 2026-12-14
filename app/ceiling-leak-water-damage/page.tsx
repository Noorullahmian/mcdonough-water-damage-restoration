import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ceiling Leak & Water Stain Repair McDonough, GA | Roof, Pipe, AC",
  description: "Water stain or drip in your McDonough ceiling? We find the leak, dry the attic and the ceiling, and repair it so it matches. Call (470) 745-9798, 24/7.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/ceiling-leak-water-damage/" },
  openGraph: {
    title: "Ceiling Leak & Water Stain Repair McDonough, GA | Roof, Pipe, AC",
    description: "Water stain or drip in your McDonough ceiling? We find the leak, dry the attic and the ceiling, and repair it so it matches. Call (470) 745-9798, 24/7.",
    url: "https://mcdonoughwaterdamagerestoration.us/ceiling-leak-water-damage/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-ceiling-leak-water-damage-hero.jpg", alt: "Ceiling leak water damage in McDonough, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ceiling Leak & Water Stain Repair McDonough, GA | Roof, Pipe, AC",
    description: "Water stain or drip in your McDonough ceiling? We find the leak, dry the attic and the ceiling, and repair it so it matches. Call (470) 745-9798, 24/7.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-ceiling-leak-water-damage-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/ceiling-leak-water-damage/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-ceiling-leak-water-damage-hero.jpg" || undefined}
      heroAlt={"Ceiling leak water damage in McDonough, GA" || undefined}
      secondImg={"/images/mcdonough-ceiling-leak-water-damage-second.jpg" || undefined}
      secondAlt={"Roof leak ceiling damage in McDonough, GA" || undefined}
      mapPlace={"McDonough, GA"}
      mapTitle={"Map of McDonough, GA"}
      eyebrow={"McDonough, GA · Open 24 Hours"}
    />
  );
}
