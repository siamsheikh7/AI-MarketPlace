import { PublicShell } from "@/components/layout/public-shell";

export default function AboutPage() {
  return <PublicShell><div className="mx-auto max-w-5xl px-5 py-16 lg:px-8 lg:py-24"><span className="text-xs text-violet-400">About AI-MarketPlace</span><h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-tight tracking-tight">A clearer way to discover the future of work.</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">AI-MarketPlace is a curated discovery experience for understanding AI tools, comparing capabilities, and building a personal technology stack.</p><div className="mt-14 grid gap-4 sm:grid-cols-3">{[["Curated","Quality-led discovery"],["Independent","Clear, practical context"],["Human","Organized around real workflows"]].map(([title,copy])=><div key={title} className="rounded-xl border border-white/[0.07] p-5"><h2 className="font-semibold">{title}</h2><p className="mt-2 text-sm text-zinc-500">{copy}</p></div>)}</div></div></PublicShell>;
}
