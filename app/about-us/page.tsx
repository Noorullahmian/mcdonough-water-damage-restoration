import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | McDonough Water Damage Restoration",
  description: "Who we are, how a water damage job in McDonough works from the first call to the last repair, and the Henry County towns we cover. Call (470) 745-9798.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/about-us/" },
  openGraph: {
    title: "About Us | McDonough Water Damage Restoration",
    description: "Who we are, how a water damage job in McDonough works from the first call to the last repair, and the Henry County towns we cover. Call (470) 745-9798.",
    url: "https://mcdonoughwaterdamagerestoration.us/about-us/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-about-us-hero.jpg", alt: "About McDonough Water Damage Restoration" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | McDonough Water Damage Restoration",
    description: "Who we are, how a water damage job in McDonough works from the first call to the last repair, and the Henry County towns we cover. Call (470) 745-9798.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-about-us-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/about-us/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-about-us-hero.jpg" || undefined}
      heroAlt={"About McDonough Water Damage Restoration" || undefined}
      secondImg={"/images/mcdonough-about-us-second.jpg" || undefined}
      secondAlt={"Moisture inspection in a McDonough home" || undefined}
      mapPlace={"McDonough, GA"}
      mapTitle={"Map of McDonough, GA"}
      eyebrow={"McDonough, GA · Open 24 Hours"}
    />
  );
}
