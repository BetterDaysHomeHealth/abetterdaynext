"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function StaffSignInForm() {
  const router = useRouter();
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/staff/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessCode }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !result?.ok) {
        setError(result?.error || "That access code is not valid.");
        setIsSubmitting(false);
        return;
      }

      router.refresh();
    } catch {
      setError("Sign-in could not be completed. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <form className="staff-signin-form" onSubmit={onSubmit}>
      <div className="form-group">
        <label htmlFor="staffAccessCode">Access Code</label>
        <input
          id="staffAccessCode"
          name="accessCode"
          type="password"
          autoComplete="current-password"
          value={accessCode}
          onChange={(event) => setAccessCode(event.target.value)}
          required
        />
      </div>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary staff-signin-submit" disabled={isSubmitting}>
        {isSubmitting ? "Signing In…" : "Sign In"}
      </button>
    </form>
  );
}
