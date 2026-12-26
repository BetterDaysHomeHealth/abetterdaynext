"use client";

import { useEffect } from "react";
import { RESUME_MAX_BYTES } from "@/lib/careers";

function checkedValues(form: HTMLFormElement, name: string): string[] {
  return Array.from(form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)).map(
    (input) => input.value,
  );
}

function collectPayload(form: HTMLFormElement) {
  const data = new FormData(form);
  const resume = data.get("resume");
  const resumeFilename = resume instanceof File && resume.name ? resume.name : "";

  return {
    fullName: String(data.get("fullName") ?? ""),
    phone: String(data.get("phone") ?? ""),
    email: String(data.get("email") ?? ""),
    city: String(data.get("city") ?? ""),
    certifications: checkedValues(form, "certifications"),
    shifts: checkedValues(form, "shifts"),
    scheduleTypes: checkedValues(form, "scheduleTypes"),
    reliableTransportation: String(data.get("reliableTransportation") ?? ""),
    experience: String(data.get("experience") ?? ""),
    resumeFilename,
    consent: data.get("consent") === "yes",
    source: String(data.get("source") ?? "direct"),
    submittedAt: new Date().toISOString(),
  };
}

export function CareerFormEnhancer() {
  useEffect(() => {
    const form = document.getElementById("career-apply-form");
    if (!(form instanceof HTMLFormElement)) return;

    const noneYet = form.querySelector<HTMLInputElement>('input[name="certifications"][value="None yet"]');
    const certInputs = Array.from(
      form.querySelectorAll<HTMLInputElement>('input[name="certifications"]'),
    );
    const resumeInput = form.querySelector<HTMLInputElement>("#appResume");
    const resumeError = document.getElementById("resume-error");

    const onCertChange = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || !noneYet) return;
      if (target === noneYet && noneYet.checked) {
        certInputs.forEach((input) => {
          if (input !== noneYet) input.checked = false;
        });
      } else if (target !== noneYet && target.checked) {
        noneYet.checked = false;
      }
    };

    const onSubmit = (event: SubmitEvent) => {
      const file = resumeInput?.files?.[0];
      if (file && file.size > RESUME_MAX_BYTES) {
        event.preventDefault();
        if (resumeError) {
          resumeError.hidden = false;
          resumeError.textContent = "Please choose a resume under 5 MB, or skip the upload and use the experience box.";
        }
        resumeInput?.focus();
        return;
      }

      if (resumeError) resumeError.hidden = true;

      const payload = collectPayload(form);
      void fetch("/api/careers/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {
        // Tracker sync is best-effort. Native FormSubmit POST still sends the application.
      });
    };

    certInputs.forEach((input) => input.addEventListener("change", onCertChange));
    form.addEventListener("submit", onSubmit);

    return () => {
      certInputs.forEach((input) => input.removeEventListener("change", onCertChange));
      form.removeEventListener("submit", onSubmit);
    };
  }, []);

  return null;
}
