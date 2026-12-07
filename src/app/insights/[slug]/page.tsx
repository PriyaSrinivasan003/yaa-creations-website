import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, PageHero } from "@/components/ui";
import { formatDate, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.paragraphs[0].slice(0, 155) } : {};
}

export default async function PostPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={post.topic} title={post.title} text={`Published ${formatDate(post.date)}`} />
      <article className="mx-auto max-w-2xl px-5 pt-16 text-lg leading-8 text-ink/85">
        {post.paragraphs.map((p) => <p key={p} className="mb-6">{p}</p>)}
        {post.list && (
          <>
            <h2 className="mt-10 mb-4 text-2xl font-semibold text-ink">{post.listTitle}</h2>
            <ul className="mb-6 list-disc space-y-2 ps-6">
              {post.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </>
        )}
        {post.closing && <p>{post.closing}</p>}
      </article>
      <CtaBand />
    </>
  );
}
