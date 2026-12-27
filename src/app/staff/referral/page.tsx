import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { StaffSignInForm } from "@/components/StaffSignInForm";
import { pageMetadata } from "@/lib/metadata";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { isStaffReferralConfigured, isStaffSignedIn } from "@/lib/staffAuth";
import { resolveStaffReferralTrack } from "@/lib/staffReferral";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Staff Sign-In | Better Days Home Health",
    description: "Staff sign-in for Better Days Home Health.",
    path: "/staff/referral",
  }),
  robots: { index: false, follow: false },
};

export default async function StaffReferralPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const signedIn = await isStaffSignedIn();
  const configured = isStaffReferralConfigured();

  let portal = null;
  if (signedIn) {
    const params = await searchParams;
    const initialTrack = resolveStaffReferralTrack(
      Array.isArray(params.type) ? params.type[0] : params.type,
    );
    const { StaffReferralPortal } = await import("@/components/StaffReferralPortal");
    portal = <StaffReferralPortal initialTrack={initialTrack} />;
  }

  return (
    <>
      <Nav />

      <section className="page-hero staff-hero">
        <div className="container page-hero-content">
          <h1>{signedIn ? "Staff Referral Program" : "Staff Sign-In"}</h1>
          <p>
            {signedIn
              ? "Submit a caregiver or client referral for the Better Days office."
              : "Sign in with the staff access code to continue."}
          </p>
        </div>
      </section>

      <section className="section staff-section">
        <div className="container">
          {portal ?? (
            <div className="staff-signin-card">
              <div className="staff-hub-icon">
                <Icon name="lock" />
              </div>
              <h2>Staff Sign-In</h2>
              {configured ? (
                <>
                  <p>Enter the staff access code to continue.</p>
                  <StaffSignInForm />
                </>
              ) : (
                <p className="staff-signin-inactive">
                  Staff sign-in is not yet activated. Contact the office.
                </p>
              )}
              <p className="staff-signin-back">
                <Link href="/staff">Back to Staff Portal</Link>
              </p>
            </div>
          )}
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
