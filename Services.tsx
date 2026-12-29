import type { MouseEvent } from "react";
import { SERVICES } from "../data";
import { Arrow, ServiceIconSvg } from "./Icons";

export function Marquee() {
  const items = ["Mixing & Mastering", "Studio Recording", "Original Songs", "Cover Songs", "Voiceover", "Video Editing"];
  const row = [...items, ...items];
  return (
    <div className="relative -rotate-1 overflow-hidden border-y border-brand-500/20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-700 py-5 text-white">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
            {t}
            <span className="text-white/50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Services({ onPick }: { onPick: (title: string) => void }) {
  const spotlight = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <section id="services" className="relative py-16 sm:py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
          <div>
            <p className="reveal mb-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">— What we do</p>
            <h2 className="reveal font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Six ways we make
              <br />
              your project <span className="text-gradient">shine.</span>
            </h2>
          </div>
          <p className="reveal max-w-md text-zinc-600 dark:text-zinc-400">
            From the first take to the final frame — audio and visual production under one roof, crafted with care and a creative ear.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.id}
              onMouseMove={spotlight}
              className="reveal group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand-500/50 hover:shadow-2xl hover:shadow-brand-500/10 sm:p-8 dark:border-white/10 dark:bg-white/[0.03]"
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: "radial-gradient(400px circle at var(--x) var(--y), rgba(185,44,214,0.15), transparent 60%)" }}
              />
              <div className="relative">
                <div className="mb-6 flex items-start justify-between sm:mb-8">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-800 text-white shadow-lg shadow-brand-500/30 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 sm:h-16 sm:w-16">
                    <ServiceIconSvg name={s.icon} className="h-7 w-7 sm:h-8 sm:w-8" />
                  </div>
                  <span className="font-display text-4xl font-bold text-zinc-100 transition-colors group-hover:text-brand-500/20 sm:text-5xl dark:text-white/5">
                    0{i + 1}
                  </span>
                </div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">{s.short}</p>
                <h3 className="mb-4 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mb-6 leading-relaxed text-zinc-600 dark:text-zinc-400">{s.desc}</p>
                <div className="mb-8 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => onPick(s.title)}
                  className="inline-flex items-center gap-2 font-semibold text-brand-600 transition-all group-hover:gap-4 dark:text-brand-300"
                >
                  Book this service <Arrow className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
