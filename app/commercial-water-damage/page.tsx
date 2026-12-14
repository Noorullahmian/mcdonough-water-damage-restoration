import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commercial Water Damage Restoration & Repair | McDonough, GA 24/7",
  description: "Water damage at your McDonough office, store, warehouse or rental? Call (470) 745-9798. Crews dry the building, repair the damage and plan around your hours.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/commercial-water-damage/" },
  openGraph: {
    title: "Commercial Water Damage Restoration & Repair | McDonough, GA 24/7",
    description: "Water damage at your McDonough office, store, warehouse or rental? Call (470) 745-9798. Crews dry the building, repair the damage and plan around your hours.",
    url: "https://mcdonoughwaterdamagerestoration.us/commercial-water-damage/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-commercial-water-damage-hero.jpg", alt: "Commercial water damage restoration in McDonough, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial Water Damage Restoration & Repair | McDonough, GA 24/7",
    description: "Water damage at your McDonough office, store, warehouse or rental? Call (470) 745-9798. Crews dry the building, repair the damage and plan around your hours.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-commercial-water-damage-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/commercial-water-damage/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-commercial-water-damage-hero.jpg" || undefined}
      heroAlt={"Commercial water damage restoration in McDonough, GA" || undefined}
      secondImg={"/images/mcdonough-commercial-water-damage-second.jpg" || undefined}
      secondAlt={"Commercial water damage cleanup in McDonough, GA" || undefined}
      mapPlace={"McDonough, GA"}
      mapTitle={"Map of McDonough, GA"}
      eyebrow={"McDonough, GA · Open 24 Hours"}
    />
  );
}
