import Link from "next/link";
import { Sparkles } from "lucide-react";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <div className="relative hidden overflow-hidden border-r border-white/[0.06] bg-[#0e0e12] p-10 lg:block">
        <div className="absolute inset-0 ambient-grid opacity-40" />
        <div className="absolute bottom-[-180px] left-[-120px] size-[460px] rounded-full bg-violet-600/15 blur-[100px]" />
        <Link href="/" className="relative flex items-center gap-2.5"><span className="grid size-8 place-items-center rounded-lg border border-violet-400/25 bg-violet-500/15"><Sparkles className="size-4 text-violet-300" /></span><span className="font-semibold">AI-MarketPlace</span></Link>
        <div className="absolute bottom-14 left-10 right-10"><blockquote className="max-w-lg text-3xl font-semibold leading-tight tracking-tight">Find the AI tools that move your ideas forward.</blockquote><p className="mt-4 text-sm text-zinc-500">One curated place for discovery, comparison, and everyday momentum.</p></div>
      </div>
      <main className="flex items-center justify-center px-5 py-12"><div className="w-full max-w-sm"><Link href="/" className="mb-10 flex items-center gap-2.5 lg:hidden"><span className="grid size-8 place-items-center rounded-lg border border-violet-400/25 bg-violet-500/15"><Sparkles className="size-4 text-violet-300" /></span><span className="font-semibold">AI-MarketPlace</span></Link><h1 className="text-3xl font-semibold tracking-tight">{title}</h1><p className="mt-2 text-sm text-zinc-500">{subtitle}</p><div className="mt-8">{children}</div></div></main>
    </div>
  );
}
