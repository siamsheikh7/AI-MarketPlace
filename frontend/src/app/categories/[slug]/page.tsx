"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { ToolCard } from "@/components/marketplace/tool-card";
import { categories, tools } from "@/data/marketplace";

export default function CategoryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const [slug, setSlug] = useState("");
  useEffect(() => { params.then((value) => setSlug(value.slug)); }, [params]);
  const category = categories.find((item) => item.slug === slug) || categories[0];
  const matching = tools.filter((tool) => tool.category.toLowerCase().includes(category.name.replace("AI ", "").toLowerCase()) || category.slug === "coding" && tool.category === "AI Coding" || category.slug === "productivity" && tool.category === "AI Productivity" || category.slug === "chatbots" && tool.category === "AI Chatbots");
  return <PublicShell><div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14"><Link href="/categories" className="mb-8 flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft className="size-4" /> All categories</Link><h1 className="text-4xl font-semibold">{category.name}</h1><p className="mt-3 max-w-xl text-sm text-zinc-500">{category.description}</p><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{(matching.length ? matching : tools).slice(0, 6).map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div></div></PublicShell>;
}
