"use client";

import { ToolCard } from "@/components/marketplace/tool-card";
import { tools } from "@/data/marketplace";
import { useMarketplaceStore } from "@/lib/store";

export default function FavoritesPage() {
  const { favorites } = useMarketplaceStore();
  const selected = tools.filter((tool) => favorites.includes(tool.slug));
  return <><h1 className="text-3xl font-semibold">My Favorites</h1><p className="mt-2 text-sm text-zinc-500">{selected.length} saved tools</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{selected.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div>{selected.length === 0 && <div className="mt-8 rounded-xl border border-dashed border-white/[0.09] py-16 text-center text-sm text-zinc-500">No favorites yet</div>}</>;
}
