"use client";

import Link from "next/link";
import { ArrowRight, FolderHeart, Heart, History, GitCompareArrows } from "lucide-react";
import { ToolCard } from "@/components/marketplace/tool-card";
import { tools } from "@/data/marketplace";
import { useMarketplaceStore } from "@/lib/store";

export default function DashboardPage() {
  const { favorites, collections, recent, compared } = useMarketplaceStore();
  const cards = [["Favorites", favorites.length, Heart, "/dashboard/favorites"], ["Collections", collections.length, FolderHeart, "/dashboard/collections"], ["Recently viewed", recent.length, History, "/dashboard/recently-viewed"], ["Compared", compared.length, GitCompareArrows, "/compare"]];
  return <><div><span className="text-xs text-violet-400">Workspace</span><h1 className="mt-1 text-3xl font-semibold">Good evening, Alex</h1><p className="mt-2 text-sm text-zinc-500">Here’s what’s happening in your AI workspace.</p></div><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{cards.map(([label, value, Icon, href]) => { const Component = Icon as typeof Heart; return <Link key={label as string} href={href as string} className="rounded-xl border border-white/[0.07] bg-[#141419] p-4 transition hover:border-violet-400/20"><div className="flex justify-between"><Component className="size-4 text-violet-300" /><ArrowRight className="size-3.5 text-zinc-700" /></div><div className="mt-5 text-2xl font-semibold">{value as number}</div><div className="mt-1 text-xs text-zinc-500">{label as string}</div></Link>; })}</div><section className="mt-10"><div className="mb-5 flex items-end justify-between"><div><h2 className="text-xl font-semibold">Recommended for you</h2><p className="mt-1 text-sm text-zinc-500">Based on your marketplace activity.</p></div><Link href="/explore" className="text-xs text-zinc-400 hover:text-white">Explore all</Link></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.slice(0, 3).map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div></section></>;
}
