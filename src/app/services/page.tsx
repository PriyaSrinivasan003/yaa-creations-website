import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "AI and ML, custom software, web, mobile, UI/UX, support and staff augmentation services.",
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything it takes to ship and run software" text="Engage us for a whole product, a single capability or extra hands inside your team." />
      <section className="shell grid gap-4 pt-20 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className={`card card-link flex flex-col rounded-3xl p-8 ${i === 0 ? "bg-ink! text-white md:col-span-2 lg:col-span-3" : ""}`}>
            <h2 className="text-2xl font-semibold">{s.title}</h2>
            <p className={`mt-3 max-w-xl leading-relaxed ${i === 0 ? "text-white/75" : "text-muted"}`}>{s.short}</p>
            <span className={`mt-auto pt-8 text-sm font-semibold ${i === 0 ? "text-brand-orange" : "text-accent"}`}>Learn more →</span>
          </Link>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
