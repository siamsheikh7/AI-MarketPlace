import Link from "next/link";
import { Sparkles } from "lucide-react";

const groups = [
  { title: "Marketplace", links: [["Explore", "/explore"], ["AI Agents", "/agents"], ["Categories", "/categories"], ["Trending", "/trending"]] },
  { title: "Resources", links: [["Help Center", "/help"], ["FAQ", "/faq"], ["Pricing", "/pricing"], ["Collections", "/collections"]] },
  { title: "Company", links: [["About", "/about"], ["Contact", "/contact"], ["Privacy", "/privacy"], ["Terms", "/terms"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0b0b0e]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg border border-violet-400/25 bg-violet-500/15"><Sparkles className="size-4 text-violet-300" /></span>
            <span className="font-semibold">AI-MarketPlace</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-500">A thoughtfully curated marketplace for discovering AI tools and intelligent agents.</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-sm font-medium">{group.title}</h3>
            <div className="space-y-3">
              {group.links.map(([label, href]) => <Link key={href} href={href} className="block text-sm text-zinc-500 transition hover:text-zinc-200">{label}</Link>)}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© 2026 AI-MarketPlace. All rights reserved.</span>
          <span>Demo marketplace data</span>
        </div>
      </div>
    </footer>
  );
}
