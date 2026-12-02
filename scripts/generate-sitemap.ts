/**
 * Builds public/sitemap.xml from the real route + content data, so every
 * translated URL is discoverable and each entry declares its siblings through
 * xhtml:link alternates.
 *
 * Run: node scripts/generate-sitemap.ts
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { getHelpIndex } from "../src/content/help.ts";
import { LANGUAGES, localePath } from "../src/i18n/config.ts";
import { absoluteUrl } from "../src/lib/site.ts";

interface SitemapPage {
  path: string;
  priority: string;
  changefreq: "weekly" | "monthly" | "yearly";
}

const pages: SitemapPage[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/guide", priority: "0.8", changefreq: "weekly" },
  ...getHelpIndex("en").map((entry) => ({
    path: `/guide/${entry.article.slug}`,
    priority: "0.6",
    changefreq: "monthly" as const,
  })),
  { path: "/terms", priority: "0.3", changefreq: "yearly" },
  { path: "/privacy", priority: "0.3", changefreq: "yearly" },
];

const alternates = (path: string) =>
  [
    ...LANGUAGES.map(
      (language) =>
        `    <xhtml:link rel="alternate" hreflang="${language.code}" href="${absoluteUrl(localePath(language.code, path))}"/>`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(localePath("en", path))}"/>`,
  ].join("\n");

const urls = pages
  .flatMap((page) =>
    LANGUAGES.map(
      (language) => `  <url>
    <loc>${absoluteUrl(localePath(language.code, page.path))}</loc>
${alternates(page.path)}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
    ),
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

const here = dirname(fileURLToPath(import.meta.url));
const target = resolve(here, "../public/sitemap.xml");
writeFileSync(target, sitemap, "utf8");
console.log(`Wrote ${pages.length * LANGUAGES.length} URLs to ${target}`);
