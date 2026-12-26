import { parseCareerApplicationPayload } from "@/lib/careers";

const WEBHOOK_TIMEOUT_MS = 4000;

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

  const webhookUrl = process.env.CAREERS_SHEET_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return Response.json({ ok: true, tracked: false, reason: "webhook_not_configured" });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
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
