import { isStaffSignedIn } from "@/lib/staffAuth";
import {
  FORMSUBMIT_STAFF_REFERRAL_AJAX,
  parseStaffReferralPayload,
  staffReferralSubject,
  staffReferralTrackLabel,
} from "@/lib/staffReferral";

export const dynamic = "force-dynamic";

const FORMSUBMIT_TIMEOUT_MS = 8000;

export async function POST(request: Request) {
  if (!(await isStaffSignedIn())) {
    return Response.json({ ok: false, error: "Staff sign-in is required." }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Please complete the required fields." }, { status: 400 });
  }

  const referral = parseStaffReferralPayload(payload);
  if (!referral) {
    return Response.json({ ok: false, error: "Please complete the required fields." }, { status: 400 });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FORMSUBMIT_TIMEOUT_MS);

  try {
    const response = await fetch(FORMSUBMIT_STAFF_REFERRAL_AJAX, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: staffReferralSubject(referral.track),
        _template: "table",
        _captcha: "false",
        "Referral Track": staffReferralTrackLabel(referral.track),
        "Referring Employee Name": referral.referrerName,
        "Referring Employee Phone or Email": referral.referrerContact,
        "Referred Person Name": referral.referredName,
        "Referred Person Phone": referral.referredPhone,
        "Referred Person Email": referral.referredEmail || "Not provided",
        "City / Area": referral.city,
        "Brief Note": referral.note || "None",
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return Response.json(
        { ok: false, error: "The referral could not be sent. Please try again or call the office." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { ok: false, error: "The referral could not be sent. Please try again or call the office." },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
