"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  ChevronDown,
  Clapperboard,
  Heart,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useUser } from "@/components/providers/UserProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies" },
  { href: "/tv", label: "TV Shows" },
  { href: "/top-rated", label: "Top Rated" },
  { href: "/genres", label: "Genres" },
  { href: "/actors", label: "Actors" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { user, favoriteIds, watchlistMap, logout } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const favoritesCount = favoriteIds.size;
  const watchlistCount = Object.keys(watchlistMap).length;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    if (!dropdownOpen && !menuOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        dropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen, menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile Sidebar Toggle + Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setDropdownOpen(false);
                setMenuOpen((o) => !o);
              }}
              aria-label="Open navigation sidebar"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface text-foreground md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <Link href="/" className="flex items-center gap-2 shrink-0">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white shadow-sm shadow-accent/30">
                <Clapperboard className="h-5 w-5" />
              </span>
              <span className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                Movie<span className="text-accent">Search</span>
              </span>
            </Link>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute right-3 bottom-0 left-3 h-0.5 rounded-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface text-muted transition-colors hover:text-foreground"
            >
              {theme === "dark" ? (
                <Moon className="h-4 w-4 text-sky-300" />
              ) : (
                <Sun className="h-4 w-4 text-amber-500" />
              )}
            </button>

            <Link
              href="/favorites"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 sm:px-3"
            >
              <Heart className="h-4 w-4 fill-accent text-accent" />
              <span className="hidden sm:inline">Favorites</span>
              {user && (
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-accent px-1.5 py-0.5 text-[11px] font-bold text-white">
                  {favoritesCount}
                </span>
              )}
            </Link>

            {/* Right-Side User Profile Dropdown / Login */}
            {user ? (
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setDropdownOpen((o) => !o);
                  }}
                  aria-expanded={dropdownOpen}
                  aria-label="Open profile menu"
                  className="flex items-center gap-2 rounded-xl border border-border-subtle bg-surface py-1 pr-2.5 pl-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-xs font-bold text-accent">
                    {user.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="hidden max-w-24 truncate lg:inline">
                    {user.name}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-border-subtle bg-surface p-2 shadow-xl">
                    <div className="border-b border-border-subtle px-3 py-2">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {user.name}
                      </p>
                      <Link
                        href="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 transition-colors hover:text-accent"
                      >
                        <User className="h-3.5 w-3.5" />
                        My Profile
                      </Link>
                    </div>
                    <Link
                      href="/favorites"
                      onClick={() => setDropdownOpen(false)}
                      className="mt-1 flex items-center justify-between rounded-xl px-3 py-2 text-sm text-foreground hover:bg-surface-elevated"
                    >
                      <span className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-accent" />
                        Favorites
                      </span>
                      <span className="text-xs text-muted">
                        {favoritesCount}
                      </span>
                    </Link>
                    <Link
                      href="/watchlist"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-foreground hover:bg-surface-elevated"
                    >
                      <span className="flex items-center gap-2">
                        <Bookmark className="h-4 w-4 text-amber-400" />
                        Watchlist
                      </span>
                      <span className="text-xs text-muted">
                        {watchlistCount}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={async () => {
                        setDropdownOpen(false);
                        await logout();
                      }}
                      className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover sm:text-sm"
              >
                <LogIn className="h-4 w-4" />
                <span>Log In</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Left Slide-Over Sidebar (Header Links Only) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <aside
            aria-label="Mobile navigation sidebar"
            className="fixed inset-y-0 left-0 flex w-72 max-w-[82vw] flex-col border-r border-border-subtle bg-surface p-4 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-white">
                  <Clapperboard className="h-4 w-4" />
                </span>
                <span className="text-base font-bold text-foreground">
                  Movie<span className="text-accent">Search</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation sidebar"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-border-subtle text-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-accent/15 text-accent"
                      : "text-foreground hover:bg-surface-elevated"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
