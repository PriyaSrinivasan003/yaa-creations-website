import { PageHero } from "./ui";

type Block = { type: string; text?: string; items?: string[] };

export function LegalPage({ title, blocks }: { title: string; blocks: Block[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text="Yaa Creations" />
      <article className="mx-auto max-w-2xl px-5 py-16 leading-7 text-ink/85">
        {blocks.map((b, i) => {
          if (b.type === "h2") return <h2 key={i} className="mt-10 mb-3 text-2xl font-semibold text-ink">{b.text}</h2>;
          if (b.type === "h3") return <h3 key={i} className="mt-6 mb-2 text-lg font-semibold text-ink">{b.text}</h3>;
          if (b.type === "ul") return <ul key={i} className="mb-4 list-disc space-y-1 ps-6">{b.items!.map((x) => <li key={x}>{x}</li>)}</ul>;
          return <p key={i} className="mb-4">{b.text}</p>;
        })}
      </article>
    </>
  );
}
