"use client";

import { useActionState } from "react";
import { company } from "@/lib/site";
import { sendEnquiry, type ContactState } from "./actions";

const field = "mt-2 w-full rounded-xl border border-[#8a86a3] bg-white px-4 py-3 text-base";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendEnquiry, { status: "idle" });
  const v = state.values;

  if (state.status === "sent") {
    return <p role="status" className="rounded-2xl bg-mist p-6 text-lg">Thank you. Your message is on its way and we will get back to you.</p>;
  }

  const mailto = v
    ? `mailto:${company.salesEmail}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\n${v.name} (${v.email})`)}`
    : "";

  return (
    <form action={action} className="grid content-start gap-5 sm:grid-cols-2">
      <label className="text-sm font-medium">Name
        <input name="name" required maxLength={100} autoComplete="name" defaultValue={v?.name} className={field} />
      </label>
      <label className="text-sm font-medium">Work email
        <input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={v?.email} className={field} />
      </label>
      <label className="text-sm font-medium sm:col-span-2">Subject
        <input name="subject" required maxLength={150} defaultValue={v?.subject} className={field} />
      </label>
      <label className="text-sm font-medium sm:col-span-2">What do you need?
        <textarea name="message" required maxLength={4000} rows={6} defaultValue={v?.message} className={field} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-ink px-8 text-sm font-semibold text-white hover:bg-ink-2 disabled:opacity-40">
          {pending ? "Sending…" : "Send message"}
        </button>
        <div aria-live="polite" className="mt-4 text-sm">
          {state.status === "invalid" && <p className="text-red-700">Please fill in every field with a valid email address.</p>}
          {state.status === "fallback" && (
            <p>We couldn’t send this from the website. <a className="font-semibold text-accent underline" href={mailto}>Send it from your email app instead</a>.</p>
          )}
        </div>
      </div>
    </form>
  );
}
