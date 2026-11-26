import { PublicShell } from "@/components/layout/public-shell";
import { ToolCard } from "@/components/marketplace/tool-card";
import { tools } from "@/data/marketplace";

export default function RecentlyAddedPage() {
  return <PublicShell><div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16"><span className="text-xs text-violet-400">Fresh discoveries</span><h1 className="mt-2 text-4xl font-semibold">Recently Launched</h1><p className="mt-3 text-sm text-zinc-500">New additions to the AI-MarketPlace demo catalog.</p><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.filter((tool) => tool.isNew).map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div></div></PublicShell>;
}
