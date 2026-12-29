import { useEffect, useState } from "react";
import { BLOCKED_EVENT, installLinkInterceptor, type BlockedDetail } from "../openLink";
import { Close } from "./Icons";

async function copyText(val: string) {
  try {
    await navigator.clipboard.writeText(val);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export default function LinkFallback() {
  const [info, setInfo] = useState<BlockedDetail | null>(null);
  const [copied, setCopied] = useState("");
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const off = installLinkInterceptor();
    const on = (e: Event) => {
      setBlocked(false);
      setCopied("");
      setInfo((e as CustomEvent<BlockedDetail>).detail);
    };
    window.addEventListener(BLOCKED_EVENT, on);
    return () => {
      off();
      window.removeEventListener(BLOCKED_EVENT, on);
    };
  }, []);

  if (!info) return null;

  const isMail = info.url.startsWith("mailto:");
  const isTel = info.url.startsWith("tel:");
  const display = info.url.replace(/^mailto:|^tel:/, "").split("?")[0];

  const copy = async (val: string, key: string) => {
    if (await copyText(val)) {
      setCopied(key);
      setTimeout(() => setCopied(""), 2000);
    }
  };

  const tryOpen = () => {
    try {
      const w = window.open(info.url, "_blank");
      if (w) {
        try {
          w.opener = null;
        } catch {
          /* ignore */
        }
        setInfo(null);
        return;
      }
    } catch {
      /* ignore */
    }
    setBlocked(true);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setInfo(null)}>
      <div
        className="relative w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-7 text-zinc-900 shadow-2xl dark:border-white/10 dark:bg-zinc-900 dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={() => setInfo(null)} className="absolute right-4 top-4 rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-white/10" aria-label="Close">
          <Close className="h-5 w-5" />
        </button>
        <h3 className="mb-2 pr-8 font-display text-xl font-bold">
          {info.text ? "Send your booking on WhatsApp" : isMail ? "Email us" : isTel ? "Call us" : "Open link"}
        </h3>
        <p className="mb-5 text-sm text-zinc-500 dark:text-zinc-400">
          Click <b>Open</b> below, or copy the {isMail ? "email" : isTel ? "number" : "link"} to use it.
        </p>

        {!isMail && !isTel && (
          <button
            onClick={tryOpen}
            className="mb-3 block w-full rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-4 text-center font-semibold text-white"
          >
            Open in new tab ↗
          </button>
        )}

        {blocked && (
          <p className="mb-3 rounded-xl bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-700 dark:text-amber-400">
            Popup was blocked. Please copy the link below and paste it into a new browser tab.
          </p>
        )}

        <div className="mb-3 flex items-center gap-2 rounded-2xl border border-zinc-200 p-2 dark:border-white/10">
          <span className="min-w-0 flex-1 truncate px-2 text-sm">{display}</span>
          <button onClick={() => copy(isMail || isTel ? display : info.url, "url")} className="shrink-0 rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold dark:bg-white/10">
            {copied === "url" ? "Copied ✓" : "Copy"}
          </button>
        </div>

        {info.text && (
          <>
            <pre className="mb-3 max-h-40 overflow-auto whitespace-pre-wrap rounded-2xl bg-zinc-100 p-4 text-xs dark:bg-white/5">{info.text}</pre>
            <button onClick={() => copy(info.text!, "msg")} className="w-full rounded-2xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white">
              {copied === "msg" ? "Booking message copied ✓" : "Copy booking message"}
            </button>
            <p className="mt-3 text-center text-xs text-zinc-500">Paste it to WhatsApp 072 466 9806</p>
          </>
        )}

        {(isMail || isTel) && (
          <a href={info.url} data-native="true" className="mt-2 block w-full rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-3 text-center font-semibold text-white">
            {isMail ? "Open email app" : "Call now"}
          </a>
        )}
      </div>
    </div>
  );
}
