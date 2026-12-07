"use client";

import { useState } from "react";
import { Banknote, Check, HeartPulse, Users } from "lucide-react";

const flows = [
  {
    id: "health",
    label: "Healthcare",
    Icon: HeartPulse,
    request: "Book a follow-up and brief the doctor.",
    steps: ["Read the appointment request", "Match an open slot", "Summarize the patient history", "Doctor reviews and approves"],
  },
  {
    id: "hr",
    label: "HR",
    Icon: Users,
    request: "Close this month's attendance for payroll.",
    steps: ["Collect attendance records", "Flag missing punches", "Draft the payroll sheet", "HR reviews and approves"],
  },
  {
    id: "finance",
    label: "Finance",
    Icon: Banknote,
    request: "Check today's transactions for anomalies.",
    steps: ["Score each transaction", "Group unusual patterns", "Explain why each was flagged", "Analyst reviews and approves"],
  },
];

export function WorkflowDemo() {
  const [active, setActive] = useState(flows[0].id);
  const flow = flows.find((f) => f.id === active)!;

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl">
      <div className="flex gap-1" role="group" aria-label="Choose an example workflow">
        {flows.map(({ id, label, Icon }) => (
          <button key={id} type="button" aria-pressed={id === active} onClick={() => setActive(id)} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-2xl text-sm font-medium text-white/70 transition-colors hover:text-white aria-pressed:bg-white aria-pressed:text-ink">
            <Icon size={16} strokeWidth={2} absoluteStrokeWidth className="hidden sm:block" aria-hidden />
            {label}
          </button>
        ))}
      </div>
      <div key={flow.id} className="mt-3 rounded-2xl bg-[#090226]/80 p-5" aria-live="polite">
        <p className="rounded-xl bg-white/10 px-4 py-3 text-sm">“{flow.request}”</p>
        <ol className="mt-5 space-y-4">
          {flow.steps.map((step, i) => (
            <li key={step} className="reveal flex items-center gap-3 text-sm text-white/85" style={{ animationDelay: `${150 + i * 180}ms` }}>
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-orange text-ink">
                <Check size={13} strokeWidth={2.5} absoluteStrokeWidth aria-hidden />
              </span>
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/55">Illustrative workflow. People stay in control of every decision.</p>
      </div>
    </div>
  );
}
