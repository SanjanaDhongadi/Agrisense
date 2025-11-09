import { Link, NavLink } from "react-router-dom";
import { UserCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, NavLink } from "react-router-dom";

const links = [
  { label: "Dashboard", to: "/" },
  { label: "Drones", to: "/drones" },
  { label: "Marketplace", to: "/marketplace" },
  { label: "Insurance", to: "/insurance" },
  { label: "Climate Ledger", to: "/climate-ledger" },
  { label: "Settings", to: "/settings" },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-white/50 bg-white/60 dark:bg-black/40 border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-gradient-to-br from-emerald-500 to-lime-500 shadow-inner" />
          <span className="text-[18px] leading-7 font-semibold tracking-[-0.45px]">Agritech<br /></span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 rounded-[10px] text-sm font-medium transition-colors",
                  "hover:text-primary hover:bg-primary/10",
                  isActive ? "text-primary bg-primary/10" : "text-muted-foreground"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-flex px-3 py-1.5 text-xs rounded-[10px] bg-gradient-to-r from-emerald-500/90 to-lime-500/90 text-white shadow-sm hover:from-emerald-500 hover:to-lime-500 transition-colors">
            Connect Farm
          </button>
          <button aria-label="Profile" className="p-1.5 rounded-full hover:bg-muted/60 transition-colors">
            <UserCircle2 className="h-7 w-7 text-foreground/80" />
          </button>
        </div>
      </div>
      <div className="md:hidden border-t border-border/60">
        <nav className="container mx-auto flex overflow-x-auto gap-1 px-4 py-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "px-3 py-1.5 rounded-[10px] text-xs whitespace-nowrap",
                  "hover:text-primary hover:bg-primary/10",
                  isActive ? "text-primary bg-primary/10" : "text-muted-foreground"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
