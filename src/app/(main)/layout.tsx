"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchDialog } from "@/components/layout/search-dialog";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Sports", href: "/sports" },
  { label: "Movies", href: "/movies" },
  { label: "TV Shows", href: "/tv" },
  { label: "Anime", href: "/anime" },
  { label: "Manga", href: "/manga" },
  { label: "Multi-View", href: "/multiview" },
];

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    const scroll = () => setScrolled(window.scrollY > 10);
    document.addEventListener("keydown", down);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      {/* Top Navigation */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#0a0a0c]/90 backdrop-blur-xl border-b border-white/5"
            : "bg-gradient-to-b from-black/60 to-transparent"
        )}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-14 flex items-center gap-6">
          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "text-white bg-white/10"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex-1" />

          {/* Search */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-white/50 hover:text-white/80 hover:bg-white/5 transition-colors"
          >
            <Search className="size-4" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden md:inline-flex h-5 items-center gap-0.5 rounded border border-white/10 bg-white/5 px-1.5 text-[10px] text-white/40">
              <span>&#8984;</span>K
            </kbd>
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-14 min-h-dvh">
        <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 lg:px-12 py-6">
          {children}
        </div>
      </main>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
