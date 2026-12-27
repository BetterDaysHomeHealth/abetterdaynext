import { EMAIL, FAX_E164, PHONE_DISPLAY, PHONE_E164, SERVICE_AREA_NAMES } from "@/lib/site";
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
        addressCountry: "US",
      },
    })),
  };
}
