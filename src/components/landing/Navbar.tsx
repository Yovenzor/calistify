import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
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

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <div className="border-border/70 bg-background/80 flex h-14 items-center justify-between gap-4 rounded-2xl border px-3.5 backdrop-blur-xl sm:h-16 sm:px-5">
          <a
            href="/"
            aria-label="Calistify home"
            className="flex shrink-0 items-center"
          >
            <img
              src="/assets/logo-transparent.png"
              alt="Calistify"
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
              width={44}
              height={44}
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
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="border-border/70 bg-background mt-2 overflow-hidden rounded-2xl border md:hidden"
            >
              <nav className="flex flex-col gap-1 p-2">
                {LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-muted-foreground hover:text-foreground rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <Button asChild className="mt-1 w-full">
                  <a href="#get" onClick={() => setOpen(false)}>
                    Get the app
                  </a>
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
