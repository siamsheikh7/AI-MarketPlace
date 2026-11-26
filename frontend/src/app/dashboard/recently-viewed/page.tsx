"use client";

import { ToolCard } from "@/components/marketplace/tool-card";
import { tools } from "@/data/marketplace";
import { useMarketplaceStore } from "@/lib/store";

export default function RecentPage() {
  const { recent } = useMarketplaceStore();
  const selected = recent.map((slug) => tools.find((tool) => tool.slug === slug)).filter((tool) => tool !== undefined);
  return <><h1 className="text-3xl font-semibold">Recently Viewed</h1><p className="mt-2 text-sm text-zinc-500">Your latest marketplace discoveries.</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{selected.map((tool) => <ToolCard key={tool!.slug} tool={tool!} />)}</div>{selected.length === 0 && <div className="mt-8 rounded-xl border border-dashed border-white/[0.09] py-16 text-center text-sm text-zinc-500">No recently viewed tools</div>}</>;
}
