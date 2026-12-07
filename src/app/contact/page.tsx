import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { company, offices } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact", description: "Talk to Yaa Creations in India, Canada or Singapore." };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Start with a brief" text="Tell us what you are trying to change. A few sentences is enough to begin." />
      <section className="shell grid gap-14 py-20 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />
        <aside aria-label="Offices and email" className="rounded-3xl bg-mist p-8">
          <p className="text-sm text-muted">General enquiries</p>
          <a className="font-semibold" href={`mailto:${company.email}`}>{company.email}</a>
          <p className="mt-4 text-sm text-muted">Sales</p>
          <a className="font-semibold" href={`mailto:${company.salesEmail}`}>{company.salesEmail}</a>
          <ul className="mt-6">
            {offices.map((o) => (
              <li key={o.country + o.role} className="border-t border-black/10 py-5 last:pb-0">
                <h2 className="font-semibold">{o.country} · {o.role}</h2>
                {o.lines.map((l) => <p key={l} className="mt-1 text-sm text-muted">{l}</p>)}
                {o.phone && <a className="mt-2 inline-block text-sm tabular-nums" href={`tel:${o.phone.replace(/[^+\d]/g, "")}`}>{o.phone}</a>}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
