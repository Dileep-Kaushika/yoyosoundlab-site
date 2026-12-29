import { useEffect, useRef, useState } from "react";
import { useCountUp } from "../hooks";
import { LogoFull } from "./Logo";
import { Check } from "./Icons";

function Stat({ n, suffix, label, start }: { n: number; suffix: string; label: string; start: boolean }) {
  const v = useCountUp(n, start);
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white/60 p-3 text-center backdrop-blur sm:rounded-3xl sm:p-6 sm:text-left dark:border-white/10 dark:bg-white/[0.03]">
      <div className="font-display text-2xl font-bold sm:text-4xl lg:text-5xl">
        <span className="text-gradient">
          {v}
          {suffix}
        </span>
      </div>
      <div className="mt-1 text-[11px] leading-tight text-zinc-500 sm:mt-2 sm:text-sm dark:text-zinc-400">{label}</div>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStart(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" className="relative overflow-hidden py-16 sm:py-24 lg:py-36">
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-brand-500/15 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="reveal relative">
          <div className="relative mx-auto flex max-w-md items-center justify-center overflow-hidden rounded-[2rem] border border-zinc-200 bg-gradient-to-br from-zinc-50 to-brand-50 p-8 pb-12 sm:aspect-square sm:rounded-[2.5rem] sm:p-12 dark:border-white/10 dark:from-white/[0.04] dark:to-brand-900/40">
            <div className="bg-grid absolute inset-0 opacity-60" />
            {/* sound wave rings */}
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="animate-ring absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand-500/30"
                style={{ animationDelay: `${i * 0.66}s`, animationDuration: "3s" }}
              />
            ))}
            <LogoFull className="relative w-full max-w-[13rem] sm:max-w-[17rem]" />
          </div>
          {/* Founder badge: below the card on phones, floating off the corner on larger screens */}
          <div className="animate-float relative z-10 mx-auto -mt-6 w-fit rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 px-5 py-3 text-white shadow-2xl shadow-brand-500/40 sm:absolute sm:-bottom-6 sm:right-6 sm:mx-0 sm:mt-0 sm:px-6 sm:py-4">
            <div className="text-[10px] uppercase tracking-widest text-white/70 sm:text-xs">Founded by</div>
            <div className="font-display text-base font-bold sm:text-lg">Dileep Kaushika</div>
          </div>
        </div>

        <div>
          <p className="reveal mb-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">— The Studio</p>
          <h2 className="reveal font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            A lab for <span className="text-gradient">sound</span> &amp; <span className="text-gradient">visuals.</span>
          </h2>
          <p className="reveal mt-5 text-base leading-relaxed text-zinc-600 sm:mt-6 sm:text-lg dark:text-zinc-400">
            YOYO Visual &amp; Sound Lab is a creative production studio built for artists, creators and brands. Whether you're
            dropping your first single, covering a classic, recording a voiceover for an ad, or cutting a music video — we turn
            ideas into polished, release-ready work.
          </p>
          <ul className="reveal mt-8 grid gap-3 sm:grid-cols-2">
            {["Acoustically treated room", "Pro mics & monitoring", "Fast turnaround", "Friendly, creative vibe", "Audio + Video in one place", "Affordable packages"].map(
              (t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-300">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium">{t}</span>
                </li>
              )
            )}
          </ul>
          <div ref={ref} className="reveal mt-8 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-4">
            <Stat n={6} suffix="" label="Core services" start={start} />
            <Stat n={100} suffix="%" label="Passion in every mix" start={start} />
            <Stat n={24} suffix="h" label="WhatsApp response" start={start} />
          </div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { t: "Book", d: "Pick a service, date & time — your request lands straight in our WhatsApp." },
  { t: "Plan", d: "We chat about your idea, references, style and the vibe you're going for." },
  { t: "Create", d: "Record, produce, edit — we craft every detail in the studio with you." },
  { t: "Release", d: "Get your mastered track or final video, ready for every platform." },
];

export function Process() {
  return (
    <section id="process" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 text-center sm:mb-16">
          <p className="reveal mb-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">— How it works</p>
          <h2 className="reveal font-display text-4xl font-bold tracking-tight sm:text-5xl">
            From idea to <span className="text-gradient">release</span>
          </h2>
        </div>
        <div className="relative grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent md:block" />
          {STEPS.map((s, i) => (
            <div key={s.t} className="reveal group relative text-center" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-brand-500/30 bg-white font-display text-xl font-bold text-brand-600 transition-all duration-500 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-brand-400 group-hover:to-brand-800 group-hover:text-white sm:mb-6 sm:h-20 sm:w-20 sm:text-2xl dark:bg-ink dark:text-brand-300">
                0{i + 1}
              </div>
              <h3 className="mb-2 font-display text-lg font-bold sm:text-xl">{s.t}</h3>
              <p className="mx-auto max-w-[16rem] text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
