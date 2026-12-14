import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Appliance Leak & Overflow Water Damage McDonough, GA | Washer, Fridge",
  description: "Washer overflow, dishwasher leak or fridge line leak in McDonough? We dry the floors, cabinets and the ceiling below, any hour. Call (470) 745-9798.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/appliance-leak-water-damage/" },
  openGraph: {
    title: "Appliance Leak & Overflow Water Damage McDonough, GA | Washer, Fridge",
    description: "Washer overflow, dishwasher leak or fridge line leak in McDonough? We dry the floors, cabinets and the ceiling below, any hour. Call (470) 745-9798.",
    url: "https://mcdonoughwaterdamagerestoration.us/appliance-leak-water-damage/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-appliance-leak-water-damage-hero.jpg", alt: "Appliance leak water damage in McDonough, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Appliance Leak & Overflow Water Damage McDonough, GA | Washer, Fridge",
    description: "Washer overflow, dishwasher leak or fridge line leak in McDonough? We dry the floors, cabinets and the ceiling below, any hour. Call (470) 745-9798.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-appliance-leak-water-damage-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/appliance-leak-water-damage/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-appliance-leak-water-damage-hero.jpg" || undefined}
      heroAlt={"Appliance leak water damage in McDonough, GA" || undefined}
      secondImg={"/images/mcdonough-appliance-leak-water-damage-second.jpg" || undefined}
      secondAlt={"Washing machine leak in McDonough, GA" || undefined}
      mapPlace={"McDonough, GA"}
      mapTitle={"Map of McDonough, GA"}
      eyebrow={"McDonough, GA · Open 24 Hours"}
    />
  );
}
