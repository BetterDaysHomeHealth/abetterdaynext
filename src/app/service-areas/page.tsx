import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, SITE_URL } from "@/lib/metadata";
import { SERVICE_AREAS, serviceAreaPath } from "@/lib/service-areas";
import { PHONE_DISPLAY, PHONE_TEL, SERVICE_AREA_LIST } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Service Areas | Better Days Home Health | Hampton Roads, VA",
  description:
    "Better Days Home Health provides non-skilled personal care in Virginia Beach, Norfolk, Chesapeake, Portsmouth, Hampton, Newport News, Suffolk, and Carrollton.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Service Areas", item: `${SITE_URL}/service-areas` },
          ],
        }}
      />
      <Nav />

      <section className="page-hero">
        <div className="container page-hero-content">
          <span className="page-hero-badge">
            <Icon name="map-pin" /> &nbsp; Eight Named Communities
          </span>
          <h1>Where We Provide Personal Care</h1>
          <p>
            Better Days Home Health comes to homes in {SERVICE_AREA_LIST}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="city-index-grid">
            {SERVICE_AREAS.map((area) => (
              <Link key={area.slug} href={serviceAreaPath(area.slug)} className="city-index-card">
                <span className="city-index-icon">
                  <Icon name="map-pin" />
                </span>
                <h2>{area.name}</h2>
                <p>{area.hero}</p>
                <span className="city-index-link">Personal care in {area.name} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div className="cta-band-text">
              <h2>Not sure if we come to your home?</h2>
              <p>Call {PHONE_DISPLAY} and we will confirm whether we can schedule personal care at your address.</p>
            </div>
            <div className="cta-band-actions">
              <Link href={PHONE_TEL} className="cta-phone-link">
                <span className="phone-icon-wrap">
                  <Icon name="phone" />
                </span>
                {PHONE_DISPLAY}
              </Link>
              <Link href="/contact" className="btn btn-gold">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <a href="tel:7577157829" className="mobile-call-bar" aria-label="Call Better Days Home Health">
        <span className="mobile-call-icon">
          <Icon name="phone" />
        </span>
        Call Us — {PHONE_DISPLAY}
      </a>
    </>
  );
}
