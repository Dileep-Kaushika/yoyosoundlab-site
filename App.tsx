import { memo, useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services, { Marquee } from "./components/Services";
import { About, Process } from "./components/About";
import Booking from "./components/Booking";
import Reviews from "./components/Reviews";
import { Contact, FloatingWhatsApp, Footer } from "./components/Contact";
import { LogoMark } from "./components/Logo";
import LinkFallback from "./components/LinkFallback";
import { useRevealAll, useScrollY, useTheme } from "./hooks";

// Memoised sections: only Hero / Navbar / progress bar need to update while scrolling
const NavbarM = memo(Navbar);
const MarqueeM = memo(Marquee);
const ServicesM = memo(Services);
const AboutM = memo(About);
const ProcessM = memo(Process);
const BookingM = memo(Booking);
const ReviewsM = memo(Reviews);
const ContactM = memo(Contact);
const FooterM = memo(Footer);
const FloatingWhatsAppM = memo(FloatingWhatsApp);

function Loader({ done }: { done: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-all duration-700 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <LogoMark animated className="w-32 sm:w-40" />
      <div className="mt-8 font-display text-3xl font-bold tracking-[0.15em] text-white">YOYO</div>
      <div className="mt-1 text-[0.6rem] tracking-[0.5em] text-zinc-400">VISUAL &amp; SOUND LAB</div>
      <div className="mt-8 flex h-6 items-end gap-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="eq-bar w-1 rounded-full bg-brand-500" style={{ height: "100%", animationDelay: `${i * 0.08}s`, animationDuration: "0.9s" }} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const { dark, toggle } = useTheme();
  const scrollY = useScrollY();
  const [loaded, setLoaded] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  useRevealAll();

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1600);
    return () => clearTimeout(t);
  }, []);

  const docH = typeof document !== "undefined" ? document.documentElement.scrollHeight - window.innerHeight : 1;
  const progress = docH > 0 ? Math.min(1, scrollY / docH) : 0;

  const pick = useCallback((title: string) => {
    setSelected((s) => (s.includes(title) ? s : [...s, title]));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <Loader done={loaded} />
      <div className="fixed left-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-brand-400 via-brand-500 to-brand-800" style={{ width: `${progress * 100}%` }} />
      <NavbarM dark={dark} toggle={toggle} scrolled={scrollY > 30} />
      <main>
        <Hero scrollY={scrollY} />
        <MarqueeM />
        <ServicesM onPick={pick} />
        <AboutM />
        <ProcessM />
        <ReviewsM />
        <BookingM selected={selected} setSelected={setSelected} />
        <ContactM />
      </main>
      <FooterM />
      <FloatingWhatsAppM />
      <LinkFallback />
    </>
  );
}
