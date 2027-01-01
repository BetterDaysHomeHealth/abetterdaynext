"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { HiddenSourceField } from "@/components/HiddenSourceField";
import {
  CAREER_CERTIFICATIONS,
  CAREER_CITIES,
  CAREER_SCHEDULE_TYPES,
  CAREER_SHIFTS,
  CAREERS_APPLY_NEXT_URL,
  FORMSUBMIT_CAREERS_ACTION,
  RESUME_MAX_BYTES,
  normalizeApplicantZipCode,
} from "@/lib/careers";
import { HEARD_ABOUT_US_OPTIONS } from "@/lib/heardAboutUs";

const TRACK_TIMEOUT_MS = 3000;

function checkedValues(form: HTMLFormElement, name: string): string[] {
  return Array.from(form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)).map(
    (input) => input.value,
  );
}

function collectPayload(form: HTMLFormElement) {
  const data = new FormData(form);
  const resume = data.get("resume");
  const resumeFilename = resume instanceof File && resume.name ? resume.name : "";

  return {
    fullName: String(data.get("fullName") ?? ""),
    phone: String(data.get("phone") ?? ""),
    email: String(data.get("email") ?? ""),
    city: String(data.get("city") ?? ""),
    zipCode: normalizeApplicantZipCode(String(data.get("zipCode") ?? "")),
    certifications: checkedValues(form, "certifications"),
    shifts: checkedValues(form, "shifts"),
    scheduleTypes: checkedValues(form, "scheduleTypes"),
    reliableTransportation: String(data.get("reliableTransportation") ?? ""),
    experience: String(data.get("experience") ?? ""),
    resumeFilename,
    consent: data.get("consent") === "yes",
    source: String(data.get("source") ?? "direct"),
    referredBy: String(data.get("referredBy") ?? ""),
    heard_about_us: String(data.get("heard_about_us") ?? ""),
    submittedAt: new Date().toISOString(),
  };
}

function trackApplication(form: HTMLFormElement) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), TRACK_TIMEOUT_MS);

  void fetch("/api/careers/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(collectPayload(form)),
    keepalive: true,
    signal: controller.signal,
  })
    .catch(() => {
      // Tracker sync is best-effort. Native FormSubmit POST still sends the application.
    })
    .finally(() => {
      window.clearTimeout(timeoutId);
    });
}

export function CareerFormWrap({ urlSource = null }: { urlSource?: string | null }) {
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const trackedRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasResume, setHasResume] = useState(false);
  const [resumeError, setResumeError] = useState("");

  useEffect(() => {
    const resetIfRestored = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      submittingRef.current = false;
      trackedRef.current = false;
      setIsSubmitting(false);
    };
    window.addEventListener("pageshow", resetIfRestored);
    return () => window.removeEventListener("pageshow", resetIfRestored);
  }, []);

  const lockSubmission = (resumeAttached: boolean) => {
    submittingRef.current = true;
    setHasResume(resumeAttached);
    setIsSubmitting(true);
    const submitButton = formRef.current?.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
  };

  const onCertChange = (event: FormEvent<HTMLInputElement>) => {
    const form = formRef.current;
    if (!form) return;
    const target = event.currentTarget;
    const noneYet = form.querySelector<HTMLInputElement>('input[name="certifications"][value="None yet"]');
    if (!noneYet) return;

    if (target === noneYet && noneYet.checked) {
      form.querySelectorAll<HTMLInputElement>('input[name="certifications"]').forEach((input) => {
        if (input !== noneYet) input.checked = false;
      });
    } else if (target !== noneYet && target.checked) {
      noneYet.checked = false;
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const resumeInput = form.querySelector<HTMLInputElement>("#appResume");
    const file = resumeInput?.files?.[0];

    if (submittingRef.current) {
      event.preventDefault();
      return;
    }

    if (file && file.size > RESUME_MAX_BYTES) {
      event.preventDefault();
      setResumeError("Please choose a resume under 5 MB, or skip the upload and use the experience box.");
      resumeInput?.focus();
      return;
    }

    setResumeError("");
    lockSubmission(Boolean(file));

    if (!trackedRef.current) {
      trackedRef.current = true;
      trackApplication(form);
    }
    // Native FormSubmit POST continues so the application still emails admin.
  };

  const submitLabel = isSubmitting
    ? hasResume
      ? "Uploading resume & submitting…"
      : "Submitting application…"
    : "Submit Application";

  return (
    <div className="apply-form-wrap">
      <h3>Apply in 2 Minutes</h3>
      <p>
        Tell us how to reach you and when you can work. We will be in touch within a few business days.
        Prefer to talk? Call{" "}
        <Link href="tel:7577157829" style={{ color: "var(--teal)", fontWeight: 700 }}>
          (757) 715-7829
        </Link>
        .
      </p>

      <p className="form-phi-notice">
        Please do not include Social Security numbers, diagnoses, or other sensitive medical details in this application.
      </p>

      <form
        ref={formRef}
        id="career-apply-form"
        action={FORMSUBMIT_CAREERS_ACTION}
        method="POST"
        encType="multipart/form-data"
        onSubmit={onSubmit}
        aria-busy={isSubmitting}
      >
        <input type="hidden" name="_subject" value="Caregiver Application — Better Days Home Health" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_next" value={CAREERS_APPLY_NEXT_URL} />
        <HiddenSourceField urlSource={urlSource} />
        <input type="text" name="_honey" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="form-group">
          <label htmlFor="appFullName">Full Name *</label>
          <input
            type="text"
            id="appFullName"
            name="fullName"
            placeholder="Jane Smith"
            autoComplete="name"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="appPhone">Phone Number *</label>
            <input
              type="tel"
              id="appPhone"
              name="phone"
              placeholder="(757) 555-0000"
              autoComplete="tel"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="appEmail">Email Address *</label>
            <input
              type="email"
              id="appEmail"
              name="email"
              placeholder="jane@example.com"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="appReferredBy">Referred By (optional)</label>
          <input
            type="text"
            id="appReferredBy"
            name="referredBy"
            placeholder="Staff member's name"
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label htmlFor="appHeardAboutUs">How did you hear about us?</label>
          <select id="appHeardAboutUs" name="heard_about_us" defaultValue="">
            <option value="">Select one (optional)</option>
            {HEARD_ABOUT_US_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="appCity">City *</label>
            <select id="appCity" name="city" required defaultValue="">
              <option value="">Select your city...</option>
              {CAREER_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="appZipCode">ZIP Code *</label>
            <input
              type="text"
              id="appZipCode"
              name="zipCode"
              inputMode="numeric"
              autoComplete="postal-code"
              pattern="[0-9]{5}"
              maxLength={5}
              placeholder="23452"
              required
            />
          </div>
        </div>

        <fieldset className="form-fieldset">
          <legend>Certifications</legend>
          <p className="form-hint">Select all that apply.</p>
          <div className="pill-group">
            {CAREER_CERTIFICATIONS.map((cert) => (
              <label key={cert} className="pill-option">
                <input type="checkbox" name="certifications" value={cert} onChange={onCertChange} />
                <span>{cert}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="form-fieldset">
          <legend>Shifts Available</legend>
          <p className="form-hint">Select all that apply.</p>
          <div className="pill-group">
            {CAREER_SHIFTS.map((shift) => (
              <label key={shift} className="pill-option">
                <input type="checkbox" name="shifts" value={shift} />
                <span>{shift}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="form-fieldset">
          <legend>Schedule Type</legend>
          <p className="form-hint">Select all that apply.</p>
          <div className="pill-group">
            {CAREER_SCHEDULE_TYPES.map((type) => (
              <label key={type} className="pill-option">
                <input type="checkbox" name="scheduleTypes" value={type} />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="form-fieldset">
          <legend>Reliable Transportation *</legend>
          <div className="segmented-group" role="radiogroup" aria-required="true">
            <label className="segmented-option">
              <input type="radio" name="reliableTransportation" value="Yes" required />
              <span>Yes</span>
            </label>
            <label className="segmented-option">
              <input type="radio" name="reliableTransportation" value="No" required />
              <span>No</span>
            </label>
          </div>
        </fieldset>

        <div className="form-group">
          <label htmlFor="appExperience">Brief Caregiving Experience</label>
          <textarea
            id="appExperience"
            name="experience"
            placeholder="A few sentences about the care work you have done, or the clients and families you hope to support. No resume needed if you fill this in."
          />
        </div>

        <div className="form-group">
          <label htmlFor="appResume">Resume Upload (optional)</label>
          <p className="form-hint">PDF, DOC, or DOCX up to 5 MB. You can skip this and use the experience box instead.</p>
          <input
            type="file"
            id="appResume"
            name="resume"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={(event) => {
              setHasResume(Boolean(event.currentTarget.files?.[0]));
              if (resumeError) setResumeError("");
            }}
          />
          {resumeError ? (
            <p id="resume-error" className="form-error">
              {resumeError}
            </p>
          ) : (
            <p id="resume-error" className="form-error" hidden />
          )}
        </div>

        <div className="form-group consent-group">
          <label className="consent-label">
            <input type="checkbox" name="consent" value="yes" required />
            I consent to being contacted by Better Days Home Health regarding my application.&nbsp;*
          </label>
        </div>

        <button type="submit" className="btn btn-primary apply-submit" disabled={isSubmitting}>
          {submitLabel}
        </button>
        {isSubmitting ? (
          <p className="form-hint apply-submit-status" role="status" aria-live="polite">
            Please wait — do not tap again
          </p>
        ) : null}
      </form>
    </div>
  );
}

export function CareerFormSuccess() {
  return (
    <div className="apply-form-wrap apply-form-success">
      <div className="apply-success-mark" aria-hidden="true">✓</div>
      <h3>Application Received!</h3>
      <p>
        Thank you for applying. We will be in touch within a few business days.
        <br />
        Questions? Call us at{" "}
        <Link href="tel:7577157829" style={{ color: "var(--teal)", fontWeight: 700 }}>
          (757) 715-7829
        </Link>
        .
      </p>
    </div>
  );
}
