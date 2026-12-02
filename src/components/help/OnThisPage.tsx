import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { localePath, useLanguage } from "@/i18n";

/** Right rail: the sections of the article currently being read. */
export function OnThisPage({ sections }: { sections: { id: string; heading: string }[] }) {
  const { dict, lang } = useLanguage();

  return (
    <nav aria-label={dict.help.onThisPage}>
      <p className="text-muted-foreground text-[11px] font-semibold uppercase tracking-[0.14em]">
        {dict.help.onThisPage}
      </p>
      <ul className="border-border/60 mt-3 space-y-1 border-s ps-2">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="text-muted-foreground hover:bg-muted/60 hover:text-foreground block rounded-md px-2 py-1.5 text-xs leading-5 transition-colors"
            >
              {section.heading}
            </a>
          </li>
        ))}
      </ul>
      <Link
        to={localePath(lang, "/guide")}
        className="text-muted-foreground hover:text-foreground border-border/70 mt-5 inline-flex items-center gap-1.5 border-t pt-4 text-xs transition-colors"
      >
        <ArrowLeft className="size-3 rtl:rotate-180" />
        {dict.help.allArticles}
      </Link>
    </nav>
  );
}
