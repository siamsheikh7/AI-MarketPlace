"use client";

import Link from "next/link";
import { FolderHeart } from "lucide-react";
import { useMarketplaceStore } from "@/lib/store";

export default function DashboardCollectionsPage() {
  const { collections } = useMarketplaceStore();
  return <><h1 className="text-3xl font-semibold">My Collections</h1><p className="mt-2 text-sm text-zinc-500">Curated tools organized by goal.</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{collections.map((collection) => <Link key={collection.id} href={`/collections/${collection.id}`} className="rounded-xl border border-white/[0.07] bg-[#141419] p-5"><FolderHeart className="size-5 text-violet-300" /><h2 className="mt-5 font-semibold">{collection.name}</h2><p className="mt-1 text-xs text-zinc-500">{collection.toolSlugs.length} tools</p></Link>)}</div>{collections.length === 0 && <div className="mt-8 rounded-xl border border-dashed border-white/[0.09] py-16 text-center"><p className="text-sm text-zinc-500">No collections created</p><Link href="/collections" className="mt-3 inline-block text-xs text-violet-300">Create collection</Link></div>}</>;
}
