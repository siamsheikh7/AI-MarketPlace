"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { tools } from "@/data/marketplace";
import { useMarketplaceStore } from "@/lib/store";

export default function ComparePage() {
  const { compared, toggleCompare, clearCompare } = useMarketplaceStore();
  const selected = tools.filter((tool) => compared.includes(tool.slug));
  return <PublicShell><div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16"><div className="flex items-end justify-between"><div><span className="text-xs text-violet-400">Side by side</span><h1 className="mt-2 text-4xl font-semibold">Compare AI Tools</h1></div>{selected.length > 0 && <button onClick={clearCompare} className="text-xs text-zinc-500 hover:text-white">Clear comparison</button>}</div>{selected.length ? <div className="mt-9 overflow-x-auto rounded-xl border border-white/[0.07]"><table className="w-full min-w-[760px] border-collapse text-sm"><thead><tr className="border-b border-white/[0.07]"><th className="w-40 p-4 text-left text-xs text-zinc-500">Attribute</th>{selected.map((tool) => <th key={tool.slug} className="border-l border-white/[0.07] p-4 text-left"><div className="flex justify-between gap-3"><Link href={`/tools/${tool.slug}`} className="font-semibold">{tool.name}</Link><button onClick={() => toggleCompare(tool.slug)} className="text-zinc-600 hover:text-white"><X className="size-3.5" /></button></div></th>)}</tr></thead><tbody>{[
  ["Provider", selected.map((item) => item.provider)],
  ["Category", selected.map((item) => item.category)],
  ["Pricing", selected.map((item) => item.pricing)],
  ["Rating", selected.map((item) => `${item.rating} / 5`)],
  ["Features", selected.map((item) => item.features.join(", "))],
].map(([label, values]) => <tr key={label as string} className="border-t border-white/[0.07]"><td className="p-4 text-xs text-zinc-500">{label as string}</td>{(values as string[]).map((value, index) => <td key={index} className="border-l border-white/[0.07] p-4 text-zinc-300">{value}</td>)}</tr>)}</tbody></table></div> : <div className="mt-9 rounded-xl border border-dashed border-white/[0.09] py-20 text-center"><p className="text-sm text-zinc-400">No tools selected</p><Link href="/explore" className="mt-4 inline-block rounded-lg bg-violet-600 px-4 py-2.5 text-sm">Browse tools</Link></div>}</div></PublicShell>;
}
