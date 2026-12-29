import { useState } from "react";
import { REVIEWS, STUDIO, type Review } from "../data";
import { Arrow } from "./Icons";

export function Stars({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`${size} ${i < rating ? "text-amber-400" : "text-zinc-300 dark:text-white/15"}`} fill="currentColor">
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6z" />
        </svg>
      ))}
    </span>
  );
}

function GoogleG({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z" />
      <path fill="#FBBC05" d="M5.2 14.2c-.2-.7-.4-1.4-.4-2.2s.2-1.5.4-2.2V6.7H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l4 3.1c.9-2.9 3.6-5 6.8-5z" />
    </svg>
  );
}

function Avatar({ r }: { r: Review }) {
  const [failed, setFailed] = useState(false);
  const initials = r.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  if (failed || !r.photo) {
    return (
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-800 text-sm font-bold text-white">
        {initials}
      </span>
    );
  }
  return (
    <img
      src={r.photo}
      alt={r.name}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-11 w-11 shrink-0 rounded-full object-cover"
    />
  );
}

function ReviewCard({ r, delay }: { r: Review; delay: number }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 260;
  return (
    <article
      className="reveal flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-500/10 dark:border-white/10 dark:bg-white/[0.03]"
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="mb-4 flex items-center gap-3">
        <Avatar r={r} />
        <div className="min-w-0 flex-1">
          <a href={r.profile} target="_blank" rel="noreferrer" className="block truncate font-semibold hover:text-brand-500">
            {r.name}
          </a>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">{r.time}</div>
        </div>
        <GoogleG className="h-5 w-5 shrink-0" />
      </div>
      <Stars rating={r.rating} />
      <div className={`mt-3 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 ${!open && long ? "line-clamp-5" : ""}`}>
        {r.text.split("\n\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {long && (
        <button onClick={() => setOpen((o) => !o)} className="mt-2 self-start text-sm font-semibold text-brand-600 dark:text-brand-300">
          {open ? "Show less" : "Read more"}
        </button>
      )}
      {r.reply && (
        <div className="mt-auto pt-4">
          <div className="rounded-2xl border-l-4 border-brand-500 bg-brand-500/5 p-3 text-sm">
            <div className="mb-1 text-xs font-semibold text-brand-600 dark:text-brand-300">Reply from YOYO Visual &amp; Sound Lab</div>
            <p className="text-zinc-600 dark:text-zinc-400">{r.reply}</p>
          </div>
        </div>
      )}
    </article>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute left-0 top-1/4 h-80 w-80 rounded-full bg-brand-500/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end">
          <div>
            <p className="reveal mb-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">— Client reviews</p>
            <h2 className="reveal font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              What people <span className="text-gradient">say.</span>
            </h2>
          </div>

          <div className="reveal flex flex-wrap items-center gap-4 rounded-3xl border border-zinc-200 bg-white/70 px-5 py-4 backdrop-blur sm:gap-6 sm:px-6 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-display text-5xl font-bold leading-none sm:text-6xl">
              {STUDIO.rating.toFixed(1)}
            </div>
            <div>
              <Stars rating={Math.round(STUDIO.rating)} size="h-5 w-5" />
              <div className="mt-1.5 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <GoogleG className="h-4 w-4" />
                Based on {STUDIO.reviewCount} Google reviews
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <ReviewCard key={r.name} r={r} delay={(i % 3) * 0.08} />
          ))}

          {/* CTA card */}
          <div className="reveal flex h-full flex-col justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-brand-800 p-7 text-white shadow-xl shadow-brand-500/20">
            <GoogleG className="mb-4 h-7 w-7 rounded-full bg-white p-1" />
            <h3 className="font-display text-2xl font-bold leading-snug">Worked with us?</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Your feedback means a lot. Leave us a review on Google — it takes less than a minute.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={STUDIO.writeReviewLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-brand-700 shadow-lg transition hover:scale-105"
              >
                Leave a review <Arrow className="h-4 w-4" />
              </a>
              <a
                href={STUDIO.reviewsLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Read all {STUDIO.reviewCount}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
