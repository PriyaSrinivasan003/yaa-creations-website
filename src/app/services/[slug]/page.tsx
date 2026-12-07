import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Button, CtaBand, PageHero, SectionHead } from "@/components/ui";
import { services } from "@/lib/site";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return service ? { title: service.title, description: service.short } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHero eyebrow={service.title} title={service.headline} text={service.intro}>
        <Button href="/contact" variant="warm">Discuss your project</Button>
      </PageHero>

      <section className="shell py-24">
        <SectionHead eyebrow="Capabilities" title="What we deliver" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.groups.map((g) => (
            <article key={g.title} className="card rounded-3xl p-7">
              <h3 className="text-lg font-semibold">{g.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check size={18} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0 text-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="shell">
          <SectionHead eyebrow="Process" title="How an engagement runs" />
          <ol className="mt-10 flex flex-wrap gap-3">
            {service.process.map((step, i) => (
              <li key={step} className="card flex items-center gap-3 rounded-full py-2 ps-2 pe-5 font-medium">
                <span className="grid size-9 place-items-center rounded-full bg-ink text-sm tabular-nums text-white">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <h2 className="eyebrow mt-14">Tools and technologies</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {service.stack.map((t) => <li key={t} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm">{t}</li>)}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
