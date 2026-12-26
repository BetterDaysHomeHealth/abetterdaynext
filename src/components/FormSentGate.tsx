"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

export function FormSentGate({
  param,
  success,
  children,
}: {
  param: string;
  success: ReactNode;
  children: ReactNode;
}) {
  const searchParams = useSearchParams();
  if (searchParams.get(param) === "true") {
    return <>{success}</>;
  }
  return <>{children}</>;
}
