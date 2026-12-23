import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { ScrollReveal } from "@/components/ScrollReveal";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/metadata";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteTitle =
  "Better Days Home Health | Personal Care & Non-Skilled Home Care | Hampton Roads, VA";
const siteDescription =
  "Better Days Home Health provides VDH-licensed non-skilled personal care throughout Hampton Roads, Virginia — PCA, CNA, and HHA support, meal preparation, companionship, respite care, light housekeeping, and medication reminders. Medicaid, Sentara, and private pay accepted. Call (757) 715-7829.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: siteTitle,
    description:
      "VDH-licensed home care agency delivering compassionate non-skilled personal care to families across Hampton Roads — with the warmth and dignity every patient deserves.",
    images: [OG_IMAGE],
    url: `${SITE_URL}/`,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description:
      "VDH-licensed home care agency delivering compassionate non-skilled personal care to families across Hampton Roads — with the warmth and dignity every patient deserves.",
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#1F2D45",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["MedicalOrganization", "LocalBusiness"],
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/logo.jpg`,
              image: `${SITE_URL}/og-image.jpg`,
              description:
                "VDH-licensed home care agency delivering non-skilled personal care — PCA, CNA, and HHA support, meal preparation, companionship, respite care, light housekeeping, and medication reminders — to families across Hampton Roads, Virginia.",
              telephone: "+17577157829",
              email: "admin@abetterdayforyou.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Suffolk",
                addressRegion: "VA",
                addressCountry: "US",
              },
              areaServed: [
                "Virginia Beach, VA",
                "Norfolk, VA",
                "Chesapeake, VA",
                "Portsmouth, VA",
                "Hampton, VA",
                "Newport News, VA",
                "Suffolk, VA",
                "Isle of Wight, VA",
              ],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "08:00",
                  closes: "17:00",
                },
              ],
              medicalSpecialty: "HomeHealthCare",
              sameAs: [
                "https://www.facebook.com/profile.php?id=61574818520236",
                "https://www.instagram.com/betterdayshomehealth/",
              ],
            }),
          }}
        />
      </head>
      <body>
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
