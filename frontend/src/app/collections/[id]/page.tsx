"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { ToolCard } from "@/components/marketplace/tool-card";
import { tools } from "@/data/marketplace";
import { useMarketplaceStore } from "@/lib/store";

export default function CollectionDetail({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState("");
  const { collections, toggleCollectionTool, renameCollection } = useMarketplaceStore();
  useEffect(() => { params.then((value) => setId(value.id)); }, [params]);
  const collection = collections.find((item) => item.id === id);
  if (!collection) return <PublicShell><div className="mx-auto max-w-7xl px-5 py-20 text-center">Collection not found</div></PublicShell>;
  return (
    <PublicShell>
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
        <Link href="/collections" className="mb-8 flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft className="size-4" /> All collections</Link>
        <div className="flex items-end justify-between gap-4">
          <input value={collection.name} onChange={(event) => renameCollection(collection.id, event.target.value)} className="w-full max-w-md bg-transparent text-4xl font-semibold" />
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collection.toolSlugs.map((slug) => {
            const tool = tools.find((item) => item.slug === slug);
            return tool ? (
              <div key={slug} className="relative">
                <ToolCard tool={tool} />
                <button onClick={() => toggleCollectionTool(collection.id, slug)} className="absolute right-5 top-[62px] rounded-md border border-red-400/15 bg-[#141419] px-2 py-1 text-[10px] text-red-400">Remove</button>
              </div>
            ) : null;
          })}
        </div>
        <div className="mt-9">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-medium"><Plus className="size-4 text-violet-300" />Add tools</h2>
          <div className="grid gap-3 rounded-xl border border-dashed border-white/[0.09] p-5 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <button key={tool.slug} onClick={() => toggleCollectionTool(collection.id, tool.slug)} className={`flex items-center gap-3 rounded-lg border p-3 text-left text-sm ${collection.toolSlugs.includes(tool.slug) ? "border-violet-400/25 bg-violet-500/[0.06]" : "border-white/[0.07] hover:bg-white/[0.03]"}`}>
                <span className="grid size-9 place-items-center rounded-lg" style={{ background: `${tool.color}18`, color: tool.color }}>{tool.icon}</span>
                {tool.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
