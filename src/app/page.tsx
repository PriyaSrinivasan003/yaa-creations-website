import { Caveat, Marcellus } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, BrainCircuit, ChartLine, Eye, FolderCheck, Globe, Layers, MessagesSquare, Smile, Workflow } from "lucide-react";
import { Button, CtaBand, SectionHead } from "@/components/ui";
import { WorkflowDemo } from "@/components/workflow-demo";
import { formatDate, posts } from "@/lib/posts";
import { industries, process, products, stack } from "@/lib/site";

const serif = Marcellus({ variable: "--font-marcellus", subsets: ["latin"], weight: "400" });
const script = Caveat({ variable: "--font-script", subsets: ["latin"] });

const highlights = [
  { Icon: Globe, strong: "Serving clients", text: "across India, Canada and Singapore" },
  { Icon: FolderCheck, figure: "100+", strong: "Projects delivered", text: "since we started in 2019" },
  { Icon: Smile, figure: "95%", strong: "Client satisfaction", text: "built on clear communication" },
  { Icon: Layers, figure: "4+", strong: "Industry sectors", text: "including healthcare, finance, retail and banking" },
];

const offers = [
  { title: "AI & Machine Learning", tag: "Smarter decisions", text: "Assistants, agents, vision and prediction built into the systems you already run.", href: "/services/ai-ml-development-services", img: "/team/team.jpg" },
  { title: "Custom Software", tag: "Built around you", text: "Enterprise, web and mobile software shaped to the way your business works.", href: "/services/custom-software-development", img: "/team/discussion.jpg" },
  { title: "Our Products", tag: "Ready to run", text: "YaaConnect for HR and payroll, DocMotez for clinics and healthcare teams.", href: "#products", img: "/team/launch.jpg" },
  { title: "Staff Augmentation", tag: "Scale your team", text: "Engineers, designers and data specialists who work as part of your team.", href: "/services/staff-augmentation", img: "/team/mens-day.jpg" },
];

const capabilities = [
  { Icon: Bot, title: "AI agents", text: "Multi-step agents that plan, call your systems and hand off to people when it matters." },
  { Icon: MessagesSquare, title: "Language & chat", text: "Assistants, translation, voice and sentiment analysis." },
  { Icon: Eye, title: "Computer vision", text: "Object detection and visual inspection from images and video." },
  { Icon: ChartLine, title: "Predictive analytics", text: "Forecast demand, behavior and outcomes from historical data." },
  { Icon: BrainCircuit, title: "Custom models", text: "Machine learning and LLM solutions shaped to your data." },
  { Icon: Workflow, title: "Integration & deployment", text: "AI that runs inside your existing stack, monitored in production." },
];

const technologies = stack.flatMap((g) => g.items);

export default function Home() {
  return (
    <div className={`${serif.variable} ${script.variable} home overflow-x-clip bg-cream`}>
      <section className="on-dark slant-bottom relative isolate bg-ink text-white">
        <div className="aurora absolute inset-0 -z-10" />
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="shell grid items-center gap-14 pt-14 pb-40 sm:pt-20 lg:grid-cols-[1.15fr_1fr]">
          <div className="reveal">
            <h1 className="text-[2.75rem] leading-[1.12] sm:text-6xl">
              The <span className="script">intelligent software</span> partner that makes IT happen.
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-white/75">
              We design, build and run custom software enhanced with AI and machine learning, so your teams automate routine work, decide with confidence and keep growing.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/contact" variant="warm">Start with a brief</Button>
              <Button href="/services" variant="ghost">Explore services</Button>
            </div>
          </div>
          <div className="reveal relative mx-auto w-full max-w-md">
            <div className="absolute -top-6 -right-4 h-3/5 w-3/4 rounded-[56px] bg-white/20 sm:-right-8" />
            <div className="absolute -right-3 -bottom-6 size-32 rounded-br-[64px] bg-brand-orange sm:-right-8 sm:size-44" />
            <div className="absolute -bottom-4 -left-4 size-20 rounded-tl-[40px] bg-brand-pink" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[200px] rounded-b-[40px]">
              <Image src="/team/pongal.jpg" alt="The Yaa Creations team celebrating Pongal in the office" fill priority sizes="(min-width: 1024px) 28rem, 90vw" className="rounded-t-[200px] rounded-b-[40px] object-cover object-[18%_50%] outline-1 -outline-offset-1 outline-white/10" />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Company highlights" className="shell relative -mt-24">
        <ul className="grid rounded-2xl bg-white p-4 shadow-2xl shadow-ink/10 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {highlights.map(({ Icon, figure, strong, text }) => (
            <li key={strong} className="border-black/10 p-4 lg:border-s lg:px-7 lg:first:border-s-0">
              <div className="flex h-10 items-center">
                {figure ? <span className="font-(family-name:--font-marcellus) text-4xl tabular-nums">{figure}</span> : <Icon size={36} strokeWidth={1.5} absoluteStrokeWidth className="text-accent" aria-hidden />}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted"><strong className="font-semibold text-ink">{strong}</strong> {text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell py-24">
        <h2 className="mx-auto max-w-2xl text-center text-3xl leading-tight sm:text-[2.6rem]">
          Driving business growth with <span className="script">AI-powered</span> software for…
        </h2>
        <ul className="mt-16 grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o) => (
            <li key={o.title}>
              <Link href={o.href} className="group block">
                <div className="relative">
                  <div className="relative aspect-[9/10] overflow-hidden rounded-[28px] bg-ink">
                    <Image src={o.img} alt="" fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw" className="rounded-[28px] object-cover outline-1 -outline-offset-1 outline-black/10 grayscale transition-[filter,scale] duration-500 group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0" />
                  </div>
                  <span className="absolute -left-2 bottom-8 -rotate-6 rounded-md bg-ink/90 px-4 py-2 text-sm font-medium text-white shadow-lg">{o.tag}</span>
                  <span className="absolute -bottom-2 left-10 size-5 rotate-45 rounded-br-sm bg-ink" />
                </div>
                <h3 className="mt-7 flex items-center gap-2 text-xl">
                  <span className="size-1.5 rounded-full bg-brand-orange" />
                  {o.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-accent uppercase">
                  Find out more
                  <ArrowRight size={16} strokeWidth={2.5} absoluteStrokeWidth className="transition-[translate] group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative pt-16 pb-24 sm:pt-32">
        <p aria-hidden className="outline-word absolute top-0 left-[3vw]">intelligent</p>
        <p aria-hidden className="outline-word absolute top-20 right-0 !text-[7rem] hidden [writing-mode:vertical-rl] xl:block">automation</p>
        <div className="relative mx-auto w-full max-w-5xl px-5">
          <div className="absolute -top-10 -left-8 size-56 rounded-[56px] bg-brand-orange" />
          <div className="absolute -right-8 -bottom-10 size-44 rounded-br-[80px] bg-brand-pink" />
          <div className="on-dark relative isolate grid items-center gap-8 overflow-hidden rounded-3xl bg-ink p-5 text-white shadow-2xl shadow-ink/30 sm:p-10 lg:grid-cols-2">
            <div className="aurora absolute inset-0 -z-10" />
            <h2 className="text-4xl leading-tight sm:text-5xl">
              Automating <span className="script">routine work</span> and unlocking <span className="script">better decisions</span>
            </h2>
            <WorkflowDemo />
          </div>
        </div>
        <h2 className="shell mt-24 text-center !font-sans text-sm font-bold tracking-widest uppercase">Technologies we build with</h2>
        <ul className="shell mt-6 flex flex-wrap justify-center gap-3">
          {technologies.map((t) => (
            <li key={t} className="card rounded-xl px-6 py-3 text-sm font-semibold">{t}</li>
          ))}
        </ul>
      </section>

      <section id="products" className="on-dark slant-top bg-ink pt-36 pb-24 text-white">
        <div className="shell">
          <h2 className="text-center text-3xl sm:text-[2.6rem]">
            Meet the platforms we <span className="script">build and run</span>
          </h2>
          <div className="mx-auto mt-14 grid max-w-5xl gap-5 lg:grid-cols-2">
            {products.map((p) => (
              <article key={p.name} className="flex flex-col items-start rounded-3xl bg-white p-8 text-ink sm:p-10">
                <p className="text-sm font-semibold text-accent">{p.kind}</p>
                <h3 className="mt-2 text-4xl">{p.name}</h3>
                <p className="mt-4 leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-6 mb-8 flex flex-wrap gap-2">
                  {p.features.map((f) => <li key={f} className="rounded-full bg-mist px-4 py-1.5 text-sm">{f}</li>)}
                </ul>
                <div className="mt-auto"><Button href={p.href}>Request a demo</Button></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-24">
        <SectionHead eyebrow="AI technologies" title="From idea to intelligence in production" text="Practical AI that earns its place: connected to your data, measured against your goals." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ Icon, title, text }) => (
            <li key={title} className="card rounded-3xl p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-ink text-brand-orange">
                <Icon size={22} strokeWidth={2} absoluteStrokeWidth aria-hidden />
              </span>
              <h3 className="mt-6 text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell pb-24">
        <SectionHead eyebrow="Industries" title="Domain knowledge where it counts" />
        <dl className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((x) => (
            <div key={x.name} className="border-t border-black/10 py-6">
              <dt className="font-(family-name:--font-marcellus) text-xl">{x.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{x.uses}</dd>
            </div>
          ))}
        </dl>
        <ol className="mt-16 grid gap-4 md:grid-cols-4">
          {process.map((p, i) => (
            <li key={p.title} className="card rounded-3xl p-7">
              <span className="text-sm font-semibold tabular-nums text-accent">0{i + 1}</span>
              <h3 className="mt-4 text-xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead eyebrow="Insights" title="Thinking from our teams" />
          <Button href="/insights" variant="outline">All insights</Button>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/insights/${p.slug}`} className="card card-link rounded-3xl p-7">
              <p className="text-sm text-muted">{p.topic} · {formatDate(p.date)}</p>
              <h3 className="mt-4 text-xl leading-snug">{p.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
