import { EMAIL, FAX_E164, PHONE_E164, SERVICE_AREA_NAMES } from "@/lib/site";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.jpg`,
    image: `${SITE_URL}/og-image.jpg`,
    description:
      "VDH-licensed personal care agency delivering non-skilled home care — PCA, CNA, and HHA support, meal preparation, companionship, respite care, light housekeeping, and medication reminders — to families in Virginia Beach, Norfolk, Chesapeake, Portsmouth, Hampton, Newport News, Suffolk, and Carrollton.",
    telephone: PHONE_E164,
    faxNumber: FAX_E164,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Suffolk",
      addressRegion: "VA",
      addressCountry: "US",
    },
    areaServed: SERVICE_AREA_NAMES.map((name) => ({
      "@type": name === "Carrollton" ? "Place" : "City",
      name: `${name}, VA`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/profile.php?id=61574818520236",
      "https://www.instagram.com/betterdayshomehealth/",
    ],
  };
}
