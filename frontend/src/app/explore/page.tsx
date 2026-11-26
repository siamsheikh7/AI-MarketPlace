"use client";

import { useMemo, useState } from "react";
import { Grid2X2, List, Search, SlidersHorizontal } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { ToolCard } from "@/components/marketplace/tool-card";
import { categories, tools } from "@/data/marketplace";

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [pricing, setPricing] = useState("All");
  const [sort, setSort] = useState("Popular");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let result = tools.filter((tool) => `${tool.name} ${tool.description} ${tool.category} ${tool.provider}`.toLowerCase().includes(query.toLowerCase()));
    if (category !== "All") result = result.filter((tool) => tool.category === category);
    if (pricing !== "All") result = result.filter((tool) => tool.pricing === pricing);
    if (sort === "Rating") result = [...result].sort((a, b) => b.rating - a.rating);
    if (sort === "Newest") result = [...result].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sort === "Alphabetical") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Trending") result = [...result].sort((a, b) => Number(b.trending) - Number(a.trending));
    if (sort === "Popular") result = [...result].sort((a, b) => b.popularity - a.popularity);
    return result;
  }, [query, category, pricing, sort]);

  return (
    <PublicShell>
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="mb-8"><span className="text-xs text-violet-400">Marketplace</span><h1 className="mt-2 text-4xl font-semibold tracking-tight">Explore AI Tools</h1><p className="mt-3 text-sm text-zinc-500">Discover the best AI products for the way you work.</p></div>
        <div className="mb-6 flex flex-col gap-3 lg:flex-row">
          <div className="flex h-11 flex-1 items-center rounded-lg border border-white/[0.08] bg-[#141419] px-3"><Search className="size-4 text-zinc-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search 1,200+ demo tools..." className="h-full flex-1 bg-transparent px-3 text-sm placeholder:text-zinc-600" /></div>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-11 rounded-lg border border-white/[0.08] bg-[#141419] px-3 text-sm text-zinc-300"><option>Popular</option><option>Rating</option><option>Newest</option><option>Trending</option><option>Alphabetical</option></select>
          <div className="flex rounded-lg border border-white/[0.08] p-1"><button onClick={() => setView("grid")} className={`grid size-8 place-items-center rounded-md ${view === "grid" ? "bg-white/[0.08]" : "text-zinc-500"}`}><Grid2X2 className="size-4" /></button><button onClick={() => setView("list")} className={`grid size-8 place-items-center rounded-md ${view === "list" ? "bg-white/[0.08]" : "text-zinc-500"}`}><List className="size-4" /></button></div>
        </div>
        <div className="grid gap-7 lg:grid-cols-[210px_1fr]">
          <aside className="h-fit rounded-xl border border-white/[0.07] bg-[#141419] p-4">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium"><SlidersHorizontal className="size-4 text-violet-300" /> Filters</div>
            <label className="mb-2 block text-xs text-zinc-500">Category</label>
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="mb-5 h-9 w-full rounded-md border border-white/[0.08] bg-[#191920] px-2 text-xs"><option>All</option>{categories.map((item) => <option key={item.slug}>{item.name}</option>)}</select>
            <label className="mb-2 block text-xs text-zinc-500">Pricing</label>
            {["All", "Free", "Freemium", "Paid"].map((item) => <button key={item} onClick={() => setPricing(item)} className={`mb-1 flex h-8 w-full items-center rounded-md px-2 text-left text-xs ${pricing === item ? "bg-violet-500/12 text-violet-300" : "text-zinc-400 hover:bg-white/[0.03]"}`}>{item}</button>)}
            {(category !== "All" || pricing !== "All" || query) && <button onClick={() => { setCategory("All"); setPricing("All"); setQuery(""); }} className="mt-4 text-xs text-zinc-500 hover:text-white">Clear all filters</button>}
          </aside>
          <div>
            <div className="mb-4 text-xs text-zinc-500">{filtered.length} tools found</div>
            {filtered.length ? <div className={view === "grid" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-3"}>{filtered.map((tool) => <ToolCard key={tool.slug} tool={tool} compact={view === "list"} />)}</div> : <div className="rounded-xl border border-dashed border-white/[0.09] py-20 text-center"><p className="text-sm text-zinc-400">No tools match your filters</p><button onClick={() => { setCategory("All"); setPricing("All"); setQuery(""); }} className="mt-3 text-xs text-violet-300">Clear filters</button></div>}
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
