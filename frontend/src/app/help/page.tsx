"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, BookOpen, Heart, GitCompareArrows, Settings } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";

export default function HelpPage() {
  const [query,setQuery]=useState("");
  const categories=[["Getting started","Learn the basics of discovering and saving tools",BookOpen],["Favorites","Manage the tools you care about",Heart],["Comparisons","Compare features and pricing side by side",GitCompareArrows],["Account","Profile and workspace preferences",Settings]];
  return <PublicShell><div className="mx-auto max-w-5xl px-5 py-14 lg:px-8 lg:py-20"><div className="text-center"><span className="text-xs text-violet-400">Help center</span><h1 className="mt-3 text-4xl font-semibold">How can we help?</h1><div className="mx-auto mt-7 flex h-12 max-w-xl items-center rounded-xl border border-white/[0.08] bg-[#141419] px-4"><Search className="size-4 text-zinc-500" /><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search help articles..." className="h-full flex-1 bg-transparent px-3 text-sm" /></div></div><div className="mt-10 grid gap-4 sm:grid-cols-2">{categories.filter(([title])=>String(title).toLowerCase().includes(query.toLowerCase())).map(([title,copy,Icon])=>{const Component=Icon as typeof Search;return <Link href="/faq" key={title as string} className="rounded-xl border border-white/[0.07] bg-[#141419] p-5"><Component className="size-5 text-violet-300" /><h2 className="mt-5 font-semibold">{title as string}</h2><p className="mt-2 text-sm text-zinc-500">{copy as string}</p></Link>})}</div></div></PublicShell>;
}
