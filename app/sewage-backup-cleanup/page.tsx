import PageRenderer from "../../components/PageRenderer";
import pages from "../../data/pages.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sewage Cleanup Services McDonough, GA | Sewage Backup & Damage Cleanup 24/7",
  description: "Sewage backup in your McDonough home? Stop using water and call (470) 745-9798. Our sewage cleanup crew removes it, disinfects and dries the area, any hour.",
  alternates: { canonical: "https://mcdonoughwaterdamagerestoration.us/sewage-backup-cleanup/" },
  openGraph: {
    title: "Sewage Cleanup Services McDonough, GA | Sewage Backup & Damage Cleanup 24/7",
    description: "Sewage backup in your McDonough home? Stop using water and call (470) 745-9798. Our sewage cleanup crew removes it, disinfects and dries the area, any hour.",
    url: "https://mcdonoughwaterdamagerestoration.us/sewage-backup-cleanup/",
    siteName: "McDonough Water Damage Restoration",
    type: "website",
    images: [{ url: "https://mcdonoughwaterdamagerestoration.us/images/mcdonough-sewage-backup-cleanup-hero.jpg", alt: "Sewage backup cleanup in McDonough, GA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sewage Cleanup Services McDonough, GA | Sewage Backup & Damage Cleanup 24/7",
    description: "Sewage backup in your McDonough home? Stop using water and call (470) 745-9798. Our sewage cleanup crew removes it, disinfects and dries the area, any hour.",
    images: ["https://mcdonoughwaterdamagerestoration.us/images/mcdonough-sewage-backup-cleanup-hero.jpg"],
  },
};

export default function Page() {
  const page = (pages as any[]).find((x) => x.slug === "/sewage-backup-cleanup/");
  return (
    <PageRenderer
      page={page}
      heroImg={"/images/mcdonough-sewage-backup-cleanup-hero.jpg" || undefined}
      heroAlt={"Sewage backup cleanup in McDonough, GA" || undefined}
      secondImg={"/images/mcdonough-sewage-backup-cleanup-second.jpg" || undefined}
      secondAlt={"Safe sewage cleanup in McDonough, GA" || undefined}
      mapPlace={"McDonough, GA"}
      mapTitle={"Map of McDonough, GA"}
      eyebrow={"McDonough, GA · Open 24 Hours"}
    />
  );
}
