/**
 * Canonical public origin. Every SEO signal (canonical links, hreflang,
 * Open Graph URLs, sitemap) is built from this one constant so a domain move
 * only has to happen here.
 */
export const SITE_ORIGIN = "https://calistify.freebuff.page";

export const SITE_NAME = "Calistify";

/** Absolute URL for a site-relative path. */
export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}${clean}`;
}
