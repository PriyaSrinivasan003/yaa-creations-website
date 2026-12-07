import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { formatDate, posts } from "@/lib/posts";

export const metadata: Metadata = { title: "Insights", description: "Articles on software, design and digital transformation." };

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Ideas for building better software" text="Notes from our work across healthcare, finance, retail and engineering teams." />
      <section className="shell grid gap-4 pt-20 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} href={`/insights/${p.slug}`} className="card card-link rounded-3xl p-8">
            <p className="text-sm text-muted">{p.topic} · {formatDate(p.date)}</p>
            <h2 className="mt-4 text-xl font-semibold leading-snug">{p.title}</h2>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.paragraphs[0]}</p>
          </Link>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
