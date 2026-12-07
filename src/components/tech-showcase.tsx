import type { CSSProperties } from "react";
import Image from "next/image";

// Logos in public/tech come from Devicon (MIT). Models without a logo there get a lettered tile.
type Item = { name: string; logo?: string; mark?: string; tint?: string };

const cards: { title: string; glow: string; place: string; wide?: boolean; items: Item[] }[] = [
  {
    title: "Web & mobile",
    glow: "#b7a6ff",
    place: "lg:top-8 lg:left-1/2 lg:w-88 lg:-translate-x-1/2",
    wide: true,
    items: [
      { name: "React", logo: "react" },
      { name: "Angular", logo: "angular" },
      { name: ".NET", logo: "dot-net" },
      { name: "Node.js", logo: "nodejs" },
      { name: "React Native", logo: "react" },
      { name: "Flutter", logo: "flutter" },
    ],
  },
  {
    title: "Cloud",
    glow: "#4cc3ff",
    place: "lg:top-24 lg:left-[3%] lg:w-52 xl:left-[4%] xl:w-60 lg:-rotate-6",
    items: [
      { name: "AWS", logo: "amazonwebservices" },
      { name: "Azure", logo: "azure" },
      { name: "Google Cloud", logo: "googlecloud" },
    ],
  },
  {
    title: "AI models & tools",
    glow: "#6f8cff",
    place: "lg:top-20 lg:right-[3%] lg:w-52 xl:right-[4%] xl:w-60 lg:rotate-6",
    items: [
      { name: "OpenAI", mark: "AI", tint: "#10a37f" },
      { name: "Gemini", mark: "✦", tint: "#3b5bdb" },
      { name: "Llama", mark: "∞", tint: "#0866ff" },
      { name: "LangChain", mark: "LC", tint: "#1c3c3c" },
    ],
  },
  {
    title: "Languages",
    glow: "#ff9d2e",
    place: "lg:top-90 lg:left-[3%] lg:w-52 xl:left-[8%] xl:w-60 lg:rotate-3",
    items: [
      { name: "Java", logo: "java" },
      { name: "Python", logo: "python" },
      { name: "JavaScript", logo: "javascript" },
      { name: "C#", logo: "csharp" },
      { name: "PHP", logo: "php" },
    ],
  },
  {
    title: "Data",
    glow: "#f6447f",
    place: "lg:top-96 lg:right-[3%] lg:w-52 xl:right-[8%] xl:w-60 lg:-rotate-3",
    items: [
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "MySQL", logo: "mysql" },
      { name: "MongoDB", logo: "mongodb" },
    ],
  },
];

// Decorative code on the laptop screen: [indent, width, colour].
const code = [
  [0, 46, "#b7a6ff"], [1, 62, "#ffffff"], [1, 38, "#ff9d2e"], [2, 54, "#4cc3ff"],
  [2, 30, "#ffffff"], [1, 48, "#f6447f"], [0, 24, "#b7a6ff"],
] as const;

export function TechShowcase() {
  return (
    <section aria-labelledby="tech-title" className="shell mt-24">
      <div className="on-dark relative isolate overflow-hidden rounded-3xl bg-[#07021f] px-5 py-10 text-white lg:h-184 lg:p-0">
        <Image src="/team/discussion.jpg" alt="" fill sizes="(min-width: 1280px) 78rem, 100vw" className="-z-20 object-cover opacity-40 blur-[2px]" />
        <div className="absolute inset-0 -z-10 bg-radial from-[#07021f]/30 to-[#07021f] to-75%" />

        <svg aria-hidden viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 -z-10 hidden size-full lg:block">
          <ellipse className="light-ring" cx="500" cy="380" rx="420" ry="120" stroke="#4cc3ff" transform="rotate(-7 500 380)" />
          <ellipse className="light-ring" cx="500" cy="330" rx="390" ry="160" stroke="#b7a6ff" transform="rotate(9 500 330)" />
        </svg>

        <div aria-hidden className="mx-auto w-full max-w-sm lg:absolute lg:top-76 lg:left-1/2 lg:-translate-x-1/2 xl:max-w-md">
          <div className="mx-[7%] aspect-16/10 rounded-t-2xl border-8 border-b-12 border-[#c9c7d6] bg-[#0e0838] p-4 shadow-[0_0_60px_-6px_#5b3fe0]">
            <div className="flex items-center gap-2">
              <Image src="/mark.png" alt="" width={20} height={20} className="size-5 object-contain" />
              <span className="text-[0.65rem] font-semibold tracking-widest text-white/60 uppercase">We make IT happen</span>
            </div>
            <div className="mt-4 space-y-2.5">
              {code.map(([indent, width, color], i) => (
                <span key={i} className="reveal block h-1.5 rounded-full opacity-80" style={{ marginInlineStart: `${indent * 8}%`, width: `${width}%`, background: color, animationDelay: `${i * 120}ms` }} />
              ))}
            </div>
          </div>
          <div className="h-4 rounded-t-sm rounded-b-2xl bg-linear-to-b from-[#e4e2ee] to-[#8e8ba3]" />
        </div>

        <h2 id="tech-title" className="mt-8 text-center lg:absolute lg:inset-x-0 lg:bottom-8 lg:mt-0">
          <span className="block text-xl sm:text-2xl">The technology behind</span>
          <span className="neon block !font-sans text-4xl font-extrabold tracking-tight uppercase sm:text-6xl">your next product</span>
        </h2>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:contents">
          {cards.map((card, i) => (
            <li key={card.title} className={`lg:absolute ${card.place}`}>
              <div className="neon-card h-full rounded-3xl p-5" style={{ "--glow": card.glow, animationDelay: `${i * -1.3}s` } as CSSProperties}>
                <h3 className="text-center text-lg">{card.title}</h3>
                <ul className={card.wide ? "mt-4 grid grid-cols-3 gap-3" : "mt-4 space-y-2"}>
                  {card.items.map((item) => (
                    <li key={item.name} className={card.wide ? "flex flex-col items-center gap-1.5 text-center text-xs" : "flex items-center gap-3 text-sm"}>
                      <span className={`grid shrink-0 place-items-center rounded-lg text-sm font-bold ${card.wide ? "size-11" : "size-8"}`} style={{ background: item.tint ?? "#fff" }}>
                        {item.logo ? <Image src={`/tech/${item.logo}.svg`} alt="" width={28} height={28} unoptimized className={card.wide ? "size-7" : "size-5"} /> : <span aria-hidden>{item.mark}</span>}
                      </span>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
