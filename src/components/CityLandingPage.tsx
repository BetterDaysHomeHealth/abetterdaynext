import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";
import { SERVICE_AREAS, serviceAreaPath, type ServiceArea } from "@/lib/service-areas";
import { EMAIL, FAX_DISPLAY, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const services = [
  { icon: "hand-heart" as const, title: "Personal Care Aides (PCA)", desc: "Hands-on help with bathing, grooming, dressing, toileting, and personal hygiene." },
  { icon: "badge-check" as const, title: "Certified Nursing Assistants (CNA)", desc: "Personal care and daily living support from certified nursing assistants." },
  { icon: "house" as const, title: "Home Health Aides (HHA)", desc: "Personal care, light housekeeping, and daily living help as part of a home care plan." },
  { icon: "utensils" as const, title: "Meal Preparation", desc: "Planning and preparing meals at home so daily nutrition stays manageable." },
  { icon: "smile" as const, title: "Companionship", desc: "Conversation, presence, and engagement that reduce isolation at home." },
  { icon: "heart-handshake" as const, title: "Respite Care", desc: "A trusted aide steps in so family caregivers can rest, work, or run errands." },
  { icon: "sparkles" as const, title: "Light Housekeeping", desc: "Laundry, dishes, tidying, and other light tasks that keep the home safer." },
];

export function CityLandingPage({ area }: { area: ServiceArea }) {
  const path = serviceAreaPath(area.slug);
  const otherAreas = SERVICE_AREAS.filter((item) => item.slug !== area.slug);
  const placeType = area.slug === "carrollton" ? "Place" : "City";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Non-skilled personal care in ${area.name}, VA`,
        serviceType: "Non-skilled personal care",
        description: area.description,
        url: `${SITE_URL}${path}`,
        provider: {
          "@type": "LocalBusiness",
          name: SITE_NAME,
          url: SITE_URL,
          telephone: "+17577157829",
          faxNumber: "+17575387187",
          email: EMAIL,
        },
        areaServed: {
          "@type": placeType,
          name: `${area.name}, VA`,
        },
        offers: {
          "@type": "Offer",
          description:
            "Private pay is welcome. Medicaid (CCC Plus), Sentara, and most commercial insurance are also accepted.",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${SITE_URL}/service-areas` },
          { "@type": "ListItem", position: 3, name: area.name, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Nav />

      <section className="page-hero">
        <div className="container page-hero-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/service-areas">Service Areas</Link>
            <span aria-hidden="true">/</span>
            <span>{area.name}</span>
          </nav>
          <span className="page-hero-badge">
            <Icon name="map-pin" /> &nbsp; {area.regionNote}
          </span>
          <h1>Personal Care in {area.name}</h1>
          <p>{area.hero}</p>
          <div className="page-hero-actions">
            <Link href={PHONE_TEL} className="btn btn-gold">
              Call {PHONE_DISPLAY}
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Request Care
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container city-copy">
          <span className="eyebrow">Home Care in {area.name}</span>
          <h2 className="display city-heading">Non-skilled personal care, delivered at home</h2>
          {area.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "48px" }}>
            <span className="eyebrow">Services in {area.name}</span>
            <h2 className="display city-heading">What an aide can help with</h2>
            <p className="city-lead">
              Better Days Home Health provides non-skilled personal care only. Aides help with daily living;
              they do not provide skilled nursing, wound care, IV therapy, or physical therapy.
            </p>
          </div>
          <div className="city-service-grid">
            {services.map((service) => (
              <div key={service.title} className="city-service-card reveal">
                <div className="city-service-icon">
                  <Icon name={service.icon} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
          <p className="city-lead" style={{ marginTop: "28px", textAlign: "center" }}>
            See the full list on our <Link href="/services">services page</Link>, including medication reminders
            and appointment accompaniment.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="city-local-grid">
            <div>
              <span className="eyebrow">Local Care</span>
              <h2 className="display city-heading">{area.localHeading}</h2>
              {area.localBody.map((paragraph) => (
                <p key={paragraph} className="city-body">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="city-local-card">
              <h3>Homes we visit in {area.name}</h3>
              <ul>
                {area.neighborhoods.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Care is provided in the client&apos;s home. Better Days Home Health does not publish a street
                address.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "40px" }}>
            <span className="eyebrow">Payment</span>
            <h2 className="display city-heading">Private pay and insurance options</h2>
            <p className="city-lead">
              Private pay is welcome in {area.name}. Families can arrange care directly, with a schedule that
              fits the household. We also accept Medicaid (CCC Plus), Sentara, and most commercial insurance.
            </p>
          </div>
          <div className="ins-strip-cards">
            <div className="ins-strip-card">
              <h4>Private Pay</h4>
              <p>Flexible self-pay arrangements with transparent scheduling</p>
            </div>
            <div className="ins-strip-card">
              <h4>Medicaid (CCC Plus)</h4>
              <p>Virginia Medicaid personal care for eligible clients</p>
            </div>
            <div className="ins-strip-card">
              <h4>Sentara</h4>
              <p>In-network Sentara Health Plans</p>
            </div>
            <div className="ins-strip-card">
              <h4>Commercial Insurance</h4>
              <p>Most major commercial plans accepted</p>
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <Link href="/insurance" className="btn btn-outline-dark">
              Insurance &amp; Payment Details
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "40px" }}>
            <span className="eyebrow">Questions</span>
            <h2 className="display city-heading">Personal care in {area.name}</h2>
          </div>
          <div className="faq-list">
            {area.faqs.map((faq) => (
              <details key={faq.q} className="faq-item">
                <summary className="faq-question">{faq.q}</summary>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--navy)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "32px" }}>
            <span className="eyebrow eyebrow-white">Also Serving</span>
            <h2 className="display" style={{ color: "var(--white)", fontSize: "clamp(1.7rem,3vw,2.2rem)" }}>
              Other communities we serve
            </h2>
          </div>
          <div className="city-grid">
            {otherAreas.map((item) => (
              <Link key={item.slug} href={serviceAreaPath(item.slug)} className="city-pill">
                <span className="city-pin">
                  <Icon name="map-pin" />
                </span>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div className="cta-band-text">
              <h2>Start personal care in {area.name}</h2>
              <p>
                Call {PHONE_DISPLAY} or send a message. Referral partners can also visit our{" "}
                <Link href="/providers">providers page</Link> or fax {FAX_DISPLAY}.
              </p>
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
