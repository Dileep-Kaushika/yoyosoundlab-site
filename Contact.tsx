import { STUDIO } from "../data";
import { LogoMark } from "./Logo";
import { Arrow, Facebook, Instagram, Mail, Phone, Pin, Tiktok, Whatsapp, Youtube } from "./Icons";

export const SOCIALS = [
  { name: "Facebook", href: STUDIO.socials.facebook, Icon: Facebook, handle: "YOYO Visual & Sound Lab", color: "from-[#1877F2] to-[#0b4fb3]" },
  { name: "Instagram", href: STUDIO.socials.instagram, Icon: Instagram, handle: "@dileep_dilhara", color: "from-[#f58529] via-[#dd2a7b] to-[#8134af]" },
  { name: "YouTube", href: STUDIO.socials.youtube, Icon: Youtube, handle: "@yoyo-creations", color: "from-[#FF0000] to-[#b30000]" },
  { name: "TikTok", href: STUDIO.socials.tiktok, Icon: Tiktok, handle: "@yoyo...creations", color: "from-[#111] to-[#333]" },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 text-center sm:mb-16">
          <p className="reveal mb-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">— Get in touch</p>
          <h2 className="reveal font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Come <span className="text-gradient">visit</span> the lab.
          </h2>
        </div>

        {/* Socials */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {SOCIALS.map(({ name, href, Icon, handle, color }, i) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="reveal group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-2xl dark:border-white/10 dark:bg-white/[0.03]"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="relative flex h-full flex-col">
                <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white transition group-hover:bg-none group-hover:bg-white/20`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="font-display text-xl font-bold transition-colors group-hover:text-white">{name}</div>
                <div className="mt-1 truncate text-sm text-zinc-500 transition-colors group-hover:text-white/80 dark:text-zinc-400">{handle}</div>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors group-hover:text-white dark:text-brand-300">
                  Follow <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          {/* Contact cards */}
          <div className="flex flex-col gap-4">
            {STUDIO.phones.map((p) => (
              <div
                key={p.label}
                className="reveal flex items-center gap-3 rounded-3xl border border-zinc-200 bg-white p-4 sm:gap-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#25D366] sm:h-14 sm:w-14">
                  <Whatsapp className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] uppercase tracking-widest text-zinc-500 sm:text-xs">WhatsApp / Call</div>
                  <div className="whitespace-nowrap font-display text-base font-bold sm:text-xl">{p.label}</div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <a href={`tel:${p.tel}`} aria-label={`Call ${p.label}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white sm:h-11 sm:w-11 dark:border-white/10">
                    <Phone className="h-4 w-4" />
                  </a>
                  <a href={`https://wa.me/${p.wa}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${p.label}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-110 sm:h-11 sm:w-11">
                    <Whatsapp className="h-5 w-5" />
                  </a>
                </div>
              </div>
            ))}
            <a
              href={`mailto:${STUDIO.email}`}
              className="reveal group flex items-center gap-3 rounded-3xl border border-zinc-200 bg-white p-4 transition hover:border-brand-500/60 sm:gap-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-600 sm:h-14 sm:w-14 dark:text-brand-300">
                <Mail className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 sm:text-xs">Email</div>
                <div className="truncate font-display text-base font-bold group-hover:text-brand-600 sm:text-lg dark:group-hover:text-brand-300">{STUDIO.email}</div>
              </div>
            </a>
            <a
              href={STUDIO.mapLink}
              target="_blank"
              rel="noreferrer"
              className="reveal group flex flex-1 items-center gap-3 rounded-3xl bg-gradient-to-br from-brand-500 to-brand-800 p-4 text-white shadow-xl shadow-brand-500/20 sm:gap-4 sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 sm:h-14 sm:w-14">
                <Pin className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] uppercase tracking-widest text-white/70 sm:text-xs">Studio location</div>
                <div className="font-display text-base font-bold leading-snug sm:text-lg">{STUDIO.address}</div>
                <div className="mt-2 inline-flex items-center gap-2 text-sm font-semibold">
                  Get directions <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </a>
          </div>

          {/* Map */}
          <div className="reveal relative min-h-[340px] overflow-hidden rounded-3xl border border-zinc-200 sm:min-h-[420px] dark:border-white/10">
            <iframe
              title="YOYO Visual & Sound Lab location"
              src={STUDIO.mapEmbed}
              className="absolute inset-0 h-full w-full dark:[filter:invert(0.9)_hue-rotate(180deg)_saturate(0.8)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={STUDIO.mapLink}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-zinc-900 shadow-xl backdrop-blur transition hover:scale-105"
            >
              <LogoMark className="h-8 w-auto" />
              <div className="leading-tight">
                <div className="text-sm font-bold">YOYO Visual &amp; Sound Lab</div>
                <div className="text-xs text-zinc-500">Open in Google Maps ↗</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-200 pt-14 sm:pt-20 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 pb-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-12 w-auto" />
              <div className="leading-none">
                <div className="font-display text-2xl font-bold tracking-wider">YOYO</div>
                <div className="text-[0.6rem] tracking-[0.3em] text-zinc-500">VISUAL &amp; SOUND LAB</div>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-zinc-600 dark:text-zinc-400">
              Mixing &amp; Mastering · Recording · Original Songs · Cover Songs · Voiceover · Video Editing.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 transition hover:-translate-y-1 hover:border-brand-500 hover:bg-brand-500 hover:text-white dark:border-white/10"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-5 font-display font-bold">Explore</h4>
            <ul className="space-y-3 text-zinc-600 dark:text-zinc-400">
              {[
                ["#services", "Services"],
                ["#about", "The Studio"],
                ["#process", "Process"],
                ["#booking", "Book a Session"],
                ["#contact", "Contact"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="transition hover:text-brand-500">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-5 font-display font-bold">Contact</h4>
            <ul className="space-y-3 text-zinc-600 dark:text-zinc-400">
              {STUDIO.phones.map((p) => (
                <li key={p.label}>
                  <a href={`https://wa.me/${p.wa}`} target="_blank" rel="noreferrer" className="transition hover:text-brand-500">
                    {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${STUDIO.email}`} className="break-all transition hover:text-brand-500">
                  {STUDIO.email}
                </a>
              </li>
              <li>
                <a href={STUDIO.mapLink} target="_blank" rel="noreferrer" className="transition hover:text-brand-500">
                  {STUDIO.address}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[19vw] font-bold leading-[0.8] tracking-tighter text-zinc-100 dark:text-white/[0.03]">
        YOYO LAB
      </div>

      <div className="border-t border-zinc-200 py-6 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 text-sm text-zinc-500 sm:flex-row sm:px-8">
          <span>© {new Date().getFullYear()} YOYO Visual &amp; Sound Lab. All rights reserved.</span>
          
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${STUDIO.bookingWhatsApp}?text=${encodeURIComponent("Hi YOYO Visual & Sound Lab! 👋 I'd like to know more about your services.")}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-24 right-4 z-50 flex items-center gap-3 sm:bottom-6 sm:right-6"
    >
      <span className="hidden translate-x-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-900 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-green-500/40 transition group-hover:scale-110">
        <span className="animate-ring absolute inset-0 rounded-full bg-[#25D366]" />
        <Whatsapp className="relative h-7 w-7" />
      </span>
    </a>
  );
}
