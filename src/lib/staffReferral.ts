import { SERVICE_AREA_NAMES } from "@/lib/site";

export const STAFF_REFERRAL_TRACKS = ["caregiver", "client"] as const;
export type StaffReferralTrack = (typeof STAFF_REFERRAL_TRACKS)[number];

export const STAFF_REFERRAL_CITIES = [...SERVICE_AREA_NAMES, "Other"] as const;
export type StaffReferralCity = (typeof STAFF_REFERRAL_CITIES)[number];

export const FORMSUBMIT_STAFF_REFERRAL_AJAX =
  "https://formsubmit.co/ajax/996082e727f5b09536e26136faa79bff";

export type StaffReferralPayload = {
  track: StaffReferralTrack;
  referrerName: string;
  referrerContact: string;
  referredName: string;
  referredPhone: string;
  referredEmail: string;
  city: StaffReferralCity;
  note: string;
};

const MAX_NAME = 120;
const MAX_CONTACT = 160;
const MAX_PHONE = 40;
const MAX_EMAIL = 160;
const MAX_NOTE = 1000;

export function resolveStaffReferralTrack(value: unknown): StaffReferralTrack {
  return value === "client" ? "client" : "caregiver";
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isStaffReferralCity(value: string): value is StaffReferralCity {
  return (STAFF_REFERRAL_CITIES as readonly string[]).includes(value);
}

export function parseStaffReferralPayload(input: unknown): StaffReferralPayload | null {
  if (!input || typeof input !== "object") return null;
  const data = input as Record<string, unknown>;

  const track = data.track === "client" || data.track === "caregiver" ? data.track : null;
  const referrerName = asTrimmedString(data.referrerName);
  const referrerContact = asTrimmedString(data.referrerContact);
  const referredName = asTrimmedString(data.referredName);
  const referredPhone = asTrimmedString(data.referredPhone);
  const referredEmail = asTrimmedString(data.referredEmail);
  const city = asTrimmedString(data.city);
  const note = asTrimmedString(data.note);

  if (!track) return null;
  if (!referrerName || referrerName.length > MAX_NAME) return null;
  if (!referrerContact || referrerContact.length > MAX_CONTACT) return null;
  if (!referredName || referredName.length > MAX_NAME) return null;
  if (!referredPhone || referredPhone.length > MAX_PHONE) return null;
  if (referredEmail && (referredEmail.length > MAX_EMAIL || !referredEmail.includes("@"))) {
    return null;
  }
  if (!isStaffReferralCity(city)) return null;
  if (note.length > MAX_NOTE) return null;

  return {
    track,
    referrerName,
    referrerContact,
    referredName,
    referredPhone,
    referredEmail,
    city,
    note,
  };
}

export function staffReferralSubject(track: StaffReferralTrack): string {
  return track === "client" ? "[Staff Referral — Client]" : "[Staff Referral — Caregiver]";
}

export function staffReferralTrackLabel(track: StaffReferralTrack): string {
  return track === "client" ? "Client Referral" : "Caregiver Referral";
}
