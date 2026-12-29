/**
 * External link opener.
 * - Tries to open in a new tab.
 * - On a normal published site, falls back to normal navigation.
 * - Inside a preview iframe, never navigates the frame to outside sites
 *   (they show "blocked"); shows a fallback dialog with open/copy instead.
 */
export type BlockedDetail = { url: string; text?: string };

export const BLOCKED_EVENT = "yoyo-link-blocked";

export function inIframe() {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function openExternal(url: string, text?: string) {
  const isProtocol = /^(mailto:|tel:)/i.test(url);

  // 1) Try opening in a new tab
  if (!isProtocol) {
    try {
      const w = window.open(url, "_blank");
      if (w) {
        try {
          w.opener = null;
        } catch {
          /* ignore */
        }
        return;
      }
    } catch {
      /* blocked */
    }
  }

  // 2) Not in a frame – navigate normally
  if (!inIframe()) {
    window.location.href = url;
    return;
  }

  // 3) In a frame: try top-level navigation for mail/phone only
  if (isProtocol) {
    try {
      window.top!.location.href = url;
      return;
    } catch {
      /* ignore */
    }
  }

  // 4) Fallback dialog
  window.dispatchEvent(new CustomEvent<BlockedDetail>(BLOCKED_EVENT, { detail: { url, text } }));
}

/** Intercept clicks on external links so the preview doesn't load them in-frame */
export function installLinkInterceptor() {
  const handler = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0) return;
    const a = (e.target as HTMLElement)?.closest?.("a") as HTMLAnchorElement | null;
    if (!a || a.dataset.native === "true") return;
    const href = a.getAttribute("href") || "";
    if (!/^(https?:|mailto:|tel:)/i.test(href)) return;
    // Only intercept inside iframe or when we want to be safe; intercept always for consistency
    e.preventDefault();
    openExternal(href);
  };
  document.addEventListener("click", handler);
  return () => document.removeEventListener("click", handler);
}
