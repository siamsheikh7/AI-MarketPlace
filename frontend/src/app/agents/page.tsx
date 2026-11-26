"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { agents } from "@/data/marketplace";

export default function AgentsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = agents.filter((agent) => `${agent.name} ${agent.description} ${agent.category}`.toLowerCase().includes(query.toLowerCase()) && (category === "All" || agent.category === category));
  return (
    <PublicShell>
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="relative overflow-hidden rounded-2xl border border-violet-400/10 bg-[#141419] px-6 py-12 lg:px-10"><div className="absolute right-[-80px] top-[-130px] size-72 rounded-full bg-violet-600/15 blur-[80px]" /><div className="relative max-w-xl"><span className="flex items-center gap-2 text-xs text-violet-300"><Sparkles className="size-3.5" /> AI Agent marketplace</span><h1 className="mt-4 text-4xl font-semibold tracking-tight">Agents built for focused work.</h1><p className="mt-3 text-sm leading-6 text-zinc-400">Discover specialized AI agents designed around repeatable tasks and workflows.</p></div></div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><div className="flex h-11 flex-1 items-center rounded-lg border border-white/[0.08] bg-[#141419] px-3"><Search className="size-4 text-zinc-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search agents..." className="h-full flex-1 bg-transparent px-3 text-sm" /></div><select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 rounded-lg border border-white/[0.08] bg-[#141419] px-3 text-sm text-zinc-300"><option>All</option>{agents.map((item) => <option key={item.category}>{item.category}</option>)}</select></div>
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{filtered.map((agent) => <Link key={agent.slug} href={`/agents/${agent.slug}`} className="group rounded-xl border border-white/[0.07] bg-[#141419] p-5 transition hover:-translate-y-1 hover:border-violet-400/20"><div className="mb-5 flex justify-between"><span className="grid size-11 place-items-center rounded-xl border border-white/[0.08] text-sm font-bold" style={{ background: `${agent.color}18`, color: agent.color }}>{agent.icon}</span><span className="rounded-md bg-white/[0.035] px-2 py-1 text-[10px] text-zinc-400">{agent.pricing}</span></div><h2 className="font-semibold">{agent.name}</h2><p className="mt-2 min-h-12 line-clamp-2 text-sm leading-6 text-zinc-500">{agent.description}</p><div className="mt-5 flex flex-wrap gap-2">{agent.capabilities.map((item) => <span key={item} className="rounded-md border border-white/[0.06] px-2 py-1 text-[10px] text-zinc-400">{item}</span>)}</div></Link>)}</div>
      </div>
    </PublicShell>
  );
}
