import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Search, Library, Sparkles, User } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/search", icon: Search, label: "Search" },
  { to: "/library", icon: Library, label: "Library" },
  { to: "/smart", icon: Sparkles, label: "Smart" },
  { to: "/profile", icon: User, label: "Profile" },
] as const;

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <div className="glass-strong rounded-full px-2 py-2 flex items-center gap-1 shadow-2xl shadow-black/40">
        {items.map(({ to, icon: Icon, label }) => {
          const active = to === "/" ? path === "/" : path.startsWith(to);
          return (
            <Link key={to} to={to} className="relative px-4 py-2.5 rounded-full flex items-center gap-2">
              {active && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={`w-5 h-5 relative z-10 ${active ? "text-primary-foreground" : "text-foreground/70"}`} />
              <span className={`relative z-10 text-sm font-medium hidden sm:inline ${active ? "text-primary-foreground" : "text-foreground/70"}`}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
