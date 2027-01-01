"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import {
  SOURCE_STORAGE_KEY,
  readApplicantSourceParam,
} from "@/lib/careers";

export function SourceCapture() {
  const searchParams = useSearchParams();

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SOURCE_STORAGE_KEY)) return;
      const source = readApplicantSourceParam(
        searchParams.get("source") ?? undefined,
        searchParams.get("utm_source") ?? undefined,
      );
      if (!source) return;
      sessionStorage.setItem(SOURCE_STORAGE_KEY, source);
    } catch {
      // sessionStorage can be unavailable; forms still fall back to the URL or "direct".
    }
  }, [searchParams]);

  return null;
}
