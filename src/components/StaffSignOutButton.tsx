"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function StaffSignOutButton() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const onSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await fetch("/api/staff/auth", { method: "DELETE" });
    } finally {
      router.refresh();
    }
  };

  return (
    <button type="button" className="btn btn-outline-dark" onClick={onSignOut} disabled={isSigningOut}>
      {isSigningOut ? "Signing Out…" : "Sign Out"}
    </button>
  );
}
