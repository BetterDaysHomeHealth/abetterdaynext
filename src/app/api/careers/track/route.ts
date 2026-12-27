import {
  CAREERS_TRACK_DEDUP_WINDOW_MS,
  normalizeApplicantEmail,
  normalizeApplicantPhone,
  parseCareerApplicationPayload,
} from "@/lib/careers";

const WEBHOOK_TIMEOUT_MS = 4000;

type DedupRecord = {
  seenAt: number;
};

const recentApplicants = new Map<string, DedupRecord>();

function pruneExpiredApplicants(now: number) {
  for (const [key, record] of recentApplicants) {
    if (now - record.seenAt > CAREERS_TRACK_DEDUP_WINDOW_MS) {
      recentApplicants.delete(key);
    }
  }
}

function applicantDedupKeys(email: string, phone: string): string[] {
  const keys: string[] = [];
  const normalizedEmail = normalizeApplicantEmail(email);
  const normalizedPhone = normalizeApplicantPhone(phone);
  if (normalizedEmail) keys.push(`email:${normalizedEmail}`);
  if (normalizedPhone) keys.push(`phone:${normalizedPhone}`);
  return keys;
}

function isDuplicateApplicant(email: string, phone: string, now: number): boolean {
  pruneExpiredApplicants(now);
  return applicantDedupKeys(email, phone).some((key) => recentApplicants.has(key));
}

function rememberApplicant(email: string, phone: string, now: number) {
  for (const key of applicantDedupKeys(email, phone)) {
    recentApplicants.set(key, { seenAt: now });
  }
}

export async function POST(request: Request) {
  let payload;

  try {
    payload = parseCareerApplicationPayload(await request.json());
  } catch {
    return Response.json({ ok: true, tracked: false, reason: "invalid_json" });
  }

  if (!payload) {
    return Response.json({ ok: true, tracked: false, reason: "incomplete_application" });
  }

  const now = Date.now();
  if (isDuplicateApplicant(payload.email, payload.phone, now)) {
    return Response.json({ ok: true, tracked: false, deduplicated: true });
  }
  rememberApplicant(payload.email, payload.phone, now);

  const webhookUrl = process.env.CAREERS_SHEET_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return Response.json({ ok: true, tracked: false, reason: "webhook_not_configured" });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const webhookPayload = { ...payload };
    delete webhookPayload.referredBy;
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(webhookPayload),
      signal: controller.signal,
    });

    if (!response.ok) {
      return Response.json({ ok: true, tracked: false, reason: "webhook_rejected" });
    }

    return Response.json({ ok: true, tracked: true });
  } catch {
    return Response.json({ ok: true, tracked: false, reason: "webhook_unreachable" });
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  return Response.json({
    ok: true,
    webhookConfigured: Boolean(process.env.CAREERS_SHEET_WEBHOOK_URL?.trim()),
  });
}
