import { useEffect } from "react";
import { useParams } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import { HelpLayout } from "@/components/help/HelpLayout";
import { HelpHome } from "@/components/help/HelpHome";
import { ArticleView } from "@/components/help/ArticleView";
import { OnThisPage } from "@/components/help/OnThisPage";
import { findArticle, sectionIds } from "@/content/help";
import { useLanguage } from "@/i18n";
import NotFound from "./NotFound";

/**
 * Help center. `/guide` lists the topics, `/guide/:slug` renders one article —
 * both under the same shell so the sidebar never jumps while reading. The
 * article's sections are handed to the layout so "On this page" lives in the
 * right rail rather than inside the prose column.
 *
 * Opening an article, or stepping to the next one, starts at the top of the new
 * page and fades the prose in; the shell around it stays put.
 */
export default function Guide() {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const entry = findArticle(lang, slug);

  // A client-side navigation keeps the previous scroll offset, which lands the
  // reader halfway down an article they have never read. Jump to the top; the
  // explicit "instant" beats the smooth scrolling index.css sets on <html>.
  useEffect(() => {
    if (!slug) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [slug]);

  if (slug && !entry) return <NotFound />;

  const ids = entry ? sectionIds(entry.article.sections.map((section) => section.heading)) : [];
  const toc = entry
    ? entry.article.sections.map((section, index) => ({
        id: ids[index],
        heading: section.heading,
      }))
    : undefined;

  return (
    <HelpLayout
      activeSlug={entry?.article.slug}
      aside={toc ? <OnThisPage sections={toc} /> : undefined}
    >
      <motion.div
        // Keyed by slug so the language switch keeps the mounted article (and
        // the scroll anchor it restores) instead of replaying the fade.
        key={slug ?? "index"}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        {entry ? <ArticleView entry={entry} /> : <HelpHome />}
      </motion.div>
    </HelpLayout>
  );
}
