import Link from "next/link";
import { CareerFormEnhancer } from "@/components/CareerFormEnhancer";
import {
  CAREER_CERTIFICATIONS,
  CAREER_CITIES,
  CAREER_SCHEDULE_TYPES,
  CAREER_SHIFTS,
  CAREERS_APPLY_NEXT_URL,
  FORMSUBMIT_CAREERS_ACTION,
} from "@/lib/careers";

export function CareerFormWrap({ source = "direct" }: { source?: string }) {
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
        id="career-apply-form"
        action={FORMSUBMIT_CAREERS_ACTION}
        method="POST"
        encType="multipart/form-data"
      >
        <input type="hidden" name="_subject" value="Caregiver Application — Better Days Home Health" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_next" value={CAREERS_APPLY_NEXT_URL} />
        <input type="hidden" name="source" value={source} />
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

        <fieldset className="form-fieldset">
          <legend>Certifications</legend>
          <p className="form-hint">Select all that apply.</p>
          <div className="pill-group">
            {CAREER_CERTIFICATIONS.map((cert) => (
              <label key={cert} className="pill-option">
                <input type="checkbox" name="certifications" value={cert} />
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
          />
          <p id="resume-error" className="form-error" hidden />
        </div>

        <div className="form-group consent-group">
          <label className="consent-label">
            <input type="checkbox" name="consent" value="yes" required />
            I consent to being contacted by Better Days Home Health regarding my application.&nbsp;*
          </label>
        </div>

        <button type="submit" className="btn btn-primary apply-submit">
          Submit Application
        </button>
      </form>
      <CareerFormEnhancer />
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
