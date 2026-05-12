"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import type { AppointmentFormState } from "./actions";
import { submitAppointment } from "./actions";
import Link from "next/link";

const initialState: AppointmentFormState = { status: "idle" };

const occasions = [
  { value: "wedding", label: "Wedding" },
  { value: "prom", label: "Prom" },
  { value: "tailoring", label: "Tailoring" },
  { value: "custom-suit", label: "Custom suit" },
  { value: "tuxedo", label: "Tuxedo" },
  { value: "other", label: "Other" },
] as const;

const timeWindows = [
  { value: "morning", label: "Morning · 9 — 12" },
  { value: "midday", label: "Midday · 12 — 3" },
  { value: "afternoon", label: "Afternoon · 3 — 6" },
  { value: "evening", label: "Evening · by request" },
  { value: "flexible", label: "Flexible — advise me" },
] as const;

const fieldClass =
  "w-full rounded-sm border border-white/[0.1] bg-white/[0.03] px-4 py-3.5 text-[0.9375rem] text-warm-white placeholder:text-mist/45 shadow-inner shadow-black/20 transition-[border-color,box-shadow,background-color] outline-none focus:border-gold/40 focus:bg-white/[0.05] focus:ring-1 focus:ring-gold/15 min-h-[3rem]";

const labelClass =
  "mb-2 block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold/90";

function SubmitRow() {
  const { pending } = useFormStatus();
  return (
    <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <p className="max-w-[16rem] text-[0.7rem] leading-relaxed uppercase tracking-[0.16em] text-mist/85">
        Concierge reply within one business day.
      </p>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-14 min-w-[12rem] shrink-0 items-center justify-center rounded-sm border border-gold/50 bg-gold/[0.12] px-10 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-cream shadow-[0_0_0_1px_rgba(197,168,90,0.18)_inset] transition-[background-color,border-color,opacity] hover:border-gold/70 hover:bg-gold/18 disabled:cursor-not-allowed disabled:opacity-55"
      >
        {pending ? "Sending…" : "Request your fitting"}
      </button>
    </div>
  );
}

export function AppointmentForm() {
  const [state, formAction] = useActionState(submitAppointment, initialState);
  const [occasion, setOccasion] = useState("");

  if (state.status === "success") {
    return (
      <div className="mx-auto max-w-xl rounded-sm border border-white/[0.09] bg-gradient-to-b from-graphite/80 to-ink/90 p-10 shadow-[0_28px_64px_-28px_rgba(0,0,0,0.85)] sm:p-12">
        <div className="h-px w-14 bg-gradient-to-r from-gold to-transparent" />
        <p className="mt-8 font-serif text-2xl font-light leading-snug text-warm-white sm:text-[1.75rem]">
          Thank you — your request is with the atelier.
        </p>
        <p className="mt-5 text-[0.9375rem] leading-[1.8] text-mist">
          We’ll confirm your preferred window privately by email or phone.
          Nothing loud — just clarity.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/[0.12] bg-white/[0.03] px-6 text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-warm-white transition-colors hover:border-gold/30"
          >
            Return home
          </Link>
          <button
            type="button"
            onClick={() => {
              window.location.assign("/appointments");
            }}
            className="inline-flex min-h-12 items-center justify-center rounded-sm border border-gold/40 bg-gold/[0.08] px-6 text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-cream transition-colors hover:border-gold/60"
          >
            Begin the fitting
          </button>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-10" noValidate>
      {state.status === "error" && (
        <div
          role="alert"
          className="rounded-sm border border-red-500/25 bg-red-500/[0.07] px-4 py-3 text-sm text-cream"
        >
          {state.message}
        </div>
      )}

      <fieldset className="space-y-4">
        <legend className={labelClass}>Occasion</legend>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {occasions.map((o) => (
            <label
              key={o.value}
              className={`relative flex min-h-[3.25rem] cursor-pointer items-center justify-center rounded-sm border px-3 text-center text-[0.72rem] font-medium uppercase tracking-[0.12em] transition-[border-color,background-color,color] ${
                occasion === o.value
                  ? "border-gold/50 bg-gold/[0.12] text-cream"
                  : "border-white/[0.1] bg-white/[0.02] text-mist hover:border-white/20 hover:text-warm-white"
              }`}
            >
              <input
                type="radio"
                name="occasion"
                value={o.value}
                className="sr-only"
                checked={occasion === o.value}
                onChange={() => setOccasion(o.value)}
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Full name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="Best number to reach you"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="For your confirmation"
          className={fieldClass}
        />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="preferredDate" className={labelClass}>
            Preferred date
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            required
            className={`${fieldClass} scheme-dark`}
          />
        </div>
        <div>
          <label htmlFor="preferredTime" className={labelClass}>
            Time window
          </label>
          <select
            id="preferredTime"
            name="preferredTime"
            required
            defaultValue=""
            className={`${fieldClass} appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20fill=%27none%27%20viewBox=%270%200%2024%2024%27%20stroke=%27%23c5a85a%27%3E%3Cpath%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%20stroke-width=%272%27%20d=%27M19%209l-7%207-7-7%27/%3E%3C/svg%3E')] bg-[length:1.125rem] bg-[right_1rem_center] bg-no-repeat pr-11`}
          >
            <option value="" disabled>
              Select
            </option>
            {timeWindows.map((t) => (
              <option key={t.value} value={t.value} className="bg-ink text-warm-white">
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {occasion === "wedding" && (
        <div className="grid gap-8 rounded-sm border border-gold/15 bg-gold/[0.04] p-6 sm:grid-cols-2">
          <div>
            <label htmlFor="weddingPartySize" className={labelClass}>
              Party size <span className="font-normal text-mist">· optional</span>
            </label>
            <input
              id="weddingPartySize"
              name="weddingPartySize"
              type="number"
              min={1}
              placeholder="e.g. 6"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="eventDate" className={labelClass}>
              Event date <span className="font-normal text-mist">· optional</span>
            </label>
            <input
              id="eventDate"
              name="eventDate"
              type="date"
              className={`${fieldClass} scheme-dark`}
            />
          </div>
        </div>
      )}

      <div>
        <label htmlFor="notes" className={labelClass}>
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          placeholder="Fabric ideas, timeline, who’s joining you — as much or as little as you like."
          className={`${fieldClass} min-h-[8.5rem] resize-y py-4`}
        />
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="bot-field">Do not fill</label>
        <input type="text" id="bot-field" name="bot-field" tabIndex={-1} autoComplete="off" />
      </div>

      <SubmitRow />
    </form>
  );
}
