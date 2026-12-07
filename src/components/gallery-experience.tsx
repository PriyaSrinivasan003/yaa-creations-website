"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { gallery } from "@/lib/site";

const RING = 14;
const ring = Array.from({ length: RING }, (_, i) => i % gallery.length);
const tags = ["All", ...new Set(gallery.map((g) => g.tag))];
const round = "grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20";

export function GalleryExperience() {
  const [paused, setPaused] = useState(false);
  const [tag, setTag] = useState("All");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = gallery[active];

  function show(index: number) {
    setActive(index);
    setOpen(true);
    dialog.current?.showModal();
  }
  const step = (by: number) => setActive((i) => (i + by + gallery.length) % gallery.length);

  return (
    <section className="on-dark overflow-hidden rounded-[28px] bg-[#1b191a] text-white">
      <div className="relative py-6">
        <div className="orbit relative isolate" data-paused={paused || open}>
          {ring.map((index, i) => (
            <button
              key={i}
              type="button"
              onClick={() => show(index)}
              // Repeated cards fill the ring; keyboard and screen readers meet each photo once.
              tabIndex={i < gallery.length ? 0 : -1}
              aria-hidden={i >= gallery.length}
              aria-label={`View photo: ${gallery[index].caption}`}
              className="orbit-card overflow-hidden rounded-xl shadow-xl shadow-black/40 transition-[scale] duration-300"
              style={{ "--base": `${(360 / RING) * i - 90}deg` } as React.CSSProperties}
            >
              <Image src={gallery[index].src} alt="" fill sizes="(min-width: 768px) 220px, 30vw" loading="eager" className="rounded-xl object-cover outline-1 -outline-offset-1 outline-white/10" />
            </button>
          ))}
          <h1 className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center leading-none drop-shadow-[0_2px_12px_rgb(0_0_0/0.8)]">
            <span className="font-sans tracking-tight" style={{ fontSize: "calc(var(--r) * 0.2)" }}>Life at</span>
            <em className="font-(family-name:--font-playfair) -mt-1" style={{ fontSize: "calc(var(--r) * 0.18)" }}>Yaa Creations</em>
          </h1>
          <p className="absolute start-10 top-1/2 hidden -translate-y-1/2 text-sm text-white/60 xl:block">Timeless moments</p>
          <p className="absolute end-10 top-1/2 hidden -translate-y-1/2 text-sm text-white/60 xl:block">Through memories</p>
        </div>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play animation" : "Pause animation"} className={`${round} absolute end-5 bottom-5 motion-reduce:hidden`}>
          {paused ? <Play size={18} className="translate-x-px" aria-hidden /> : <Pause size={18} aria-hidden />}
        </button>
      </div>

      <div className="shell border-t border-white/10 py-14">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-3xl font-semibold tracking-tight">Every <em className="font-(family-name:--font-playfair) font-normal">moment</em></h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
            {tags.map((t) => (
              <button key={t} type="button" aria-pressed={t === tag} onClick={() => setTag(t)} className="min-h-11 rounded-full bg-white/10 px-5 text-sm font-medium aria-pressed:bg-white aria-pressed:text-ink">
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((g, i) => (tag === "All" || g.tag === tag) && (
            <figure key={g.src} className="mb-5 break-inside-avoid">
              <button type="button" onClick={() => show(i)} aria-label={`View photo: ${g.caption}`} className="group block w-full overflow-hidden rounded-2xl">
                <Image src={g.src} alt="" width={g.w} height={g.h} sizes="(min-width: 1024px) 25rem, (min-width: 640px) 50vw, 100vw" className="rounded-2xl outline-1 -outline-offset-1 outline-white/10 transition-[scale] duration-500 group-hover:scale-105" />
              </button>
              <figcaption className="mt-2 text-sm text-white/65">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto w-[min(64rem,calc(100vw-1.5rem))] overscroll-contain rounded-3xl bg-[#1b191a] p-2 text-white backdrop:bg-black/85"
      >
        <div className="relative h-[min(70dvh,44rem)]">
          {open && <Image src={photo.src} alt={photo.caption} fill sizes="(min-width: 1024px) 64rem, 100vw" className="rounded-2xl object-contain" />}
        </div>
        <div className="flex items-center gap-2 px-2 pt-3 pb-1">
          <p className="me-auto text-sm" aria-live="polite">{photo.caption}</p>
          <button type="button" className={round} onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft size={20} aria-hidden /></button>
          <button type="button" className={round} onClick={() => step(1)} aria-label="Next photo"><ChevronRight size={20} aria-hidden /></button>
          <button type="button" className={round} onClick={() => dialog.current?.close()} aria-label="Close"><X size={20} aria-hidden /></button>
        </div>
      </dialog>
    </section>
  );
}
