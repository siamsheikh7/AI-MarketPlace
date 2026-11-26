"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Star } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { agents } from "@/data/marketplace";

export default function AgentDetail({ params }: { params: Promise<{ slug: string }> }) {
  const [slug, setSlug] = useState("");
  useEffect(() => { params.then((value) => setSlug(value.slug)); }, [params]);
  const agent = agents.find((item) => item.slug === slug) || agents[0];
  return (
    <PublicShell><div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14"><Link href="/agents" className="mb-8 flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft className="size-4" /> Back to agents</Link><div className="grid gap-8 lg:grid-cols-[1fr_320px]"><div><div className="flex gap-5"><span className="grid size-16 place-items-center rounded-2xl border border-white/[0.08] text-xl font-bold" style={{ background: `${agent.color}18`, color: agent.color }}>{agent.icon}</span><div><h1 className="text-3xl font-semibold">{agent.name}</h1><p className="mt-1 text-sm text-zinc-500">{agent.provider} · {agent.category}</p></div></div><p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">{agent.description}</p><h2 className="mt-10 text-xl font-semibold">Capabilities</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{agent.capabilities.map((item) => <div key={item} className="flex items-center gap-3 rounded-xl border border-white/[0.07] p-4 text-sm"><span className="grid size-7 place-items-center rounded-lg bg-violet-500/10 text-violet-300"><Check className="size-4" /></span>{item}</div>)}</div><h2 className="mt-10 text-xl font-semibold">Supported tasks</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">This demo agent profile illustrates how specialized task support may be presented. Actual execution requires a future backend integration.</p></div><aside className="h-fit rounded-xl border border-white/[0.07] bg-[#141419] p-5"><div className="flex justify-between text-sm"><span className="text-zinc-500">Pricing</span><span>{agent.pricing}</span></div><div className="mt-4 flex justify-between border-t border-white/[0.06] pt-4 text-sm"><span className="text-zinc-500">Rating</span><span className="flex items-center gap-1"><Star className="size-3.5 fill-amber-400 text-amber-400" />{agent.rating}</span></div><button className="mt-6 h-11 w-full rounded-lg bg-violet-600 text-sm font-medium hover:bg-violet-500">Add to favorites</button></aside></div></div></PublicShell>
  );
}
