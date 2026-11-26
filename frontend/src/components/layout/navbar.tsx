"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Command, Menu, Search, Sparkles, X } from "lucide-react";
import { SearchPalette } from "@/components/search/search-palette";

const links = [
  ["Explore", "/explore"],
  ["AI Agents", "/agents"],
  ["Categories", "/categories"],
  ["Trending", "/trending"],
  ["Pricing", "/pricing"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const openSearch = () => setSearchOpen(true);
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("open-search", openSearch);
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("open-search", openSearch);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#09090b]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg border border-violet-400/25 bg-violet-500/15 shadow-[0_0_24px_rgba(139,92,246,.16)]">
              <Sparkles className="size-4 text-violet-300" />
            </span>
            <span className="font-semibold tracking-tight">AI-MarketPlace</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-md px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/[0.04] hover:text-zinc-100"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 text-sm text-zinc-400 transition hover:border-white/[0.14] hover:text-white sm:flex"
            >
              <Search className="size-3.5" />
              <span>Search</span>
              <span className="ml-2 flex items-center gap-0.5 rounded border border-white/[0.08] px-1.5 py-0.5 text-[10px]">
                <Command className="size-2.5" />K
              </span>
            </button>
            <button onClick={() => setSearchOpen(true)} className="grid size-9 place-items-center rounded-lg border border-white/[0.08] sm:hidden" aria-label="Open search">
              <Search className="size-4" />
            </button>
            <Link href="/login" className="hidden text-sm text-zinc-300 transition hover:text-white sm:block">Log in</Link>
            <Link href="/register" className="hidden h-9 items-center rounded-lg bg-violet-600 px-3.5 text-sm font-medium text-white shadow-[0_8px_24px_rgba(139,92,246,.18)] transition hover:bg-violet-500 sm:flex">
              Get started
            </Link>
            <button onClick={() => setOpen(!open)} className="grid size-9 place-items-center md:hidden" aria-label="Toggle menu">
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-white/[0.06] px-5 py-3 md:hidden">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm text-zinc-300 hover:bg-white/[0.04]">{label}</Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link href="/login" className="rounded-lg border border-white/[0.08] py-2.5 text-center text-sm">Log in</Link>
              <Link href="/register" className="rounded-lg bg-violet-600 py-2.5 text-center text-sm">Get started</Link>
            </div>
          </nav>
        )}
      </header>
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
