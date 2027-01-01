export const HEARD_ABOUT_US_OPTIONS = [
  "Word of mouth (family/friends/client)",
  "A senior living community or senior center",
  "An attorney, care manager or financial advisor",
  "A hospital, rehab facility, doctor or CSB",
  "My health plan (Sentara, Aetna, Anthem, Humana) or a directory (211, VirginiaNavigator)",
  "Google search or Google Maps",
  "Better Days Facebook/Instagram/LinkedIn post",
  "A Facebook group",
  "Indeed or another job board",
  "A Better Days employee",
  "Moms in Motion change",
  "Other",
] as const;

export type HeardAboutUsOption = (typeof HEARD_ABOUT_US_OPTIONS)[number];

export function normalizeHeardAboutUs(value: string): string {
  const trimmed = value.trim();
  return HEARD_ABOUT_US_OPTIONS.includes(trimmed as HeardAboutUsOption) ? trimmed : "";
}
