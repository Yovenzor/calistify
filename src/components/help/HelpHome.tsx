import { Link } from "react-router";
import { BookOpen, Dumbbell, LifeBuoy, TrendingUp, ArrowUpRight } from "lucide-react";
import { localePath, useLanguage } from "@/i18n";
import { useSeo } from "@/components/Seo";
import { getHelpCategories, getHelpIndex, readingMinutes } from "@/content/help";

const ICONS = [BookOpen, Dumbbell, TrendingUp, LifeBuoy];

/** Help center home: the topic cards a visitor lands on from the guide link. */
export function HelpHome() {
  const { dict, lang } = useLanguage();
  const categories = getHelpCategories(lang);

  useSeo({
    title: dict.seo.guide.title,
    description: dict.seo.guide.description,
    path: "/guide",
  });

  return (
    <div>
      <section className="border-border/70 relative overflow-hidden rounded-2xl border px-6 py-10 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -top-24 end-0 h-52 w-80 rounded-full bg-primary/10 blur-[100px]" />
        <div className="relative max-w-2xl">
          <p className="text-primary text-xs font-semibold uppercase tracking-[0.18em]">
            {dict.help.label}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.help.title}
          </h1>
          <p className="text-muted-foreground mt-4 text-[15px] leading-7">
            {dict.help.subtitle}
          </p>
        </div>
      </section>

      <section aria-labelledby="help-topics" className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <h2 id="help-topics" className="text-sm font-semibold uppercase tracking-[0.12em]">
            {dict.help.topics}
          </h2>
          <p className="text-muted-foreground text-xs">
            {dict.help.articles(getHelpIndex(lang).length)}
          </p>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {categories.map((category, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={category.id}
                className="border-border/70 bg-card/40 flex flex-col rounded-xl border p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-lg">
                    <Icon className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground text-xs">
                      {dict.help.articles(category.articles.length)}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-1">
                  {category.articles.map((article) => (
                    <li key={article.slug}>
                      <Link
                        to={localePath(lang, `/guide/${article.slug}`)}
                        className="group text-muted-foreground hover:text-foreground flex items-start justify-between gap-3 rounded-lg px-2 py-2 text-sm leading-5 transition-colors"
                      >
                        <span className="flex-1">
                          {article.title}
                          <span className="text-muted-foreground/70 mt-0.5 block text-[11px]">
                            {dict.help.minutes(readingMinutes(article))}
                          </span>
                        </span>
                        <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
