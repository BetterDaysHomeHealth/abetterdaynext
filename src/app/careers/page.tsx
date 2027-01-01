import { Suspense } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CareerFormSuccess, CareerFormWrap } from "@/components/CareerFormWrap";
import { FormSentGate } from "@/components/FormSentGate";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { readApplicantSourceParam } from "@/lib/careers";
import { pageMetadata } from "@/lib/metadata";
import { jobPostingJsonLd } from "@/lib/schema";

export const revalidate = 86400;

export const metadata = pageMetadata({
  title: "Caregiver Careers | Better Days Home Health | Hampton Roads, VA",
  description:
    "Apply to join Better Days Home Health as a PCA, CNA, or HHA in Hampton Roads. Non-skilled personal care jobs with flexible shifts. Competitive hourly pay, discussed during your interview.",
  path: "/careers",
});

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const urlSource = readApplicantSourceParam(params.source, params.utm_source);

  return (
    <>
      <JsonLd data={jobPostingJsonLd()} />
      <Nav />

      <section className="page-hero careers-hero">
        <div className="container page-hero-content">
          <span className="page-hero-badge"><Icon name="sparkles" /> &nbsp; Now Hiring Caregivers &mdash; Hampton Roads, VA</span>
          <h1>Apply in 2 Minutes</h1>
          <p>
            Join Better Days Home Health as a PCA, CNA, or HHA. We provide non-skilled personal care
            for clients and families at home. Competitive hourly pay, discussed during your interview.
          </p>
          <div className="careers-hero-actions">
            <Link href="#apply" className="btn btn-gold">Start Your Application</Link>
            <Link href="tel:7577157829" className="btn btn-outline">Call (757) 715-7829</Link>
          </div>
        </div>
      </section>

      <section className="section careers-apply-section" id="apply">
        <div className="container">
          <div className="careers-apply-intro">
            <span className="eyebrow">Caregiver Application</span>
            <p>
              A resume is optional. Competitive hourly pay, discussed during your interview.
            </p>
          </div>

          <Suspense fallback={<CareerFormWrap urlSource={urlSource} />}>
            <FormSentGate param="applied" success={<CareerFormSuccess />}>
              <CareerFormWrap urlSource={urlSource} />
            </FormSentGate>
          </Suspense>
        </div>
      </section>

      <section className="section-sm" style={{ background: "var(--navy)" }}>
        <div className="container reveal">
          <div className="careers-comp-grid">
            <div>
              <div className="careers-comp-icon"><Icon name="wallet" className="icon-gold" /></div>
              <h4>Competitive Hourly Pay</h4>
              <p>Competitive hourly pay, discussed during your interview.</p>
            </div>
            <div>
              <div className="careers-comp-icon"><Icon name="clock" className="icon-gold" /></div>
              <h4>FT &bull; PT &bull; PRN</h4>
              <p>Days, evenings, overnights, and weekends. We work around your life.</p>
            </div>
            <div>
              <div className="careers-comp-icon"><Icon name="hand-heart" className="icon-gold" /></div>
              <h4>Personal Care Work</h4>
              <p>Bathing, meals, companionship, respite, and light housekeeping in clients&apos; homes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "52px" }}>
            <span className="eyebrow">Why Work With Us</span>
            <h2 className="display" style={{ fontSize: "clamp(1.9rem,3.5vw,2.6rem)", color: "var(--navy)", marginBottom: "14px" }}>
              A Team Worth Joining
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: "560px", margin: "0 auto" }}>
              Caregivers here support clients and families with daily living at home. The work is personal,
              local, and built around schedules that fit real life.
            </p>
          </div>

          <div className="perks-grid">
            <div className="perk-card reveal reveal-delay-1">
              <div className="perk-icon"><Icon name="house" /></div>
              <h4>Work in the Community You Live In</h4>
              <p>Serve clients in their homes across Hampton Roads. Build lasting relationships with clients and families without hospital shift restrictions.</p>
            </div>
            <div className="perk-card reveal reveal-delay-2">
              <div className="perk-icon"><Icon name="clock" /></div>
              <h4>Flexible Scheduling — FT, PT &amp; PRN</h4>
              <p>We offer full-time, part-time, and per diem (PRN) positions. We work with you to build a schedule that fits your life.</p>
            </div>
            <div className="perk-card reveal reveal-delay-1">
              <div className="perk-icon"><Icon name="graduation-cap" /></div>
              <h4>Training Support</h4>
              <p>We support continuing education so certified aides can maintain their credentials and keep growing in personal care work.</p>
            </div>
            <div className="perk-card reveal reveal-delay-2">
              <div className="perk-icon"><Icon name="hand-heart" /></div>
              <h4>Meaningful, Client-Centered Work</h4>
              <p>You are often a consistent, trusted presence in a client&apos;s daily life. The relationships you build with clients and families are the heart of the job.</p>
            </div>
            <div className="perk-card reveal reveal-delay-3">
              <div className="perk-icon"><Icon name="trending-up" /></div>
              <h4>Room to Grow</h4>
              <p>As Better Days grows, so does the team. Whether you are starting as a caregiver or already certified, there is a place to keep building experience.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "52px" }}>
            <span className="eyebrow">Open Positions</span>
            <h2 className="display" style={{ fontSize: "clamp(1.9rem,3.5vw,2.6rem)", color: "var(--navy)", marginBottom: "14px" }}>
              Current Openings
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: "520px", margin: "0 auto" }}>
              We are hiring caregivers for non-skilled personal care. Apply with the form above, even if you are still finishing training.
            </p>
          </div>

          <div className="open-roles-grid">
            {[
              { icon: "hand-heart", title: "Personal Care Aide (PCA)", desc: "Help clients with bathing, grooming, dressing, meal preparation, companionship, medication reminders, and light housekeeping in their homes throughout Hampton Roads.", delay: 1 },
              { icon: "stethoscope", title: "Certified Nursing Assistant (CNA)", desc: "Provide personal care and daily living support for clients at home, including bathing, grooming, dressing, meals, and comfort. Active Virginia CNA certification required. This is non-skilled personal care, not clinical nursing.", delay: 2 },
              { icon: "house", title: "Home Health Aide (HHA)", desc: "Assist clients with personal care, light housekeeping, meal preparation, companionship, and respite as part of a home care plan. HHA certification or equivalent training required.", delay: 3 },
            ].map((role) => (
              <div key={role.title} className={`open-role-card reveal reveal-delay-${role.delay}`}>
                <div className="open-role-header">
                  <div className="open-role-title">
                    <div className="open-role-icon"><Icon name={role.icon as IconName} /></div>
                    <h3>{role.title}</h3>
                  </div>
                  <span className="open-role-badge">Hiring Now</span>
                </div>
                <p>{role.desc}</p>
              </div>
            ))}
          </div>

          <div className="open-role-card reveal" style={{ marginTop: "24px", borderColor: "var(--gold)", borderWidth: "2px" }}>
            <div className="open-role-header">
              <div className="open-role-title">
                <div className="open-role-icon"><Icon name="handshake" /></div>
                <h3>Community Liaison &mdash; Healthcare Sales / Discharge Planning</h3>
              </div>
              <span className="open-role-badge">Hiring Now</span>
            </div>
            <p style={{ marginBottom: "16px" }}>
              Build and maintain referral relationships with hospital discharge planners, social workers, skilled nursing facilities, assisted living facilities, and physician offices across Hampton Roads &mdash; including Sentara and Bon Secours systems. This is a commission-based role for someone with healthcare connections who wants to grow a territory independently.
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
              Ideal background: home health, social work, discharge planning, or medical sales. Reliable transportation required.
              Call (757) 715-7829, or apply with the caregiver form above and note Community Liaison in the experience box.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "52px" }}>
            <span className="eyebrow">Application Process</span>
            <h2 className="display" style={{ fontSize: "clamp(1.9rem,3.5vw,2.6rem)", color: "var(--navy)", marginBottom: "14px" }}>
              How to Apply
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: "520px", margin: "0 auto" }}>Our hiring process is straightforward and respectful of your time.</p>
          </div>

          <div className="apply-steps-grid">
            <div className="apply-step reveal reveal-delay-1">
              <div className="apply-step-num">1</div>
              <h4>Submit Your Application</h4>
              <p>Fill out the short form at the top of this page. It takes about two minutes on a phone.</p>
            </div>
            <div className="apply-step reveal reveal-delay-2">
              <div className="apply-step-num">2</div>
              <h4>We Will Be in Touch</h4>
              <p>A member of our team will reach out within a few business days to discuss your availability and the next step.</p>
            </div>
            <div className="apply-step reveal reveal-delay-3">
              <div className="apply-step-num">3</div>
              <h4>Credentialing &amp; Onboarding</h4>
              <p>If we move forward, we handle credential verification, background checks, and orientation so you can begin supporting clients.</p>
            </div>
          </div>

          <div className="careers-apply-again reveal">
            <Link href="#apply" className="btn btn-primary">Back to the Application</Link>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container">
          <div className="cta-band-inner reveal">
            <div className="cta-band-text">
              <h2>Ready to Make a Difference?</h2>
              <p>Join a team where your compassion and reliability help clients and families have better days at home.</p>
            </div>
            <div className="cta-band-actions">
              <Link href="tel:7577157829" className="cta-phone-link">
                <span className="phone-icon-wrap"><Icon name="phone" /></span>
                (757) 715-7829
              </Link>
              <Link href="#apply" className="btn btn-gold">Apply Today</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <a href="tel:7577157829" className="mobile-call-bar" aria-label="Call Better Days Home Health">
        <span className="mobile-call-icon"><Icon name="phone" /></span>
        Call Us &mdash; (757) 715-7829
      </a>
    </>
  );
}
