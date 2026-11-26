"use client";

import Link from "next/link";
import { ArrowUpRight, Heart, GitCompareArrows, Star } from "lucide-react";
import { Tool } from "@/data/marketplace";
import { useMarketplaceStore } from "@/lib/store";

export function ToolCard({ tool, compact = false }: { tool: Tool; compact?: boolean }) {
  const { favorites, compared, toggleFavorite, toggleCompare } = useMarketplaceStore();
  const favorite = favorites.includes(tool.slug);
  const comparing = compared.includes(tool.slug);

  return (
    <article className="group relative flex min-h-[280px] flex-col rounded-xl border border-white/[0.07] bg-[#141419] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/25 hover:shadow-[0_18px_50px_rgba(0,0,0,.28)]">
      <div className="mb-5 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl border border-white/[0.08] text-base font-bold" style={{ background: `${tool.color}18`, color: tool.color }}>{tool.icon}</span>
          <div>
            <h3 className="font-semibold tracking-tight">{tool.name}</h3>
            <p className="mt-0.5 text-xs text-zinc-500">{tool.provider}</p>
          </div>
        </div>
        <button onClick={() => toggleFavorite(tool.slug)} aria-label={favorite ? "Remove from favorites" : "Add to favorites"} className={`grid size-8 place-items-center rounded-lg border transition ${favorite ? "border-violet-400/30 bg-violet-500/15 text-violet-300" : "border-white/[0.07] text-zinc-500 hover:text-white"}`}>
          <Heart className={`size-4 ${favorite ? "fill-current" : ""}`} />
        </button>
      </div>
      <p className={`mb-5 text-sm leading-6 text-zinc-400 ${compact ? "line-clamp-2" : "line-clamp-3"}`}>{tool.description}</p>
      <div className="mt-auto">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[11px] text-zinc-400">{tool.category}</span>
          <span className="rounded-md px-2 py-1 text-[11px] text-zinc-300" style={{ background: tool.pricing === "Free" ? "rgba(34,197,94,.10)" : "rgba(255,255,255,.05)" }}>{tool.pricing}</span>
        </div>
        <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400"><Star className="size-3.5 fill-amber-400 text-amber-400" /><span className="text-zinc-200">{tool.rating}</span><span>({tool.reviews.toLocaleString()})</span></div>
          <div className="flex items-center gap-1">
            <button onClick={() => toggleCompare(tool.slug)} title="Compare" className={`grid size-8 place-items-center rounded-lg transition ${comparing ? "bg-violet-500/15 text-violet-300" : "text-zinc-500 hover:bg-white/[0.05] hover:text-white"}`}><GitCompareArrows className="size-4" /></button>
            <Link href={`/tools/${tool.slug}`} className="grid size-8 place-items-center rounded-lg text-zinc-500 transition hover:bg-white/[0.05] hover:text-white" aria-label={`View ${tool.name}`}><ArrowUpRight className="size-4" /></Link>
          </div>
        </div>
      </div>
      {tool.isNew && <span className="absolute right-[54px] top-5 rounded-full border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 text-[9px] font-semibold tracking-wide text-violet-300">NEW</span>}
    </article>
  );
}
