"use client";

import { useSyncExternalStore } from "react";
import { SOURCE_STORAGE_KEY, sanitizeApplicantSource } from "@/lib/careers";

function subscribe() {
  return () => {};
}

function getStoredSource() {
  try {
    return sanitizeApplicantSource(sessionStorage.getItem(SOURCE_STORAGE_KEY) || "") || "direct";
  } catch {
    return "direct";
  }
}

function getServerSource() {
  return "direct";
}

export function HiddenSourceField({ urlSource }: { urlSource?: string | null }) {
  const fromUrl = urlSource ? sanitizeApplicantSource(urlSource) : "";
  const storedSource = useSyncExternalStore(subscribe, getStoredSource, getServerSource);

  return <input type="hidden" name="source" value={fromUrl || storedSource} />;
}
