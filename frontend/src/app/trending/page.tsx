import { PublicShell } from "@/components/layout/public-shell";
import { ToolCard } from "@/components/marketplace/tool-card";
import { tools } from "@/data/marketplace";

export default function TrendingPage() {
  return <PublicShell><div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16"><span className="text-xs text-violet-400">Marketplace pulse</span><h1 className="mt-2 text-4xl font-semibold">Trending AI Tools</h1><p className="mt-3 text-sm text-zinc-500">Tools gaining momentum across the community.</p><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.filter((tool) => tool.trending).map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div></div></PublicShell>;
}
