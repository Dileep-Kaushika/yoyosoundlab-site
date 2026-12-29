import { useState } from "react";
import { LogoMark } from "./Logo";
import { Close, Menu, Moon, Sun } from "./Icons";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "Studio" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Reviews" },
  { href: "#booking", label: "Book Now" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ dark, toggle, scrolled }: { dark: boolean; toggle: () => void; scrolled: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 pb-3 pt-3 transition-colors duration-500 sm:px-6 ${
        scrolled ? "bg-gradient-to-b from-white/95 via-white/70 to-transparent dark:from-ink/95 dark:via-ink/70" : ""
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-3 py-2 transition-all duration-500 sm:px-6 sm:py-2.5 ${
          scrolled
            ? "border border-zinc-200/70 bg-white/80 shadow-lg shadow-brand-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-ink/75"
            : "border border-transparent"
        }`}
      >
        <a href="#top" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <LogoMark className="h-8 w-auto shrink-0 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 sm:h-9" />
          <div className="min-w-0 leading-none">
            <div className="font-display text-base font-bold tracking-wider sm:text-lg">YOYO</div>
            <div className="hidden text-[0.5rem] tracking-[0.25em] text-zinc-500 min-[360px]:block sm:text-[0.55rem] sm:tracking-[0.3em] dark:text-zinc-400">
              VISUAL &amp; SOUND LAB
            </div>
          </div>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition hover:text-brand-600 dark:text-zinc-300 dark:hover:text-brand-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle dark / light mode"
            className="relative flex h-9 w-16 items-center rounded-full border border-zinc-200 bg-zinc-100 p-1 transition-colors sm:h-10 sm:w-[4.5rem] dark:border-white/10 dark:bg-white/5"
          >
            <span
              className={`absolute flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-500/40 transition-transform duration-500 sm:h-8 sm:w-8 ${
                dark ? "translate-x-7 sm:translate-x-8" : "translate-x-0"
              }`}
            >
              {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </span>
            <Sun className="ml-1.5 h-4 w-4 text-zinc-400" />
            <Moon className="ml-auto mr-1.5 h-4 w-4 text-zinc-400" />
          </button>
          <a
            href="#booking"
            className="hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:scale-105 hover:shadow-brand-500/50 lg:inline-block"
          >
            Book a Session
          </a>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 sm:h-10 sm:w-10 md:hidden dark:border-white/10"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 backdrop-blur-xl transition-all duration-500 md:hidden dark:border-white/10 dark:bg-ink/95 ${
          open ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <ul className="p-3">
          {LINKS.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 font-medium hover:bg-brand-500/10"
              >
                <span>{l.label}</span>
                <span className="font-display text-xs text-brand-500">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
