import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Founded in 2019, Yaa Creations turns complex business challenges into digital solutions.",
};

const values = [
  ["Proven track record", "Years of successful project delivery."],
  ["Industry specialization", "Deep domain knowledge in the sectors we serve."],
  ["Innovation-driven", "Modern technology applied to real problems."],
  ["Client-centric", "Collaborative and transparent engagement."],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="A technology partner, not just a software company" text="Founded in 2019, Yaa Creations turns complex business challenges into practical digital strategy and software." />

      <section className="shell py-24">
        <Image src="/team/team.jpg" alt="Members of the Yaa Creations team in the office" width={1536} height={1152} priority sizes="(min-width: 1280px) 76rem, 100vw" className="max-h-[36rem] w-full rounded-[28px] object-cover outline-1 -outline-offset-1 outline-black/10" />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <article className="card rounded-3xl p-8">
            <h2 className="eyebrow">Vision</h2>
            <p className="mt-4 font-display text-2xl leading-snug">To be the premier technology partner that transforms businesses through intelligent, innovative and strategic digital solutions.</p>
          </article>
          <article className="card rounded-3xl p-8">
            <h2 className="eyebrow">Mission</h2>
            <p className="mt-4 font-display text-2xl leading-snug">To deliver exceptional software services that turn business challenges into seamless, efficient digital solutions.</p>
          </article>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="shell">
          <SectionHead eyebrow="Why Yaa" title="What you can expect from us" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([title, text]) => (
              <li key={title} className="card rounded-3xl p-7">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell pt-24">
        <SectionHead eyebrow="Where we are" title="Global mindset, local understanding" />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((o) => (
            <li key={o.country + o.role} className="border-t border-black/10 pt-5">
              <h3 className="text-xl font-semibold">{o.country}</h3>
              <p className="mt-1 text-sm font-medium text-accent">{o.role}</p>
              {o.lines.map((l) => <p key={l} className="mt-2 text-sm text-muted">{l}</p>)}
              {o.phone && <p className="mt-2 text-sm tabular-nums">{o.phone}</p>}
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
