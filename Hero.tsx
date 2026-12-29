import { useRef, useState, type MouseEvent } from "react";
import { LogoMark } from "./Logo";
import { Arrow, Play, Whatsapp } from "./Icons";
import { STUDIO } from "../data";
import { useMediaQuery } from "../hooks";
import { Stars } from "./Reviews";

export default function Hero({ scrollY }: { scrollY: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const onMove = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setTilt({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    });
  };

  const knob = -135 + Math.min(270, scrollY * 0.35) + tilt.x * 25;
  // Parallax only on desktop — on phones the columns stack, so shifting the text would push it over the logo
  const parallax = isDesktop ? scrollY * 0.15 : 0;

  return (
    <section
      id="top"
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="noise relative flex min-h-screen items-center overflow-hidden pb-12 pt-24 sm:pb-20 sm:pt-28"
    >
      {/* Background */}
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="animate-blob pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-brand-500/30 blur-[120px] dark:bg-brand-500/25" />
      <div
        className="animate-blob pointer-events-none absolute -right-20 bottom-0 h-[32rem] w-[32rem] rounded-full bg-fuchsia-400/20 blur-[130px] dark:bg-brand-700/30"
        style={{ animationDelay: "-6s" }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Copy */}
        <div style={parallax ? { transform: `translateY(${parallax}px)` } : undefined}>
          <div className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ring absolute inline-flex h-full w-full rounded-full bg-red-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
            Now Recording · Gonawala
          </div>

          <h1 className="reveal font-display text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            Where your
            <br />
            <span className="text-gradient">sound</span> meets
            <br />
            <span className="relative inline-block">
              <span className="text-gradient">vision.</span>
              <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 300 20" preserveAspectRatio="none">
                <path d="M2 14 Q 40 2, 75 12 T 150 10 T 225 12 T 298 6" fill="none" stroke="#b92cd6" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              </svg>
            </span>
          </h1>

          <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:mt-8 sm:text-lg dark:text-zinc-400" style={{ transitionDelay: "0.1s" }}>
            <strong className="text-zinc-900 dark:text-white">{STUDIO.name}</strong> — a creative studio for mixing &amp; mastering,
            recording, original songs, cover songs, voiceovers and video editing. Bring the idea, leave with a hit.
          </p>

          <div className="reveal mt-8 flex flex-wrap items-center gap-4 sm:mt-10" style={{ transitionDelay: "0.2s" }}>
            <a
              href="#booking"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-6 py-3.5 font-semibold text-white shadow-xl shadow-brand-500/30 transition hover:shadow-brand-500/60 sm:px-7 sm:py-4"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Whatsapp className="h-5 w-5" />
              Book an Appointment
              <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={STUDIO.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full px-3 py-2 font-semibold"
            >
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-zinc-300 transition group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white dark:border-white/20">
                <span className="animate-ring absolute inset-0 rounded-full border border-brand-500" />
                <Play className="ml-0.5 h-4 w-4" />
              </span>
              Watch our work
            </a>
          </div>

          <a href="#reviews" className="reveal mt-8 inline-flex items-center gap-3 rounded-full border border-zinc-200/80 px-4 py-2 transition hover:border-brand-500/60 dark:border-white/10" style={{ transitionDelay: "0.3s" }}>
            <Stars rating={5} size="h-4 w-4" />
            <span className="text-sm font-semibold">{STUDIO.rating.toFixed(1)}</span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{STUDIO.reviewCount} Google reviews</span>
          </a>
        </div>

        {/* Logo visual */}
        <div ref={ref} className="relative mx-auto mt-4 w-full max-w-[20rem] sm:max-w-md lg:mt-0 lg:max-w-lg" style={{ perspective: "1200px" }}>
          <div className="animate-spin-slow absolute inset-[-8%] rounded-full border border-dashed border-brand-500/30" />
          <div className="absolute inset-[4%] rounded-full border border-brand-500/10" />
          <div className="absolute inset-[15%] rounded-full bg-brand-500/20 blur-3xl" />
          <div className="animate-float relative">
            <div
              style={{
                transform: `rotateY(${tilt.x * 12}deg) rotateX(${-tilt.y * 12}deg)`,
                transition: "transform 0.3s ease-out",
                transformStyle: "preserve-3d",
              }}
            >
              <LogoMark animated knobRotation={knob} className="w-full drop-shadow-[0_30px_60px_rgba(185,44,214,0.35)]" />
            </div>
          </div>

          {/* Floating chips */}
          {[
            { t: "Mix & Master", c: "left-[-6%] top-[12%]", d: "0s" },
            { t: "🎙 Recording", c: "right-[-4%] top-[2%]", d: "-2s" },
            { t: "🎬 Video Edit", c: "left-[2%] bottom-[8%]", d: "-4s" },
          ].map((c) => (
            <div
              key={c.t}
              className={`animate-float absolute ${c.c} hidden rounded-2xl border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-semibold shadow-xl backdrop-blur-md sm:block dark:border-white/10 dark:bg-white/5`}
              style={{ animationDelay: c.d }}
            >
              {c.t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
