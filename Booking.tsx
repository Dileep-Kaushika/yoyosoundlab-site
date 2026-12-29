import { useMemo, useState, type FormEvent } from "react";
import { REVIEWS, SERVICES, STUDIO } from "../data";
import { Check, Phone, ServiceIconSvg, Whatsapp } from "./Icons";
import { Stars } from "./Reviews";
import { openExternal } from "../openLink";

type Props = { selected: string[]; setSelected: (s: string[]) => void };

const TIMES = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"];
const BUDGETS = ["Not sure yet", "Under Rs. 5,000", "Rs. 5k – 15k", "Rs. 15k – 30k", "Rs. 30k – 50k", "Rs. 50k+"];
const NOTE_PRESETS = ["Vocals only", "Full song production", "Urgent", "First time"];

export default function Booking({ selected, setSelected }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const toggle = (t: string) => setSelected(selected.includes(t) ? selected.filter((x) => x !== t) : [...selected, t]);

  const addPreset = (p: string) =>
    setNotes((n) => (n.includes(p) ? n : n.trim() ? `${n.trim()}, ${p}` : p));

  const msg = useMemo(() => {
    const prettyDate = date ? new Date(date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "";
    const lines = [
      "🎧 *NEW APPOINTMENT REQUEST*",
      "_YOYO Visual & Sound Lab_",
      "",
      `👤 *Name:* ${name.trim() || "—"}`,
      `📞 *Phone:* ${phone.trim() || "—"}`,
      `🎚 *Service(s):* ${selected.join(", ") || "—"}`,
      `📅 *Date:* ${prettyDate || "—"}`,
      `⏰ *Time:* ${time || "Flexible"}`,
      budget ? `💰 *Budget:* ${budget}` : "",
      notes.trim() ? `📝 *Details:* ${notes.trim()}` : "",
      "",
      "Sent from the YOYO website ✨",
    ];
    return lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
  }, [name, phone, selected, date, time, budget, notes]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return setError("Please enter your name and phone number.");
    if (selected.length === 0) return setError("Please select at least one service.");
    if (!date) return setError("Please pick a preferred date.");
    setError("");

    openExternal(`https://wa.me/${STUDIO.bookingWhatsApp}?text=${encodeURIComponent(msg)}`, msg);
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  const input =
    "w-full rounded-2xl border border-zinc-200 bg-zinc-50/60 px-5 py-4 text-base outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/15 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/20 dark:focus:bg-white/[0.06] dark:[color-scheme:dark]";

  return (
    <section id="booking" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-brand-500/[0.06] to-transparent" />
      <div className="animate-blob pointer-events-none absolute left-1/4 top-20 h-96 w-96 rounded-full bg-brand-500/20 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* ------- Left rail ------- */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="reveal mb-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">— Book a session</p>
          <h2 className="reveal font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Let's make
            <br />
            something <span className="text-gradient">loud.</span>
          </h2>
          <p className="reveal mt-5 max-w-md text-base leading-relaxed text-zinc-600 sm:mt-6 sm:text-lg dark:text-zinc-400">
            Fill in the form and your request goes <strong className="text-zinc-900 dark:text-white">straight to our WhatsApp</strong>. We confirm your slot within the day.
          </p>

          {/* Google reviews trust pill */}
          <a href="#reviews" className="reveal mt-6 inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white/70 px-4 py-3 backdrop-blur transition hover:border-brand-500/50 dark:border-white/10 dark:bg-white/[0.03]">
            <Stars rating={5} size="h-4 w-4" />
            <span className="text-sm font-semibold">{STUDIO.rating.toFixed(1)}</span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">· {STUDIO.reviewCount} Google reviews</span>
          </a>

          {/* Bookings CTA card */}
          <div className="reveal mt-6 overflow-hidden rounded-3xl border border-green-500/30 bg-gradient-to-br from-green-500/15 via-green-500/5 to-transparent p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg shadow-green-500/40">
                <span className="animate-ring absolute inset-0 rounded-2xl bg-[#25D366]/60" />
                <Whatsapp className="relative h-7 w-7" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-green-700 dark:text-green-300">Bookings go to</div>
                <a href={`tel:+${STUDIO.bookingWhatsApp}`} className="block font-display text-xl font-bold tracking-tight sm:text-2xl">
                  072 466 9806
                </a>
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {["Free consultation on your project", "Flexible timing — morning to evening", "Audio + video under one roof"].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* What happens next */}
          <ol className="reveal mt-6 space-y-3 text-sm">
            {["You send the form — it lands on our WhatsApp.", "We confirm the slot & a few details with you.", "You walk in, we make the magic happen."].map((t, i) => (
              <li key={i} className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand-500/40 font-display text-[10px] font-bold text-brand-600 dark:text-brand-300">
                  {i + 1}
                </span>
                {t}
              </li>
            ))}
          </ol>
        </div>

        {/* ------- Form card ------- */}
        <form
          onSubmit={submit}
          className="reveal relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-white/80 p-6 shadow-2xl shadow-brand-500/5 backdrop-blur-xl sm:p-8 lg:p-10 dark:border-white/10 dark:bg-white/[0.03]"
        >
          {/* decorative top bar */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-400 via-brand-600 to-brand-900" />

          {/* 1. Services */}
          <fieldset className="mb-7">
            <legend className="mb-3 flex w-full items-center gap-3 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/15 font-display text-[10px] font-bold text-brand-600 dark:text-brand-300">01</span>
              Choose services
              {selected.length > 0 && <span className="ml-auto rounded-full bg-brand-500 px-2.5 py-0.5 text-[10px] font-bold text-white">{selected.length} selected</span>}
            </legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SERVICES.map((s) => {
                const on = selected.includes(s.title);
                return (
                  <button
                    type="button"
                    key={s.id}
                    aria-pressed={on}
                    onClick={() => toggle(s.title)}
                    className={`relative flex h-full min-h-[7rem] flex-col items-start justify-start gap-2.5 overflow-hidden rounded-2xl border p-4 text-left text-sm font-semibold leading-snug transition-all duration-300 ${
                      on
                        ? "border-transparent bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 text-white shadow-lg shadow-brand-600/40 ring-2 ring-brand-400/70"
                        : "border-zinc-200 text-zinc-700 hover:border-brand-500/60 hover:bg-brand-500/5 dark:border-white/10 dark:text-zinc-300"
                    }`}
                  >
                    <ServiceIconSvg name={s.icon} className="h-6 w-6 shrink-0" />
                    <span>{s.title}</span>
                    {on && (
                      <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-white text-brand-700">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Your details */}
          <fieldset className="mb-7">
            <legend className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/15 font-display text-[10px] font-bold text-brand-600 dark:text-brand-300">02</span>
              Your details
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={input} placeholder="Your name *" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              <input className={input} placeholder="Phone / WhatsApp *" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </fieldset>

          {/* 3. Date & time */}
          <fieldset className="mb-7">
            <legend className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/15 font-display text-[10px] font-bold text-brand-600 dark:text-brand-300">03</span>
              Preferred date &amp; time
            </legend>
            <input aria-label="Preferred date" className={`${input} mb-3`} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
            <div className="flex flex-wrap gap-2">
              {TIMES.map((t) => (
                <button
                  type="button"
                  key={t}
                  aria-pressed={time === t}
                  onClick={() => setTime(time === t ? "" : t)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    time === t
                      ? "border-brand-500 bg-brand-500 text-white shadow-lg shadow-brand-500/30"
                      : "border-zinc-200 hover:border-brand-500/60 dark:border-white/10"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          {/* 4. About your project */}
          <fieldset className="mb-6">
            <legend className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/15 font-display text-[10px] font-bold text-brand-600 dark:text-brand-300">04</span>
              About your project
            </legend>

            <label htmlFor="budget" className="mb-1.5 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Budget (optional)
            </label>
            <select id="budget" className={`${input} mb-3 appearance-none`} value={budget} onChange={(e) => setBudget(e.target.value)}>
              <option value="">Select a budget range</option>
              {BUDGETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <textarea
              className={`${input} min-h-[120px] resize-y`}
              placeholder="Song name, style, references, number of tracks, video length..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <div className="mt-2.5 flex flex-wrap gap-2">
              {NOTE_PRESETS.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => addPreset(p)}
                  className="rounded-full border border-dashed border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-500 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/15 dark:text-zinc-400 dark:hover:text-brand-300"
                >
                  + {p}
                </button>
              ))}
            </div>
          </fieldset>

          {error && <p className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400">{error}</p>}
          {sent && (
            <p className="mb-4 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm font-medium text-green-700 dark:text-green-400">
              ✅ WhatsApp opened! Just hit <strong>Send</strong> to confirm your request.
            </p>
          )}

          {/* CTA */}
          <button
            type="submit"
            className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-[#25D366] px-6 py-5 text-base font-bold text-[#0b3d20] shadow-xl shadow-green-500/40 ring-1 ring-inset ring-white/30 transition hover:translate-y-[-1px] hover:shadow-2xl hover:shadow-green-500/50 focus:outline-none focus:ring-4 focus:ring-green-500/40 sm:text-lg"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Whatsapp className="relative h-6 w-6" />
            <span className="relative">Send Booking via WhatsApp</span>
          </button>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-zinc-500 dark:text-zinc-400">
            <Check className="h-3.5 w-3.5 text-green-600 dark:text-green-400" /> Free consultation — no commitment required
          </p>
          <p className="mt-2 flex items-center justify-center gap-2 text-center text-[11px] text-zinc-400 dark:text-zinc-500">
            <Phone className="h-3 w-3" /> Prefer to talk? Call <a href={`tel:+${STUDIO.bookingWhatsApp}`} className="font-semibold hover:underline">072 466 9806</a> · {REVIEWS.length}+ happy clients
          </p>
        </form>
      </div>
    </section>
  );
}
