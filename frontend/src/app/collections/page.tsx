"use client";

import { useState } from "react";
import Link from "next/link";
import { FolderPlus, MoreHorizontal } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { useMarketplaceStore } from "@/lib/store";

export default function CollectionsPage() {
  const { collections, createCollection, deleteCollection } = useMarketplaceStore();
  const [name, setName] = useState("");
  return <PublicShell><div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="text-xs text-violet-400">Your library</span><h1 className="mt-2 text-4xl font-semibold">Collections</h1></div><div className="flex gap-2"><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Collection name" className="h-10 rounded-lg border border-white/[0.08] bg-[#141419] px-3 text-sm" /><button onClick={() => { if (name.trim()) { createCollection(name.trim()); setName(""); } }} className="flex h-10 items-center gap-2 rounded-lg bg-violet-600 px-3 text-sm"><FolderPlus className="size-4" />Create</button></div></div><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{collections.map((collection) => <Link key={collection.id} href={`/collections/${collection.id}`} className="group rounded-xl border border-white/[0.07] bg-[#141419] p-5 transition hover:border-violet-400/20"><div className="mb-8 flex justify-between"><span className="grid size-10 place-items-center rounded-lg bg-violet-500/10 text-violet-300"><FolderPlus className="size-4" /></span>  <button onClick={(event) => { event.preventDefault(); deleteCollection(collection.id); }} className="grid size-8 place-items-center rounded-lg text-zinc-600 hover:bg-red-500/10 hover:text-red-400"><MoreHorizontal className="size-4" /></button></div><h2 className="font-semibold">{collection.name}</h2><p className="mt-2 text-xs text-zinc-500">{collection.toolSlugs.length} saved tools</p></Link>)}</div>{collections.length === 0 && <div className="mt-9 rounded-xl border border-dashed border-white/[0.09] py-20 text-center"><FolderPlus className="mx-auto size-6 text-zinc-600" /><p className="mt-4 text-sm text-zinc-400">Create your first collection</p></div>}</div></PublicShell>;
}
