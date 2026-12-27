import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const STAFF_SESSION_COOKIE = "bd_staff_session";
export const STAFF_SESSION_TTL_SECONDS = 12 * 60 * 60;

function getAccessCode(): string {
  return process.env.STAFF_REFERRAL_ACCESS_CODE?.trim() ?? "";
}

function getSessionSecret(): string {
  return process.env.STAFF_SESSION_SECRET?.trim() || getAccessCode();
}

export function isStaffReferralConfigured(): boolean {
  return getAccessCode().length > 0;
}

function hmac(value: string, secret: string): Buffer {
  return createHmac("sha256", secret).update(value).digest();
}

function safeEqual(left: Buffer, right: Buffer): boolean {
  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

export function accessCodesMatch(provided: string, expected: string): boolean {
  if (!provided || !expected) return false;
  const compareKey = "bd-staff-access-compare";
  return safeEqual(hmac(provided, compareKey), hmac(expected, compareKey));
}

export function verifyStaffAccessCode(provided: string): boolean {
  const expected = getAccessCode();
  if (!expected) return false;
  return accessCodesMatch(provided.trim(), expected);
}

function signSession(expiresAtMs: number, secret: string): string {
  const payload = `v1.${expiresAtMs}`;
  const signature = hmac(payload, secret).toString("base64url");
  return `${payload}.${signature}`;
}

export function createStaffSessionValue(): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;
  return signSession(Date.now() + STAFF_SESSION_TTL_SECONDS * 1000, secret);
}

export function verifyStaffSessionValue(value: string | undefined): boolean {
  if (!value) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const parts = value.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;

  const expiresAtMs = Number(parts[1]);
  if (!Number.isFinite(expiresAtMs) || expiresAtMs <= Date.now()) return false;

  const expected = hmac(`v1.${parts[1]}`, secret);
  let provided: Buffer;
  try {
    provided = Buffer.from(parts[2], "base64url");
  } catch {
    return false;
  }

  return safeEqual(provided, expected);
}

export function staffSessionCookieOptions(maxAge = STAFF_SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge,
  };
}

export async function isStaffSignedIn(): Promise<boolean> {
  if (!isStaffReferralConfigured()) return false;
  const cookieStore = await cookies();
  return verifyStaffSessionValue(cookieStore.get(STAFF_SESSION_COOKIE)?.value);
}
