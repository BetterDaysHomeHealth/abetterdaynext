import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const trainingAppUrl = process.env.NEXT_PUBLIC_TRAINING_APP_URL?.trim() ?? "";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Staff Portal | Better Days Home Health",
    description: "Quick access for Better Days Home Health staff.",
    path: "/staff",
  }),
  robots: { index: false, follow: false },
};

export default function StaffPage() {
  return (
    <>
      <Nav />

      <section className="page-hero staff-hero">
        <div className="container page-hero-content">
          <h1>Staff Portal</h1>
          <p>Quick access for Better Days Home Health staff.</p>
        </div>
      </section>

      <section className="section staff-section">
        <div className="container">
          <div className="staff-hub-grid">
            <div className="staff-hub-card reveal">
              <div className="staff-hub-icon">
                <Icon name="graduation-cap" />
              </div>
              <h2>Caregiver Training</h2>
              <div className="staff-hub-actions">
                {trainingAppUrl ? (
                  <a
                    href={trainingAppUrl}
                    className="btn btn-gold"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Training
                  </a>
                ) : (
                  <span className="staff-hub-soon">Coming Soon</span>
                )}
              </div>
            </div>

            <div className="staff-hub-card reveal reveal-delay-1">
              <div className="staff-hub-icon">
                <Icon name="wallet" />
              </div>
              <h2>Payroll</h2>
              <div className="staff-hub-actions">
                <a
                  href="https://app.onpay.com/"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OnPay Login
                </a>
              </div>
            </div>

            <div className="staff-hub-card reveal reveal-delay-2">
              <div className="staff-hub-icon">
                <Icon name="handshake" />
              </div>
              <h2>Referrals</h2>
              <div className="staff-hub-actions staff-hub-actions-stack">
                <Link href="/careers?source=staff-referral" className="btn btn-primary">
                  Refer a Caregiver
                </Link>
                <Link href="/contact?source=staff-referral" className="btn btn-gold">
                  Refer a Client
                </Link>
              </div>
            </div>
          </div>

          <p className="staff-hub-privacy reveal">
            Please do not send client health information by email.
          </p>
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
