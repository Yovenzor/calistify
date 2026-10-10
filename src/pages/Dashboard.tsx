import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Moon,
  PlusCircle,
  Sun,
  Trophy,
  Waypoints,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";

const NAV = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/log", label: "Log workout", icon: PlusCircle, end: false },
  { to: "/dashboard/history", label: "History", icon: ListChecks, end: false },
  { to: "/dashboard/records", label: "Records", icon: Trophy, end: false },
  { to: "/dashboard/skills", label: "Skill tree", icon: Waypoints, end: false },
];

function navItemClass({ isActive }: { isActive: boolean }) {
  return cn(
    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
    isActive
      ? "bg-sidebar-accent text-sidebar-accent-foreground"
      : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
  );
}

function SignOutButton({ compact = false }: { compact?: boolean }) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  return (
    <Button
      variant="ghost"
      size={compact ? "icon" : "sm"}
      className={cn("text-muted-foreground", !compact && "w-full justify-start")}
      onClick={async () => {
        try {
          await signOut();
          navigate("/");
        } catch (error) {
          console.error("Sign out error:", error);
        }
      }}
    >
      <LogOut className="size-4" />
      {!compact && "Sign out"}
    </Button>
  );
}

function ThemeButton({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  return (
    <Button
      variant="ghost"
      size={compact ? "icon" : "sm"}
      className={cn("text-muted-foreground", !compact && "w-full justify-start")}
      onClick={toggle}
      aria-label="Toggle color theme"
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
      {!compact && (theme === "dark" ? "Light theme" : "Dark theme")}
    </Button>
  );
}

function BrandLink() {
  return (
    <NavLink to="/dashboard" className="flex items-center gap-2.5 px-2">
      <BrandMark className="size-8" />
      <span className="text-[15px] font-bold tracking-tight">Calistify</span>
    </NavLink>
  );
}

/**
 * Authenticated shell: fixed sidebar on large screens, top bar + sheet on
 * mobile, with the current dashboard page rendered by the router.
 */
export default function Dashboard() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  const displayName = user?.name || user?.email?.split("@")[0] || "Athlete";

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar — desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border/70 bg-sidebar lg:flex">
        <div className="flex h-16 items-center border-b border-border/70 px-5">
          <BrandLink />
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navItemClass}>
              <item.icon className="size-4 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border/70 p-3">
          <div className="mb-2 rounded-lg bg-sidebar-accent/60 px-3 py-2.5">
            <p className="truncate text-sm font-semibold">{displayName}</p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email ?? "Signed in"}
            </p>
          </div>
          <div className="flex items-center justify-between gap-1">
            <ThemeButton compact />
            <SignOutButton />
          </div>
        </div>
      </aside>

      {/* Top bar — mobile */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border/70 bg-background/85 px-4 backdrop-blur-md lg:hidden">
        <BrandLink />
        <div className="flex items-center gap-1">
          <ThemeButton compact />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open navigation">
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-72 flex-col">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2.5 text-left">
                  <BrandMark className="size-7" />
                  Calistify
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={navItemClass}
                    onClick={() => setOpen(false)}
                  >
                    <item.icon className="size-4 shrink-0" />
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-auto border-t border-border/70 px-4 py-4">
                <p className="mb-2 truncate px-2 text-sm font-semibold">
                  {displayName}
                </p>
                <SignOutButton />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Content */}
      <div className="lg:pl-64">
        <Outlet />
      </div>
    </div>
  );
}
