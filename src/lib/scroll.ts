/**
 * Language switching re-renders the current page in place. Translated copy has
 * different lengths, so the browser reflows and the reader loses their place —
 * the viewport lands somewhere else, and on a long page that reads as the page
 * "moving".
 *
 * These helpers remember which section sits in the middle of the viewport
 * before the switch and put that same section back at the same offset
 * afterwards, so the switch feels like a text change rather than a scroll.
 */

export interface ScrollAnchor {
  /** Id of the section being read, if the page has sections. */
  id: string | null;
  /** That section's distance from the top of the viewport (may be negative). */
  offset: number;
  /** Fallback: the raw scroll offset, for pages without sections. */
  y: number;
}

export function captureScrollAnchor(): ScrollAnchor {
  if (typeof window === "undefined") return { id: null, offset: 0, y: 0 };

  const y = window.scrollY;
  // At the top of the page, staying at the top is what the reader expects — do
  // not compensate for a hero that got taller in the new language.
  if (y < 8) return { id: null, offset: 0, y: 0 };

  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("section[id]"),
  );
  const center = window.innerHeight / 2;
  // Pin the section being read (the one under the middle of the viewport), not
  // merely the first sliver still visible at the top edge — otherwise content
  // below it slides while the section the reader is looking at drifts.
  const focused =
    sections.find((element) => {
      const rect = element.getBoundingClientRect();
      return rect.top <= center && rect.bottom >= center;
    }) ??
    sections.find((element) => element.getBoundingClientRect().top > 0);

  return {
    id: focused?.id ?? null,
    offset: focused ? focused.getBoundingClientRect().top : 0,
    y,
  };
}

/** Put the anchor back immediately. */
export function applyScrollAnchor(anchor: ScrollAnchor) {
  if (typeof window === "undefined") return;

  const element = anchor.id ? document.getElementById(anchor.id) : null;
  const top = element
    ? element.getBoundingClientRect().top + window.scrollY - anchor.offset
    : anchor.y;
  const target = Math.max(0, Math.round(top));

  if (Math.abs(target - Math.round(window.scrollY)) < 1) return;

  // index.css sets `scroll-behavior: smooth` on <html>; the correction has to
  // land instantly instead of animating into view, so ask for it explicitly
  // rather than flipping the stylesheet rule around the call.
  window.scrollTo({ top: target, left: 0, behavior: "instant" });
}

