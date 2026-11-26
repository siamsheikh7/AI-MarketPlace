"use client";

import Link from "next/link";
import { Boxes, ChevronRight } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { categories } from "@/data/marketplace";

export default function CategoriesPage() {
  return <PublicShell><div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16"><div className="mb-9"><span className="text-xs text-violet-400">Browse</span><h1 className="mt-2 text-4xl font-semibold tracking-tight">Explore categories</h1><p className="mt-3 text-sm text-zinc-500">Find AI solutions organized around your goals and workflows.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <Link key={category.slug} href={`/categories/${category.slug}`} className="group rounded-xl border border-white/[0.07] bg-[#141419] p-5 transition hover:-translate-y-1 hover:border-violet-400/20"><div className="mb-8 flex justify-between"><span className="grid size-10 place-items-center rounded-lg bg-violet-500/10 text-violet-300"><Boxes className="size-4" /></span><ChevronRight className="size-4 text-zinc-700 transition group-hover:translate-x-1 group-hover:text-zinc-400" /></div><h2 className="font-semibold">{category.name}</h2><p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">{category.description}</p><p className="mt-5 text-xs text-zinc-600">{category.count} demo tools</p></Link>)}</div></div></PublicShell>;
}
