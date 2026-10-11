import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "Skill tree", href: "#skills" },
  { label: "Progress", href: "#progress" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  // Lock background scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <div className="border-border/70 bg-background/80 relative z-20 flex h-14 items-center justify-between gap-4 rounded-2xl border px-3.5 backdrop-blur-xl sm:h-16 sm:px-5">
          <a
            href="/"
            aria-label="Calistify home"
            className="flex shrink-0 items-center"
          >
            <img
              src="/assets/logo-transparent.png?v=2"
              alt="Calistify"
              className="h-11 w-auto sm:h-12"
              width={103}
              height={48}
            />
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:inline-flex"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="hidden dark:block" />
              <Moon className="dark:hidden" />
            </Button>
            <Button asChild className="hidden sm:inline-flex">
              <a href="#get">Get the app</a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <>
              {/* Backdrop — tap anywhere to close */}
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setOpen(false)}
                aria-hidden="true"
                className="fixed inset-0 bg-background/70 backdrop-blur-sm md:hidden"
              />

              {/* Full-height menu sheet */}
              <motion.div
                key="sheet"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="border-border/70 bg-background fixed bottom-3 left-3 right-3 top-[4.5rem] z-30 flex flex-col rounded-3xl border p-6 md:hidden sm:left-5 sm:right-5 sm:top-[5rem]"
              >
                <nav className="flex flex-col">
                  {LINKS.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.06 + i * 0.05,
                        duration: 0.28,
                      }}
                      className="border-border/60 hover:text-primary flex items-center justify-between border-b py-4 text-2xl font-bold tracking-tight"
                    >
                      {link.label}
                      <ArrowUpRight className="text-muted-foreground size-5" />
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-auto space-y-3 pt-6">
                  <Button
                    variant="outline"
                    className="h-12 w-full justify-between px-5 text-[15px]"
                    onClick={() =>
                      setTheme(theme === "dark" ? "light" : "dark")
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      <Sun className="hidden size-4 dark:block" />
                      <Moon className="dark:hidden size-4" />
                      {theme === "dark" ? "Light mode" : "Dark mode"}
                    </span>
                  </Button>
                  <Button asChild className="h-12 w-full text-[15px]">
                    <a href="#get" onClick={() => setOpen(false)}>
                      Download the app
                    </a>
                  </Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
