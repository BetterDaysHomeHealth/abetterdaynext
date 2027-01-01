import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SourceCapture } from "@/components/SourceCapture";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/metadata";
import { organizationJsonLd } from "@/lib/schema";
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

const siteTitle = "Non-Skilled Personal Care in Hampton Roads | Better Days";
const siteDescription =
  "VDH-licensed non-skilled personal care across Hampton Roads, VA. Private pay is welcome, with Medicaid and Sentara also accepted. Call (757) 715-7829.";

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
    description: siteDescription,
    images: [OG_IMAGE],
    url: `${SITE_URL}/`,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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
        <JsonLd data={organizationJsonLd()} />
      </head>
      <body>
        <ScrollReveal />
        <Suspense fallback={null}>
          <SourceCapture />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
