import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { EMAIL, FAX_DISPLAY, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const trainingAppUrl = process.env.NEXT_PUBLIC_TRAINING_APP_URL?.trim() ?? "";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Staff Hub | Better Days Home Health",
    description:
      "Staff resources for Better Days Home Health caregivers, including caregiver training, payroll documents, and office support.",
    path: "/staff",
  }),
  robots: { index: false, follow: false },
};

export default function StaffPage() {
  return (
    <>
      <Nav />

      <section className="page-hero">
        <div className="container page-hero-content">
          <span className="page-hero-badge">
            <Icon name="users" /> &nbsp; Better Days Care Team
          </span>
          <h1>Staff Hub</h1>
          <p>
            Training, payroll documents, and office support for Better Days Home Health caregivers
            serving Hampton Roads.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="staff-hub-featured reveal">
            <div className="staff-hub-featured-head">
              <div className="staff-hub-icon">
                <Icon name="graduation-cap" />
              </div>
              <div>
                <span className="eyebrow">Caregiver Training</span>
                <h2>Caregiver Training Library</h2>
                <p>
                  Better Days Home Health&apos;s 52-course aide training portal is the first stop for
                  required caregiver coursework. Complete assigned modules here before or alongside
                  your scheduled shifts.
                </p>
              </div>
            </div>

            {trainingAppUrl ? (
              <div className="staff-hub-actions">
                <a
                  href={trainingAppUrl}
                  className="btn btn-gold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Caregiver Training
                </a>
              </div>
            ) : (
              <>
                <div className="staff-hub-actions">
                  <span className="staff-hub-soon">Training Portal Launching Soon</span>
                </div>
                <p className="staff-hub-soon-note">
                  Need access now? Email{" "}
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call{" "}
                  <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--cream-dark)" }}>
        <div className="container">
          <div className="staff-hub-grid">
            <div className="staff-hub-card reveal reveal-delay-1">
              <div className="staff-hub-icon">
                <Icon name="wallet" />
              </div>
              <h3>Payroll &amp; Tax Documents</h3>
              <p>
                Open the OnPay Employee Portal for pay stubs, direct deposit, and W-2s.
              </p>
              <div className="staff-hub-actions">
                <a
                  href="https://app.onpay.com/"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OnPay Employee Portal
                </a>
              </div>
            </div>

            <div className="staff-hub-card reveal reveal-delay-2">
              <div className="staff-hub-icon">
                <Icon name="phone" />
              </div>
              <h3>Office &amp; Scheduling Support</h3>
              <p>
                Call, email, or fax the office for schedule updates, time-off requests, or credential
                renewals.
              </p>
              <div className="staff-hub-contacts">
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <span>Fax {FAX_DISPLAY}</span>
              </div>
              <p className="staff-hub-refer">
                Know a caregiver who would be a good fit?{" "}
                <Link href="/careers">Refer a friend on our Careers page</Link>.
              </p>
            </div>
          </div>

          <div className="staff-hub-privacy reveal" style={{ marginTop: "32px" }}>
            <strong>Privacy reminder:</strong> Do not send client health information (PHI) over
            unencrypted email. Call the office at {PHONE_DISPLAY} for anything involving a
            client&apos;s care details.
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container">
          <div className="cta-band-inner reveal">
            <div className="cta-band-text">
              <h2>Need the Office?</h2>
              <p>Our team can help with schedules, credentials, and day-to-day caregiver questions.</p>
            </div>
            <div className="cta-band-actions">
              <Link href={PHONE_TEL} className="cta-phone-link">
                <span className="phone-icon-wrap">
                  <Icon name="phone" />
                </span>
                {PHONE_DISPLAY}
              </Link>
              <Link href={`mailto:${EMAIL}`} className="btn btn-gold">
                Email the Office
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <a href={PHONE_TEL} className="mobile-call-bar" aria-label="Call Better Days Home Health">
        <span className="mobile-call-icon">
          <Icon name="phone" />
        </span>
        Call Us &mdash; {PHONE_DISPLAY}
      </a>
    </>
  );
}
