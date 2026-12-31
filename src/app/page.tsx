import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import {
  Activity, ArrowRight, BadgeCheck, Brain, Check, ClipboardList, CreditCard, HandHeart, HeartPulse,
  Hospital, House, Landmark, MapPin, Phone, ShieldCheck, ShieldPlus, Smile, Users, Utensils, Wallet,
} from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { SERVICE_AREAS, serviceAreaPath } from "@/lib/service-areas";
import { SERVICE_AREA_LIST } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Non-Skilled Personal Care in Hampton Roads | Better Days",
  description:
    "VDH-licensed non-skilled personal care across Hampton Roads, VA. Private pay is welcome, with Medicaid and Sentara also accepted. Call (757) 715-7829.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section id="hero">
        <div className="container hero-inner">
          <div>
            <Image
              src="/logo.jpg"
              alt="Better Days Home Health"
              width={260}
              height={100}
              className="hero-logo"
              priority
            />

            <div className="hero-tag">
              <span className="hero-tag-dot" />
              <span className="hero-tag-text">Now accepting new patients &mdash; Hampton Roads, VA</span>
            </div>

            <h1 className="hero-title display">
              Care That Brings<br />
              <span className="hero-title-accent">Better Days</span>
            </h1>

            <p className="hero-sub">
              VDH-licensed home care agency delivering compassionate personal care
              to families across Hampton Roads &mdash; with the warmth and dignity every patient deserves.
            </p>

            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">Get Started Today</Link>
              <Link href="tel:7577157829" className="btn btn-outline-dark"><Phone size={17} strokeWidth={2.2} /> (757) 715-7829</Link>
            </div>

            <div className="hero-trust">
              <div className="hero-trust-item">
                <span className="hero-trust-check"><Check size={12} strokeWidth={3} /></span>
                VDH Licensed Agency
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-check"><Check size={12} strokeWidth={3} /></span>
                Private Pay, Medicaid &amp; Sentara
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-check"><Check size={12} strokeWidth={3} /></span>
                Certified Personal Care Aides
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="hero-sun" />
            <div className="hero-panel-card">
              <div className="hero-card">
                <div className="hero-card-icon"><HandHeart size={22} strokeWidth={1.9} /></div>
                <div>
                  <h4>Personal Care Aides</h4>
                  <p>PCA, CNA, and HHA services for bathing, grooming, and daily living</p>
                </div>
              </div>
              <div className="hero-card">
                <div className="hero-card-icon"><Utensils size={22} strokeWidth={1.9} /></div>
                <div>
                  <h4>Meal Preparation</h4>
                  <p>Nutritious meals planned and prepared in your home</p>
                </div>
              </div>
              <div className="hero-card">
                <div className="hero-card-icon"><Smile size={22} strokeWidth={1.9} /></div>
                <div>
                  <h4>Companionship</h4>
                  <p>Meaningful connection and engagement to reduce isolation</p>
                </div>
              </div>
              <div className="hero-card">
                <div className="hero-card-icon"><MapPin size={22} strokeWidth={1.9} /></div>
                <div>
                  <h4>Nine Named Communities</h4>
                  <p>{SERVICE_AREA_LIST}</p>
                </div>
              </div>
              <div className="hero-pay">
                <span className="hero-pay-label">Payment accepted</span>
                <div className="hero-pay-chips">
                  <span>Medicaid</span><span>Sentara</span><span>Commercial</span><span className="hero-pay-strong">Private Pay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Link href="/family-caregiver-agency-care-hampton-roads" className="caregiver-announce">
        Caring for a loved one at home?
        <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
      </Link>

      {/* ── MARQUEE STRIP ── */}
      <div className="marquee-strip">
        <div className="marquee-track">
          <span>VDH Licensed Agency<span className="marquee-dot" /></span>
          <span>Personal Care Aides<span className="marquee-dot" /></span>
          <span>Certified Nursing Assistants<span className="marquee-dot" /></span>
          <span>Home Health Aides<span className="marquee-dot" /></span>
          <span>Meal Preparation<span className="marquee-dot" /></span>
          <span>Companionship &amp; Respite<span className="marquee-dot" /></span>
          <span>Medicaid Accepted<span className="marquee-dot" /></span>
          <span>Sentara Accepted<span className="marquee-dot" /></span>
          <span>Private Pay Welcome<span className="marquee-dot" /></span>
          <span>Hampton Roads, Virginia<span className="marquee-dot" /></span>
          <span>VDH Licensed Agency<span className="marquee-dot" /></span>
          <span>Personal Care Aides<span className="marquee-dot" /></span>
          <span>Certified Nursing Assistants<span className="marquee-dot" /></span>
          <span>Home Health Aides<span className="marquee-dot" /></span>
          <span>Meal Preparation<span className="marquee-dot" /></span>
          <span>Companionship &amp; Respite<span className="marquee-dot" /></span>
          <span>Medicaid Accepted<span className="marquee-dot" /></span>
          <span>Sentara Accepted<span className="marquee-dot" /></span>
          <span>Private Pay Welcome<span className="marquee-dot" /></span>
          <span>Hampton Roads, Virginia<span className="marquee-dot" /></span>
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-grid about-grid-split">
            <div className="about-left reveal">
              <span className="eyebrow">About Us</span>
              <h2
                className="display"
                style={{ fontSize: "clamp(1.9rem,3.5vw,2.6rem)", color: "var(--navy)", marginBottom: "24px" }}
              >
                Serving Hampton Roads with Heart &amp; Dedication
              </h2>
              <p>
                Better Days Home Health is a Virginia Department of Health-licensed home care agency
                committed to delivering compassionate personal care to patients and families
                throughout Hampton Roads.
              </p>
              <p>
                We believe every person deserves to receive care in the comfort and dignity of their own
                home. Our team of certified aides and care coordinators work together to create
                personalized care plans that support independence and quality of life.
              </p>
              <div className="about-checklist">
                <div className="check-item"><span className="check-icon">&#10003;</span>VDH Licensed</div>
                <div className="check-item"><span className="check-icon">&#10003;</span>Medicaid Accepted</div>
                <div className="check-item"><span className="check-icon">&#10003;</span>Sentara Network</div>
                <div className="check-item"><span className="check-icon">&#10003;</span>Certified Aides</div>
                <div className="check-item"><span className="check-icon">&#10003;</span>Background Checked</div>
                <div className="check-item"><span className="check-icon">&#10003;</span>Private Pay Accepted</div>
              </div>
              <Link href="/about" className="btn btn-outline-dark">Our Full Story &rarr;</Link>
            </div>

            <div className="about-right reveal reveal-delay-2">
              <figure className="owner-card">
                <div className="owner-photo">
                  <Image src="/jessica-owner.avif" alt="Jessica Curran, Owner and Founder of Better Days Home Health" width={1166} height={1349} />
                </div>
                <figcaption className="owner-caption">
                  <strong>Jessica Curran</strong>
                  <span>Owner &amp; Founder</span>
                </figcaption>
              </figure>
            </div>

          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="section services-overview">
        <div className="container svc-split">
          <div className="svc-split-body reveal">
            <span className="eyebrow">What We Offer</span>
            <h2
              className="display"
              style={{ fontSize: "clamp(1.9rem,3.5vw,2.6rem)", color: "var(--navy)", marginBottom: "14px" }}
            >
              Personal Care Services
            </h2>
            <p style={{ color: "var(--muted)", marginBottom: "26px" }}>
              Compassionate daily living support from certified aides who treat every patient like family &mdash; so you or your loved one can remain safely at home.
            </p>
            <Link href="/services" className="btn btn-primary">View All Services &rarr;</Link>
          </div>
          <div className="svc-list-card reveal reveal-delay-2">
              <ul className="svc-list">
                <li>Personal Care Aides (PCA)</li>
                <li>Certified Nursing Assistants (CNA)</li>
                <li>Home Health Aides (HHA)</li>
                <li>Meal Preparation</li>
                <li>Companionship</li>
                <li>Appointment Accompaniment</li>
                <li>Light Housekeeping</li>
                <li>Medication Reminders</li>
              </ul>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section" id="why">
        <div className="container">
          <div className="why-intro reveal">
            <span className="eyebrow">Why Choose Us</span>
            <h2
              className="display"
              style={{ fontSize: "clamp(1.9rem,3.5vw,2.6rem)", color: "var(--navy)", marginBottom: "14px" }}
            >
              The Better Days Difference
            </h2>
            <p>We combine professional training with genuine compassion to provide home care that truly makes a difference in people&apos;s lives.</p>
          </div>

          <div className="why-grid">
            <div className="why-card reveal reveal-delay-1">
              <div className="why-icon"><ShieldCheck size={24} strokeWidth={1.8} /></div>
              <h4>VDH Licensed &amp; Compliant</h4>
              <p>We are fully licensed by the Virginia Department of Health, ensuring your family receives care that meets the highest regulatory and safety standards.</p>
            </div>
            <div className="why-card reveal reveal-delay-2">
              <div className="why-icon"><BadgeCheck size={24} strokeWidth={1.8} /></div>
              <h4>Certified, Compassionate Aides</h4>
              <p>Our PCAs, CNAs, and HHAs are certified, background-checked, and selected not just for their credentials but for their character and warmth.</p>
            </div>
            <div className="why-card reveal reveal-delay-3">
              <div className="why-icon"><Wallet size={24} strokeWidth={1.8} /></div>
              <h4>Medicaid, Insurance &amp; Private Pay</h4>
              <p>We accept Medicaid, Sentara, most commercial insurance plans, and private pay, making quality home care accessible and affordable for families across Hampton Roads.</p>
            </div>
            <div className="why-card reveal reveal-delay-1">
              <div className="why-icon"><ClipboardList size={24} strokeWidth={1.8} /></div>
              <h4>Personalized Care Plans</h4>
              <p>No two patients are the same. We match each client with the right aide and build a schedule that fits their daily routine and unique needs.</p>
            </div>
            <div className="why-card reveal reveal-delay-2">
              <div className="why-icon"><MapPin size={24} strokeWidth={1.8} /></div>
              <h4>Rooted in Hampton Roads</h4>
              <p>{SERVICE_AREA_LIST} &mdash; we come to you wherever you call home.</p>
            </div>
            <div className="why-card reveal reveal-delay-3">
              <div className="why-icon"><HandHeart size={24} strokeWidth={1.8} /></div>
              <h4>Compassion at Every Visit</h4>
              <p>Our caregivers are chosen not just for their certifications, but for the genuine human connection they bring to every visit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO WE HELP ── */}
      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "52px" }} className="reveal">
            <div className="eyebrow">Who We Help</div>
            <h2
              className="display"
              style={{ fontSize: "clamp(1.9rem,3.5vw,2.7rem)", color: "var(--navy)", marginBottom: "12px" }}
            >
              Care for Life&apos;s Most Challenging Moments
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: "580px", margin: "0 auto" }}>
              From aging in place to recovering at home &mdash; we meet patients and families wherever they are.
            </p>
          </div>
          <div className="who-grid">
            <div className="who-card reveal reveal-delay-1">
              <div className="who-icon"><House size={24} strokeWidth={1.8} /></div>
              <h4>Aging in Place</h4>
              <p>Helping seniors stay safely and comfortably in their own homes with personal care, companionship, and daily support.</p>
            </div>
            <div className="who-card reveal reveal-delay-2">
              <div className="who-icon"><Brain size={24} strokeWidth={1.8} /></div>
              <h4>Dementia &amp; Alzheimer&apos;s</h4>
              <p>Structured personal care, medication reminders, and compassionate companionship that preserves dignity and provides family relief.</p>
            </div>
            <div className="who-card reveal reveal-delay-3">
              <div className="who-icon"><Hospital size={24} strokeWidth={1.8} /></div>
              <h4>Post-Hospital Recovery</h4>
              <p>Personal care aide support — bathing, meals, light housekeeping — while recovering from surgery or illness at home.</p>
            </div>
            <div className="who-card reveal reveal-delay-4">
              <div className="who-icon"><HeartPulse size={24} strokeWidth={1.8} /></div>
              <h4>Chronic Illness Support</h4>
              <p>Daily living support for patients managing diabetes, heart failure, COPD, and other conditions at home.</p>
            </div>
            <div className="who-card reveal reveal-delay-1">
              <div className="who-icon"><Activity size={24} strokeWidth={1.8} /></div>
              <h4>Parkinson&apos;s &amp; MS</h4>
              <p>Personal care and companionship that helps patients with neurological conditions maintain comfort and safety at home.</p>
            </div>
            <div className="who-card reveal reveal-delay-2">
              <div className="who-icon"><Users size={24} strokeWidth={1.8} /></div>
              <h4>Family Caregiver Relief</h4>
              <p>Respite care for family members — a trusted aide steps in so you can rest, knowing your loved one is in good hands.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW TO GET STARTED ── */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "52px" }} className="reveal">
            <div className="eyebrow">Getting Started</div>
            <h2
              className="display"
              style={{ fontSize: "clamp(1.9rem,3.5vw,2.7rem)", color: "var(--navy)", marginBottom: "12px" }}
            >
              Care Begins in Three Simple Steps
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: "520px", margin: "0 auto" }}>
              We make it easy. No paperwork maze, no long waits. Just a phone call and we take it from there.
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card reveal reveal-delay-1">
              <div className="step-num">1</div>
              <h3>Call or Contact Us</h3>
              <p>Reach out by phone or through our contact form. We&apos;ll listen to your situation, answer every question, and verify your insurance &mdash; all at no charge.</p>
            </div>
            <div className="step-card reveal reveal-delay-2">
              <div className="step-num">2</div>
              <h3>We Build Your Care Plan</h3>
              <p>Our care coordinators create a personalized plan and match you with a certified aide. We handle the paperwork and insurance verification.</p>
            </div>
            <div className="step-card reveal reveal-delay-3">
              <div className="step-num">3</div>
              <h3>Care Begins at Home</h3>
              <p>Your aide arrives at your home, on your schedule. We check in regularly to make sure everything is working perfectly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section" id="faq">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "52px" }} className="reveal">
            <span className="eyebrow">Common Questions</span>
            <h2
              className="display"
              style={{ fontSize: "clamp(1.9rem,3.5vw,2.7rem)", color: "var(--navy)", marginBottom: "12px" }}
            >
              Questions Families Ask
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: "560px", margin: "0 auto" }}>
              Navigating home care can feel overwhelming. Here are answers to what families ask us most often.
            </p>
          </div>

          <div className="faq-list">
            <details className="faq-item reveal reveal-delay-1">
              <summary className="faq-question">Does Medicaid cover personal care at home in Virginia?</summary>
              <div className="faq-answer">
                <p>Yes. Virginia Medicaid covers personal care aide services for eligible patients through several programs, including the CCC Plus Waiver. This can cover PCA, CNA, and HHA visits to assist with bathing, grooming, meal preparation, and other daily activities. Better Days Home Health is a Medicaid-enrolled provider. We verify your benefits at no cost before care begins.</p>
              </div>
            </details>

            <details className="faq-item reveal reveal-delay-2">
              <summary className="faq-question">Do I need a doctor&apos;s order to start personal care?</summary>
              <div className="faq-answer">
                <p>For most personal care services, a physician&apos;s order is not required to get started. Some Medicaid waiver programs may require a care assessment or physician documentation, but we handle that process for you. Simply call us and we&apos;ll walk you through exactly what&apos;s needed for your situation &mdash; at no charge.</p>
              </div>
            </details>

            <details className="faq-item reveal reveal-delay-3">
              <summary className="faq-question">What kinds of tasks can a personal care aide help with?</summary>
              <div className="faq-answer">
                <p>Our certified aides help with a wide range of daily activities including bathing, dressing, grooming, toileting, meal preparation, light housekeeping, medication reminders, companionship, and accompanying clients to appointments. They are not licensed to provide clinical care like wound care or IV therapy, but for daily living support they are highly trained and compassionate.</p>
              </div>
            </details>

            <details className="faq-item reveal reveal-delay-1">
              <summary className="faq-question">How quickly can care begin after we contact you?</summary>
              <div className="faq-answer">
                <p>In most cases, we can confirm insurance eligibility same-day and begin care within 24&ndash;48 hours of approval. We understand that families often need help quickly, and we work hard to make sure there is no unnecessary wait between when you call and when care begins.</p>
              </div>
            </details>

            <details className="faq-item reveal reveal-delay-2">
              <summary className="faq-question">Do you accept Sentara health plans?</summary>
              <div className="faq-answer">
                <p>Yes, Better Days Home Health is an in-network provider with Sentara Health Plans. We also accept Virginia Medicaid, most commercial insurance plans, and private pay. We will verify your specific benefits before any services begin &mdash; at no cost to you.</p>
              </div>
            </details>

            <details className="faq-item reveal reveal-delay-3">
              <summary className="faq-question">Do you accept private pay?</summary>
              <div className="faq-answer">
                <p>Yes. For families who prefer to self-pay, or whose insurance does not cover a specific service, we offer flexible private pay arrangements. Our team will work with you to find an affordable schedule that meets your care needs. See our <Link href="/insurance" style={{ color: "var(--teal)", fontWeight: 700 }}>insurance &amp; payment page</Link> for details.</p>
              </div>
            </details>

            <details className="faq-item reveal reveal-delay-3">
              <summary className="faq-question">How do I get started?</summary>
              <div className="faq-answer">
                <p>
                  Simply call us at{" "}
                  <Link href="tel:7577157829" style={{ color: "var(--teal)", fontWeight: 700 }}>
                    (757) 715-7829
                  </Link>{" "}
                  or submit a request through our{" "}
                  <Link href="/contact" style={{ color: "var(--teal)", fontWeight: 700 }}>
                    contact form
                  </Link>
                  . We will listen to your situation, verify your insurance, and walk you through every next
                  step &mdash; at no cost and with no obligation.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ── INSURANCE STRIP ── */}
      <section className="section-sm insurance-strip-bg" id="insurance">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "40px" }}>
            <span className="eyebrow">Coverage</span>
            <h2
              className="display"
              style={{ fontSize: "clamp(1.7rem,3vw,2.2rem)", color: "var(--navy)", marginBottom: "10px" }}
            >
              Insurance &amp; Payment Options
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: "480px", margin: "0 auto" }}>
              We work with major insurance providers and offer private pay to make home care accessible to every family.
            </p>
          </div>

          <div className="ins-strip-cards">
            <div className="ins-strip-card reveal reveal-delay-1">
              <div className="ins-strip-icon"><Wallet size={26} strokeWidth={1.8} /></div>
              <h4>Private Pay</h4>
              <p>Flexible private pay arrangements</p>
            </div>
            <div className="ins-strip-card reveal reveal-delay-2">
              <div className="ins-strip-icon"><Landmark size={26} strokeWidth={1.8} /></div>
              <h4>Medicaid</h4>
              <p>Virginia Medicaid accepted</p>
            </div>
            <div className="ins-strip-card reveal reveal-delay-3">
              <div className="ins-strip-icon"><ShieldPlus size={26} strokeWidth={1.8} /></div>
              <h4>Sentara Health</h4>
              <p>In-network Sentara provider</p>
            </div>
            <div className="ins-strip-card reveal reveal-delay-4">
              <div className="ins-strip-icon"><CreditCard size={26} strokeWidth={1.8} /></div>
              <h4>Commercial Plans</h4>
              <p>Most major insurance plans</p>
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <Link href="/insurance" className="btn btn-outline-dark">Learn About Coverage &rarr;</Link>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section className="section" id="area" style={{ background: "var(--navy)" }}>
        <div className="container">
          <div className="area-inner">
            <div className="area-left reveal">
              <span className="eyebrow eyebrow-white">Service Area</span>
              <h2 className="display" style={{ fontSize: "clamp(1.9rem,3.5vw,2.6rem)", marginBottom: "18px" }}>
                We Come to You
              </h2>
              <p>Better Days Home Health provides non-skilled personal care in {SERVICE_AREA_LIST}.</p>
              <div className="city-grid">
                {SERVICE_AREAS.map((area) => (
                  <Link key={area.slug} href={serviceAreaPath(area.slug)} className="city-pill">
                    <span className="city-pin"><MapPin size={15} strokeWidth={2.2} /></span> {area.name}
                  </Link>
                ))}
              </div>
              <p style={{ marginTop: "18px" }}>
                <Link href="/service-areas" style={{ color: "var(--gold)", fontWeight: 700 }}>
                  View all service areas &rarr;
                </Link>
              </p>
            </div>
            <div className="area-right reveal reveal-delay-2">
              <div style={{ borderRadius: "16px", overflow: "hidden", border: "2px solid rgba(255,255,255,.15)" }}>
                <iframe
                  src="https://maps.google.com/maps?q=Chesapeake,+VA&t=&z=9&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hampton Roads, Virginia service area"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="section cta-band">
        <div className="container">
          <div className="cta-band-inner reveal">
            <div className="cta-band-text">
              <h2>Ready for Better Days?</h2>
              <p>Contact us today to discuss your care needs. We&apos;re here to help your family find the right support.</p>
            </div>
            <div className="cta-band-actions">
              <Link href="tel:7577157829" className="cta-phone-link">
                <span className="phone-icon-wrap"><Phone size={20} strokeWidth={2.2} /></span>
                (757) 715-7829
              </Link>
              <Link href="/contact" className="btn btn-gold">Request Care Now</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* ── MOBILE STICKY CALL BAR ── */}
      <a href="tel:7577157829" className="mobile-call-bar" aria-label="Call Better Days Home Health">
        <span className="mobile-call-icon"><Phone size={18} strokeWidth={2.4} /></span>
        Call Us &mdash; (757) 715-7829
      </a>
    </>
  );
}
