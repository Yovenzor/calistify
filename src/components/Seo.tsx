import { useEffect } from "react";
import { LANGUAGES, localePath, ogLocale, useLanguage } from "@/i18n";
import { absoluteUrl } from "@/lib/site";

interface SeoOptions {
  title: string;
  description: string;
  /** Locale-independent route, e.g. "/" or "/guide/log-a-session". */
  path: string;
  type?: "website" | "article";
}

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]:not([hreflang])`,
  );
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Writes per-language, per-page head tags: title, description, canonical,
 * `hreflang` alternates for every translation, and matching Open Graph /
 * Twitter fields. Two identical pages in different languages each declare the
 * whole set, which is what lets a crawler pick the right result per language.
 */
export function useSeo({ title, description, path, type = "website" }: SeoOptions) {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", "index,follow");
    setMeta("name", "author", "Calistify");

    const canonical = absoluteUrl(localePath(lang, path));
    setLink("canonical", canonical);

    document.head
      .querySelectorAll('link[data-hreflang="true"]')
      .forEach((node) => node.remove());
    for (const language of LANGUAGES) {
      const el = document.createElement("link");
      el.rel = "alternate";
      el.hreflang = language.code;
      el.href = absoluteUrl(localePath(language.code, path));
      el.dataset.hreflang = "true";
      document.head.appendChild(el);
    }
    const fallback = document.createElement("link");
    fallback.rel = "alternate";
    fallback.hreflang = "x-default";
    fallback.href = absoluteUrl(localePath("en", path));
    fallback.dataset.hreflang = "true";
    document.head.appendChild(fallback);

    setMeta("property", "og:type", type);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:locale", ogLocale(lang));

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:url", canonical);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
  }, [title, description, path, type, lang]);
}
