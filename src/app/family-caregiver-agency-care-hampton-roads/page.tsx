import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, SITE_URL } from "@/lib/metadata";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const PAGE_PATH = "/family-caregiver-agency-care-hampton-roads";
const PAGE_TITLE = "Caring for a Loved One at Home? | Better Days Home Health";
const PAGE_DESCRIPTION =
  "If your family used Moms in Motion, your Medicaid services continue, and you have options. We accept Sentara, Aetna, Anthem, Humana, and private pay.";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const metadata = pageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
});

export default function FamilyCaregiverAgencyCarePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: PAGE_TITLE,
              url: PAGE_URL,
              description: PAGE_DESCRIPTION,
              about: { "@id": ORGANIZATION_ID },
              publisher: { "@id": ORGANIZATION_ID },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Caring for a loved one at home?",
                  item: PAGE_URL,
                },
              ],
            },
          ],
        }}
      />
      <Nav />

      <section className="page-hero">
        <div className="container page-hero-content">
          <h1>Caring for a loved one at home?</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: "780px", margin: "0 auto" }}>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "1.05rem",
                lineHeight: "1.85",
                marginBottom: "28px",
              }}
            >
              If your family used Moms in Motion, your Medicaid services continue, and you have options. You can choose a new facilitator, or switch to agency care with Better Days Home Health. Some family members can work for us as W-2 aides, and our nurse provides the required training. We accept Sentara, Aetna, Anthem, Humana, and private pay.
            </p>
            <p style={{ color: "var(--navy)", fontSize: "1.05rem", lineHeight: "1.85" }}>
              Questions? Call{" "}
              <Link href={PHONE_TEL} className="btn btn-gold">
                {PHONE_DISPLAY}
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
