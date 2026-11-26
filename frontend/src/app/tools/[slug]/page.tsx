"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Heart, GitCompareArrows, Star, Check, X } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { ToolCard } from "@/components/marketplace/tool-card";
import { tools } from "@/data/marketplace";
import { useMarketplaceStore } from "@/lib/store";

export default function ToolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [slug, setSlug] = useState("");
  const store = useMarketplaceStore();

  useEffect(() => {
    params.then((value) => {
      setSlug(value.slug);
      store.addRecent(value.slug);
    });
  }, [params, store]);

  const tool = tools.find((item) => item.slug === slug) || tools[0];
  const favorite = store.favorites.includes(tool.slug);
  const comparing = store.compared.includes(tool.slug);
  const related = tools.filter((item) => item.slug !== tool.slug).slice(0, 3);

  return (
    <PublicShell>
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
        <Link href="/explore" className="mb-8 flex w-fit items-center gap-2 text-sm text-zinc-500 hover:text-white">
          <ArrowLeft className="size-4" /> Back to marketplace
        </Link>
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-white/[0.08] text-xl font-bold" style={{ background: `${tool.color}18`, color: tool.color }}>{tool.icon}</span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-3xl font-semibold tracking-tight">{tool.name}</h1>
                  {tool.isNew && <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 text-[10px] text-violet-300">NEW</span>}
                </div>
                <p className="mt-1 text-sm text-zinc-500">{tool.provider} · {tool.category}</p>
                <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300">{tool.description}</p>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-white/[0.07] bg-[#141419] p-5">
              <div className="aspect-[16/8] rounded-lg border border-white/[0.06] bg-[radial-gradient(circle_at_70%_30%,rgba(139,92,246,.16),transparent_35%),linear-gradient(135deg,#191920,#0e0e12)] p-6">
                <div className="h-full rounded-lg border border-white/[0.07] bg-[#101015] p-5">
                  <div className="flex gap-1.5">
                    <span className="size-2 rounded-full bg-zinc-700" />
                    <span className="size-2 rounded-full bg-zinc-700" />
                    <span className="size-2 rounded-full bg-zinc-700" />
                  </div>
                  <div className="mt-8 grid grid-cols-3 gap-3">
                    <div className="col-span-2 h-20 rounded-md bg-white/[0.035]" />
                    <div className="h-20 rounded-md bg-violet-500/10" />
                    <div className="h-16 rounded-md bg-white/[0.035]" />
                    <div className="col-span-2 h-16 rounded-md bg-white/[0.035]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-white/[0.07] p-5">
                <h2 className="font-semibold">Key features</h2>
                <ul className="mt-4 space-y-3">
                  {tool.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-zinc-400"><Check className="size-4 text-green-400" />{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-5">
                <h2 className="font-semibold">Common use cases</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tool.useCases.map((use) => <span key={use} className="rounded-md bg-white/[0.035] px-2.5 py-1.5 text-xs text-zinc-400">{use}</span>)}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-5">
                <h2 className="font-semibold text-green-400">Pros</h2>
                <ul className="mt-4 space-y-3">
                  {tool.pros.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-zinc-400"><Check className="mt-0.5 size-4 shrink-0 text-green-400" />{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-5">
                <h2 className="font-semibold text-red-400">Considerations</h2>
                <ul className="mt-4 space-y-3">
                  {tool.cons.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-zinc-400"><X className="mt-0.5 size-4 shrink-0 text-red-400" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-xl border border-white/[0.07] bg-[#141419] p-5">
            <div className="flex items-center justify-between"><span className="text-xs text-zinc-500">Pricing</span><span className="rounded-md bg-white/[0.05] px-2 py-1 text-xs">{tool.pricing}</span></div>
            <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-5"><span className="text-xs text-zinc-500">Rating</span><span className="flex items-center gap-1 text-sm"><Star className="size-3.5 fill-amber-400 text-amber-400" />{tool.rating} <span className="text-zinc-600">({tool.reviews.toLocaleString()})</span></span></div>
            <a href={tool.website} target="_blank" rel="noreferrer" className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-violet-600 text-sm font-medium hover:bg-violet-500">Visit website <ExternalLink className="size-3.5" /></a>
            <button onClick={() => store.toggleFavorite(tool.slug)} className={`mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-lg border text-sm ${favorite ? "border-violet-400/25 bg-violet-500/10 text-violet-300" : "border-white/[0.08] hover:bg-white/[0.04]"}`}><Heart className={`size-4 ${favorite ? "fill-current" : ""}`} />{favorite ? "Saved to favorites" : "Add to favorites"}</button>
            <button onClick={() => store.toggleCompare(tool.slug)} className={`mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-lg border text-sm ${comparing ? "border-violet-400/25 text-violet-300" : "border-white/[0.08] hover:bg-white/[0.04]"}`}><GitCompareArrows className="size-4" />{comparing ? "Added to compare" : "Add to compare"}</button>
          </aside>
        </div>

        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold">Related tools</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <ToolCard key={item.slug} tool={item} />)}
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
