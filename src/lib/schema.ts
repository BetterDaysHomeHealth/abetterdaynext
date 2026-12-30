import { EMAIL, FAX_E164, PHONE_DISPLAY, PHONE_E164, SERVICE_AREA_LIST, SERVICE_AREA_NAMES } from "@/lib/site";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.jpg`,
    image: `${SITE_URL}/og-image.jpg`,
    description:
      `VDH-licensed personal care agency delivering non-skilled home care — PCA, CNA, and HHA support, meal preparation, companionship, respite care, light housekeeping, and medication reminders — to families in ${SERVICE_AREA_LIST}.`,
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

// ZIP codes of each city's main USPS post office (5-digit).
const SERVICE_AREA_POSTAL_CODES: Record<(typeof SERVICE_AREA_NAMES)[number], string> = {
  "Virginia Beach": "23452",
  Norfolk: "23501",
  Chesapeake: "23320",
  Portsmouth: "23707",
  Hampton: "23670",
  "Newport News": "23607",
  Suffolk: "23434",
  Carrollton: "23314",
  Williamsburg: "23185",
};

const JOB_POSTING_VALID_THROUGH_DAYS = 60;

function jobPostingValidThrough(now = new Date()): string {
  return new Date(
    now.getTime() + JOB_POSTING_VALID_THROUGH_DAYS * 24 * 60 * 60 * 1000,
  ).toISOString();
}

const CAREGIVER_JOB_DESCRIPTION = [
  "<p>Better Days Home Health is hiring caregivers for non-skilled personal care in clients' homes across Hampton Roads, VA. This evergreen opening covers Personal Care Aide (PCA), Certified Nursing Assistant (CNA), and Home Health Aide (HHA) personal care work.</p>",
  "<p>Caregivers help with bathing, grooming, dressing, toileting, meal preparation, companionship, respite care, medication reminders, and light housekeeping. This is non-skilled personal care only. The role does not include skilled nursing, wound care, IV therapy, or other medical or clinical care.</p>",
  "<p>All shifts are available, including days, evenings, overnights, and weekends. Full-time and part-time schedules are offered. Competitive hourly pay, discussed during your interview.</p>",
  "<p>Applicants may apply while still finishing training. CNA applicants need an active Virginia CNA certification. HHA applicants need HHA certification or equivalent training. Reliable, compassionate caregivers who can support daily living at home are encouraged to apply.</p>",
  `<p>Apply directly at ${SITE_URL}/careers or call ${PHONE_DISPLAY}.</p>`,
].join("");

export function jobPostingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: "Personal Care Aide (PCA) / Caregiver — All Shifts",
    description: CAREGIVER_JOB_DESCRIPTION,
    identifier: {
      "@type": "PropertyValue",
      name: SITE_NAME,
      value: "BDHH-CAREGIVER-HR-VA",
    },
    datePosted: "2026-12-26",
    validThrough: jobPostingValidThrough(),
    employmentType: ["FULL_TIME", "PART_TIME"],
    directApply: true,
    url: `${SITE_URL}/careers`,
    hiringOrganization: {
      "@type": "Organization",
      name: SITE_NAME,
      sameAs: SITE_URL,
      logo: `${SITE_URL}/logo.jpg`,
    },
    jobLocation: SERVICE_AREA_NAMES.map((addressLocality) => ({
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality,
        addressRegion: "VA",
        postalCode: SERVICE_AREA_POSTAL_CODES[addressLocality],
        addressCountry: "US",
      },
    })),
  };
}
