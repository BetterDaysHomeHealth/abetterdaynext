import { normalizeHeardAboutUs } from "@/lib/heardAboutUs";
import { SERVICE_AREA_NAMES } from "@/lib/site";

export const FORMSUBMIT_CAREERS_ACTION =
  "https://formsubmit.co/996082e727f5b09536e26136faa79bff";

export const CAREERS_APPLY_NEXT_URL =
  "https://abetterdayforyou.com/careers?applied=true";

export const CAREER_CITIES = [...SERVICE_AREA_NAMES, "Other"] as const;

export const CAREER_CERTIFICATIONS = [
  "PCA",
  "CNA",
  "HHA",
  "CPR/First Aid",
  "None yet",
] as const;

export const CAREER_SHIFTS = [
  "Days",
  "Evenings",
  "Overnights",
  "Weekends",
] as const;

export const CAREER_SCHEDULE_TYPES = [
  "Part-Time",
  "Full-Time",
  "PRN / Per Diem",
] as const;

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

export const CAREERS_TRACK_DEDUP_WINDOW_MS = 10 * 60 * 1000;

export function normalizeApplicantEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizeApplicantPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return digits.slice(1);
  }
  return digits;
}

export function normalizeApplicantZipCode(zipCode: string): string {
  return zipCode.replace(/\D/g, "").slice(0, 5);
}

export type CareerApplicationPayload = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  zipCode: string;
  certifications: string[];
  shifts: string[];
  scheduleTypes: string[];
  reliableTransportation: string;
  experience: string;
  resumeFilename: string;
  consent: boolean;
  source: string;
  submittedAt: string;
  referredBy?: string;
  heard_about_us: string;
};

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export const SOURCE_STORAGE_KEY = "bd_source";

export function sanitizeApplicantSource(value: string): string {
  return value.replace(/[^\w.\-+ /]/g, "").slice(0, 80).trim();
}

export function readApplicantSourceParam(
  source: string | string[] | undefined,
  utmSource: string | string[] | undefined,
): string | null {
  const raw = firstParam(source).trim() || firstParam(utmSource).trim();
  if (!raw) return null;
  return sanitizeApplicantSource(raw) || null;
}

export function resolveApplicantSource(
  source: string | string[] | undefined,
  utmSource: string | string[] | undefined,
): string {
  return readApplicantSourceParam(source, utmSource) || "direct";
}

export function normalizeReferredBy(value: string): string {
  return value.replace(/[^\w.\-+ ']/g, "").replace(/\s+/g, " ").slice(0, 80).trim();
}

export function appendReferredBy(source: string, referredBy: string): string {
  const name = normalizeReferredBy(referredBy);
  if (!name) return source;
  if (source.includes(`(Referred by ${name})`)) return source;
  return `${source} (Referred by ${name})`.slice(0, 160);
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => asString(item)).filter(Boolean);
  }
  const single = asString(value);
  return single ? [single] : [];
}

export function parseCareerApplicationPayload(
  input: unknown,
): CareerApplicationPayload | null {
  if (!input || typeof input !== "object") return null;
  const data = input as Record<string, unknown>;

  const fullName = asString(data.fullName);
  const phone = asString(data.phone);
  const email = asString(data.email);
  if (!fullName || !phone || !email) return null;

  return {
    fullName: fullName.slice(0, 120),
    phone: phone.slice(0, 40),
    email: email.slice(0, 120),
    city: asString(data.city).slice(0, 80),
    zipCode: normalizeApplicantZipCode(asString(data.zipCode)),
    certifications: asStringArray(data.certifications).slice(0, 10),
    shifts: asStringArray(data.shifts).slice(0, 10),
    scheduleTypes: asStringArray(data.scheduleTypes).slice(0, 10),
    reliableTransportation: asString(data.reliableTransportation).slice(0, 10),
    experience: asString(data.experience).slice(0, 4000),
    resumeFilename: asString(data.resumeFilename).slice(0, 200),
    consent: data.consent === true || data.consent === "yes" || data.consent === "on",
    source: appendReferredBy(
      resolveApplicantSource(asString(data.source), undefined),
      asString(data.referredBy),
    ),
    submittedAt: asString(data.submittedAt) || new Date().toISOString(),
    referredBy: normalizeReferredBy(asString(data.referredBy)) || undefined,
    heard_about_us: normalizeHeardAboutUs(asString(data.heard_about_us)),
  };
}
