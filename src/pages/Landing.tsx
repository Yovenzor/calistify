import { Anywhere } from "@/components/landing/Anywhere";
import { Compare } from "@/components/landing/Compare";
import { Faq } from "@/components/landing/Faq";
import { Features } from "@/components/landing/Features";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Intro } from "@/components/landing/Intro";
import { Manifesto } from "@/components/landing/Manifesto";
import { Marquee } from "@/components/landing/Marquee";
import { Navbar } from "@/components/landing/Navbar";
import { ProgressSection } from "@/components/landing/ProgressSection";
import { SkillsSection } from "@/components/landing/SkillsSection";
import { motion } from "framer-motion";
import { useSeo } from "@/components/Seo";
import { useLanguage } from "@/i18n";

export default function Landing() {
  const { dict } = useLanguage();
  useSeo({
    title: dict.seo.home.title,
    description: dict.seo.home.description,
    path: "/",
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-background"
    >
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <SkillsSection />
        <ProgressSection />
        <Manifesto />
        <Compare />
        <Anywhere />
        <Faq />
      </main>
      <Footer />
    </motion.div>
  );
}
