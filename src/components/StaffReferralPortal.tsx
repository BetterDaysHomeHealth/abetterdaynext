"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { StaffSignOutButton } from "@/components/StaffSignOutButton";
import {
  STAFF_REFERRAL_CITIES,
  resolveStaffReferralTrack,
  staffReferralTrackLabel,
  type StaffReferralTrack,
} from "@/lib/staffReferral";

const PROGRAM_NOTICE: Record<StaffReferralTrack, string> = {
  caregiver:
    "For active Better Days W-2 employees referring a caregiver (PCA, CNA, HHA, or personal care aide). Qualified referrals are logged under the Better Days Caregiver Referral Program.",
  client:
    "For active Better Days team members referring a family needing non-skilled personal care in Hampton Roads (private pay, Medicaid, Sentara, or commercial insurance). Qualified referrals are logged under the Better Days Client Referral Program—the office confirms eligibility.",
};

const REFERRED_NAME_LABEL: Record<StaffReferralTrack, string> = {
  caregiver: "Referred Caregiver's Name",
  client: "Prospective Client / Family Contact Name",
};

export function StaffReferralPortal({ initialTrack }: { initialTrack: StaffReferralTrack }) {
  const [track, setTrack] = useState<StaffReferralTrack>(resolveStaffReferralTrack(initialTrack));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/staff/referral", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track,
          referrerName: String(data.get("referrerName") ?? ""),
          referrerContact: String(data.get("referrerContact") ?? ""),
          referredName: String(data.get("referredName") ?? ""),
          referredPhone: String(data.get("referredPhone") ?? ""),
          referredEmail: String(data.get("referredEmail") ?? ""),
          city: String(data.get("city") ?? ""),
          note: String(data.get("note") ?? ""),
        }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (response.status === 401) {
        window.location.reload();
        return;
      }

      if (!response.ok || !result?.ok) {
        setError(result?.error || "The referral could not be sent. Please try again or call the office.");
        setIsSubmitting(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setError("The referral could not be sent. Please try again or call the office.");
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="staff-referral-card">
        <div className="staff-referral-toolbar">
          <StaffSignOutButton />
        </div>
        <div className="staff-referral-success">
          <div className="apply-success-mark" aria-hidden="true">
            ✓
          </div>
          <h2>Referral Received</h2>
          <p>
            Thank you. Your {staffReferralTrackLabel(track).toLowerCase()} was sent to the Better Days
            office.
          </p>
          <div className="staff-referral-success-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setSubmitted(false);
                setIsSubmitting(false);
                setError("");
              }}
            >
              Submit Another Referral
            </button>
            <Link href="/staff" className="btn btn-gold">
              Return to Staff Portal
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="staff-referral-card">
      <div className="staff-referral-toolbar">
        <div>
          <span className="eyebrow">Better Days Staff</span>
          <h2>Staff Referral Program</h2>
        </div>
        <StaffSignOutButton />
      </div>

      <div className="segmented-group staff-referral-toggle" role="tablist" aria-label="Referral track">
        <button
          type="button"
          role="tab"
          aria-selected={track === "caregiver"}
          className={`staff-referral-toggle-btn${track === "caregiver" ? " is-active" : ""}`}
          onClick={() => setTrack("caregiver")}
        >
          Caregiver Referral
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={track === "client"}
          className={`staff-referral-toggle-btn${track === "client" ? " is-active" : ""}`}
          onClick={() => setTrack("client")}
        >
          Client Referral
        </button>
      </div>

      <p className="staff-program-notice">{PROGRAM_NOTICE[track]}</p>

      <p className="form-phi-notice staff-referral-phi">
        Privacy reminder: Do not include client health information (PHI), medical diagnoses,
        medications, or Medicaid/insurance IDs.
      </p>

      <form onSubmit={onSubmit}>
        <input type="hidden" name="track" value={track} />

        <div className="form-group">
          <label htmlFor="referralTrack">Referral Track</label>
          <input id="referralTrack" type="text" value={staffReferralTrackLabel(track)} readOnly />
        </div>

        <div className="form-group">
          <label htmlFor="referrerName">Your Full Name (Referring Employee) *</label>
          <input
            type="text"
            id="referrerName"
            name="referrerName"
            autoComplete="name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="referrerContact">Your Phone or Email *</label>
          <input type="text" id="referrerContact" name="referrerContact" required />
        </div>

        <div className="form-group">
          <label htmlFor="referredName">{REFERRED_NAME_LABEL[track]} *</label>
          <input type="text" id="referredName" name="referredName" required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="referredPhone">Referred Person&apos;s Phone *</label>
            <input type="tel" id="referredPhone" name="referredPhone" autoComplete="tel" required />
          </div>
          <div className="form-group">
            <label htmlFor="referredEmail">Referred Person&apos;s Email</label>
            <input type="email" id="referredEmail" name="referredEmail" autoComplete="email" />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="referralCity">City / Area *</label>
          <select id="referralCity" name="city" required defaultValue="">
            <option value="">Select a city or area...</option>
            {STAFF_REFERRAL_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="referralNote">Brief Note (optional — no medical details)</label>
          <textarea id="referralNote" name="note" />
        </div>

        {error ? (
          <p className="form-error" role="alert">
            {error}
          </p>
        ) : null}

        <button type="submit" className="btn btn-primary staff-referral-submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting Referral…" : "Submit Referral"}
        </button>
      </form>
    </div>
  );
}
