import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useAdmin } from "@/context/admin-context";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AdminTopbar({ onMenu }: { onMenu: () => void }) {
  const { theme, toggleTheme, logout } = useAdmin();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border glass px-4 lg:px-8">
      <button
        type="button"
        onClick={onMenu}
        className="rounded-lg p-2 hover:bg-muted lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative hidden flex-1 max-w-md md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search anything…"
          className="w-full rounded-xl border border-input bg-background/60 py-2 pl-9 pr-3 text-sm outline-none ring-ring/30 transition focus:ring-2"
        />
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-xl p-2.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>

        <Link
          to="/notifications"
          className="relative rounded-xl p-2.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-background" />
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger className="ml-2 flex items-center gap-2.5 rounded-xl p-1 pr-3 transition hover:bg-muted">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin&backgroundColor=6366f1"
              alt=""
              className="h-9 w-9 rounded-lg"
            />
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold leading-tight">Alex Morgan</p>
              <p className="text-xs text-muted-foreground">Super Admin</p>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link to="/settings">Profile & settings</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link to="/notifications">Notifications</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-destructive">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
