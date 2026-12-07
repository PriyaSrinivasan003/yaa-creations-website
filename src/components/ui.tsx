import Link from "next/link";
import { ArrowRight } from "lucide-react";

const variants = {
  primary: "bg-ink text-white hover:bg-ink-2",
  warm: "bg-brand-orange text-ink hover:bg-[#ffa22e]",
  ghost: "bg-white/10 text-white hover:bg-white/15",
  outline: "bg-white text-ink shadow-(--shadow-border) hover:shadow-(--shadow-border-hover)",
};

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
}) {
  const className = `inline-flex min-h-12 items-center gap-2 rounded-full border border-transparent ps-6 pe-[22px] text-sm font-semibold transition-[background-color,box-shadow,scale] active:scale-[0.97] ${variants[variant]}`;
  const content = (
    <>
      {children}
      <ArrowRight size={16} strokeWidth={2} absoluteStrokeWidth aria-hidden />
    </>
  );
  return href.startsWith("http") ? (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.75rem] sm:leading-[1.12]">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed opacity-75">{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="px-2 sm:px-3">
      <section className="on-dark relative isolate overflow-hidden rounded-[28px] bg-ink text-white">
        <div className="aurora absolute inset-0 -z-10" />
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="shell reveal py-20 sm:py-28">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </section>
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="shell py-20">
      <div className="on-dark relative isolate overflow-hidden rounded-[28px] bg-ink px-6 py-14 text-center text-white sm:px-12 sm:py-20">
        <div className="aurora absolute inset-0 -z-10" />
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Every business is different. Your software should be too.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-white/75">
          Tell us the one problem you need solved. We will come back with a practical way to build it.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/contact" variant="warm">Start with a brief</Button>
          <Button href="/services" variant="ghost">Explore services</Button>
        </div>
      </div>
    </section>
  );
}
