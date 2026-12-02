import { Link } from "react-router";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { localePath, useLanguage } from "@/i18n";
import { useSeo } from "@/components/Seo";
import {
  articleNeighbours,
  readingMinutes,
  relatedArticles,
  sectionIds,
  type HelpBlock,
  type HelpEntry,
} from "@/content/help";
import { Feedback } from "./Feedback";

function Block({ block }: { block: HelpBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-muted-foreground text-[15px] leading-7">{block.text}</p>
      );
    case "heading":
      return (
        <h3 className="text-foreground border-border/70 inline-block border-b pb-1 text-base font-semibold tracking-tight">
          {block.text}
        </h3>
      );
    case "list":
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="bg-primary/70 mt-2.5 size-1.5 shrink-0 rounded-full" />
              <span className="text-muted-foreground text-[15px] leading-7">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="space-y-4">
          {block.items.map((item, index) => (
            <li key={item.title} className="flex gap-3.5">
              <span className="border-border/70 bg-card text-foreground mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold">
                {index + 1}
              </span>
              <span>
                <span className="text-foreground block text-sm font-semibold">
                  {item.title}
                </span>
                <span className="text-muted-foreground mt-1 block text-[15px] leading-7">
                  {item.body}
                </span>
              </span>
            </li>
          ))}
        </ol>
      );
    case "note": {
      const warn = block.tone === "warn";
      return (
        <aside
          className={`rounded-e-xl border-s-2 px-4 py-3.5 ${
            warn
              ? "border-amber-500/60 bg-amber-500/[0.07]"
              : "border-primary/40 bg-primary/[0.06]"
          }`}
        >
          {block.title ? (
            <p className="text-foreground text-xs font-semibold uppercase tracking-[0.12em]">
              {block.title}
            </p>
          ) : null}
          <p className="text-muted-foreground mt-1.5 text-sm leading-6">{block.text}</p>
        </aside>
      );
    }
    case "table":
      return (
        <div className="border-border/70 overflow-x-auto rounded-xl border">
          <table className="w-full border-collapse">
            <thead className="bg-muted/50">
              <tr>
                {block.head.map((cell) => (
                  <th
                    key={cell}
                    scope="col"
                    className="text-foreground px-3 py-2.5 text-start text-[11px] font-semibold uppercase tracking-[0.08em]"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-border/60 border-t">
                  {row.map((cell, index) => (
                    <td
                      key={`${index}-${cell}`}
                      className={
                        index === 0
                          ? "text-foreground px-3 py-2.5 text-sm font-medium"
                          : "text-muted-foreground px-3 py-2.5 text-sm"
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function RelatedCard({ entry }: { entry: HelpEntry }) {
  const { lang } = useLanguage();
  return (
    <Link
      to={localePath(lang, `/guide/${entry.article.slug}`)}
      className="border-border/70 bg-card hover:border-primary/50 group flex flex-col rounded-xl border p-4 transition-colors"
    >
      <span className="text-muted-foreground text-[11px] font-semibold uppercase tracking-[0.12em]">
        {entry.category.title}
      </span>
      <span className="mt-1.5 flex items-center justify-between gap-3 text-sm font-semibold">
        {entry.article.title}
        <ArrowRight className="text-muted-foreground group-hover:text-primary size-4 shrink-0 transition-colors rtl:rotate-180" />
      </span>
      <span className="text-muted-foreground mt-1.5 text-xs leading-5">
        {entry.article.summary}
      </span>
    </Link>
  );
}

/** One help article: breadcrumb, prose sections, feedback and next steps. */
export function ArticleView({ entry }: { entry: HelpEntry }) {
  const { dict, lang } = useLanguage();
  const { article, category } = entry;
  const { previous, next } = articleNeighbours(lang, article.slug);
  const related = relatedArticles(lang, entry);

  useSeo({
    title: `${article.title} — ${dict.seo.guide.title}`,
    description: article.summary,
    path: `/guide/${article.slug}`,
    type: "article",
  });

  const ids = sectionIds(article.sections.map((section) => section.heading));
  const sections = article.sections.map((section, index) => ({ ...section, id: ids[index] }));

  return (
    <article className="min-w-0">
      <nav
        aria-label="Breadcrumb"
        className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs"
      >
        <Link
          to={localePath(lang, "/guide")}
          className="hover:text-foreground transition-colors"
        >
          {dict.help.label}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{category.title}</span>
      </nav>

      <h1 className="border-primary/50 mt-3 inline-block border-b-2 pb-2 text-3xl font-bold tracking-tight sm:text-[2.1rem]">
        {article.title}
      </h1>
      <p className="text-muted-foreground mt-3 max-w-2xl text-[15px] leading-7">
        {article.summary}
      </p>

      <div className="text-muted-foreground border-border/70 mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-b pb-5 text-xs">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="size-3.5" />
          {dict.site.lastUpdated}: {article.updated}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3.5" />
          {dict.help.minutes(readingMinutes(article))}
        </span>
      </div>

      <div className="mt-8 space-y-10">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-28">
            <h2 className="border-primary/45 inline-block border-b-2 pb-1.5 text-lg font-bold tracking-tight sm:text-xl">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4">
              {section.blocks.map((block, index) => (
                <Block key={index} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Feedback />

      {/* Previous / next */}
      <nav className="border-border/70 mt-6 grid gap-3 border-t pt-6 sm:grid-cols-2">
        {previous ? (
          <Link
            to={localePath(lang, `/guide/${previous.article.slug}`)}
            className="border-border/70 hover:border-primary/50 group rounded-xl border p-4 transition-colors"
          >
            <span className="text-muted-foreground inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]">
              <ArrowLeft className="size-3 rtl:rotate-180" />
              {dict.help.previous}
            </span>
            <span className="group-hover:text-primary mt-1.5 block text-sm font-semibold transition-colors">
              {previous.article.title}
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next ? (
          <Link
            to={localePath(lang, `/guide/${next.article.slug}`)}
            className="border-border/70 hover:border-primary/50 group rounded-xl border p-4 text-end transition-colors sm:col-start-2"
          >
            <span className="text-muted-foreground inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]">
              {dict.help.next}
              <ArrowRight className="size-3 rtl:rotate-180" />
            </span>
            <span className="group-hover:text-primary mt-1.5 block text-sm font-semibold transition-colors">
              {next.article.title}
            </span>
          </Link>
        ) : null}
      </nav>

      {/* Related */}
      <div className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.12em]">
          {dict.help.related}
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {related.map((candidate) => (
            <RelatedCard key={candidate.article.slug} entry={candidate} />
          ))}
        </div>
      </div>
    </article>
  );
}
