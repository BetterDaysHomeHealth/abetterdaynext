import { cookies } from "next/headers";
import {
  STAFF_SESSION_COOKIE,
  createStaffSessionValue,
  isStaffReferralConfigured,
  staffSessionCookieOptions,
  verifyStaffAccessCode,
} from "@/lib/staffAuth";

export const dynamic = "force-dynamic";

function readAccessCode(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "";
  const value = (payload as { accessCode?: unknown }).accessCode;
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  if (!isStaffReferralConfigured()) {
    return Response.json(
      { ok: false, error: "Staff sign-in is not yet activated. Contact the office." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Enter the staff access code." }, { status: 400 });
  }

  if (!verifyStaffAccessCode(readAccessCode(payload))) {
    return Response.json({ ok: false, error: "That access code is not valid." }, { status: 401 });
  }

  const sessionValue = createStaffSessionValue();
  if (!sessionValue) {
    return Response.json(
      { ok: false, error: "Staff sign-in is not yet activated. Contact the office." },
      { status: 503 },
    );
  }

  const cookieStore = await cookies();
  cookieStore.set(STAFF_SESSION_COOKIE, sessionValue, staffSessionCookieOptions());

  return Response.json({ ok: true });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.set(STAFF_SESSION_COOKIE, "", staffSessionCookieOptions(0));
  return Response.json({ ok: true });
}
