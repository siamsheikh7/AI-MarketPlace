"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Boxes, Check, ChevronRight, Search, Sparkles, WandSparkles } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ToolCard } from "@/components/marketplace/tool-card";
import { agents, categories, tools } from "@/data/marketplace";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />
      <main>
        <section className="relative border-b border-white/[0.05]">
          <div className="ambient-grid absolute inset-0 opacity-50" />
          <div className="absolute left-1/2 top-[-180px] size-[520px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px] pulse-glow" />
          <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 text-center lg:px-8 lg:pb-28 lg:pt-28">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3 py-1.5 text-xs text-violet-200">
              <Sparkles className="size-3.5" />
              Curated intelligence, beautifully organized
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.55 }} className="mx-auto max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
              Discover the AI Tools <span className="text-zinc-500">That Move You Forward.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }} className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
              Explore powerful AI tools, intelligent agents, and next-generation solutions to transform the way you work.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mx-auto mt-9 max-w-2xl">
              <div className="surface-glow flex h-14 items-center rounded-xl border border-white/[0.10] bg-[#141419] p-1.5 shadow-2xl">
                <Search className="ml-3 size-4 shrink-0 text-zinc-500" />
                <input aria-label="Search AI tools" placeholder="Search tools, categories, or providers..." className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm placeholder:text-zinc-600" onFocus={() => window.dispatchEvent(new CustomEvent("open-search"))} />
                <button onClick={() => window.dispatchEvent(new CustomEvent("open-search"))} className="h-11 rounded-lg bg-violet-600 px-5 text-sm font-medium transition hover:bg-violet-500">Search</button>
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs">
                {["Writing", "Image generation", "Coding", "Research"].map((tag) => <Link key={tag} href={`/explore?search=${encodeURIComponent(tag)}`} className="rounded-full border border-white/[0.07] px-3 py-1.5 text-zinc-500 transition hover:border-violet-400/20 hover:text-zinc-300">{tag}</Link>)}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.32 }} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/explore" className="flex h-11 items-center gap-2 rounded-lg bg-violet-600 px-5 text-sm font-medium shadow-[0_12px_40px_rgba(139,92,246,.18)] transition hover:bg-violet-500">Explore AI Tools <ArrowRight className="size-4" /></Link>
              <Link href="/agents" className="flex h-11 items-center gap-2 rounded-lg border border-white/[0.09] bg-white/[0.025] px-5 text-sm font-medium transition hover:bg-white/[0.06]">Explore AI Agents <Bot className="size-4" /></Link>
            </motion.div>
          </div>
        </section>

        <section className="border-b border-white/[0.05]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/[0.06] px-5 lg:grid-cols-4 lg:px-8">
            {[["1,200+", "AI tools"], ["180+", "AI agents"], ["12", "Categories"], ["160+", "Providers"]].map(([value, label]) => (
              <div key={label} className="py-7 text-center lg:py-9"><div className="text-xl font-semibold">{value}</div><div className="mt-1 text-xs text-zinc-500">{label} <span className="text-zinc-700">(demo)</span></div></div>
            ))}
          </div>
        </section>

        <Section title="Featured AI Tools" description="Standout products selected for capability, quality, and momentum." link="/explore" linkLabel="Explore all">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.slice(0, 6).map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div>
        </Section>

        <Section title="Explore Categories" description="Find the right AI capability for every kind of work." link="/categories" linkLabel="View categories">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link key={category.slug} href={`/categories/${category.slug}`} className="group rounded-xl border border-white/[0.07] bg-[#141419] p-5 transition hover:-translate-y-1 hover:border-violet-400/20">
                <div className="mb-8 flex items-center justify-between"><span className="grid size-9 place-items-center rounded-lg bg-violet-500/10 text-violet-300"><Boxes className="size-4" /></span><ChevronRight className="size-4 text-zinc-700 transition group-hover:translate-x-1 group-hover:text-zinc-400" /></div>
                <h3 className="text-sm font-medium">{category.name}</h3><p className="mt-1 text-xs text-zinc-500">{category.count} demo tools</p>
              </Link>
            ))}
          </div>
        </Section>

        <Section title="Featured AI Agents" description="Specialized agents for focused, repeatable work." link="/agents" linkLabel="Explore agents">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {agents.slice(0, 6).map((agent) => (
              <Link key={agent.slug} href={`/agents/${agent.slug}`} className="group rounded-xl border border-white/[0.07] bg-[#141419] p-5 transition hover:-translate-y-1 hover:border-violet-400/20">
                <div className="mb-5 flex items-start justify-between"><span className="grid size-11 place-items-center rounded-xl border border-white/[0.08] text-sm font-bold" style={{ background: `${agent.color}18`, color: agent.color }}>{agent.icon}</span><ArrowRight className="size-4 text-zinc-700 transition group-hover:translate-x-1 group-hover:text-zinc-300" /></div>
                <h3 className="font-semibold">{agent.name}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">{agent.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{agent.capabilities.slice(0, 3).map((item) => <span key={item} className="rounded-md bg-white/[0.035] px-2 py-1 text-[10px] text-zinc-400">{item}</span>)}</div>
              </Link>
            ))}
          </div>
        </Section>

        <Section title="Trending now" description="Tools gaining momentum across the AI community." link="/trending" linkLabel="View trending">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{tools.filter((tool) => tool.trending).slice(0, 4).map((tool) => <ToolCard key={tool.slug} tool={tool} compact />)}</div>
        </Section>

        <Section title="Recently launched" description="Fresh additions from the frontier of AI." link="/recently-added" linkLabel="View launches">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{tools.filter((tool) => tool.isNew).map((tool) => <ToolCard key={tool.slug} tool={tool} compact />)}</div>
        </Section>

        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div><span className="text-xs font-medium uppercase tracking-[0.18em] text-violet-400">Built for discovery</span><h2 className="mt-4 max-w-md text-4xl font-semibold tracking-[-0.04em]">Everything you need to find what works.</h2></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Discover", "Explore thousands of curated AI solutions."],
                ["Compare", "Evaluate capabilities, pricing, and ratings."],
                ["Curate", "Save favorites and build collections."],
                ["Navigate", "Move between tools, categories, and agents."],
              ].map(([title, copy]) => <div key={title} className="flex gap-3 rounded-xl border border-white/[0.06] p-5"><span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-violet-500/10 text-violet-300"><Check className="size-3.5" /></span><div><h3 className="text-sm font-medium">{title}</h3><p className="mt-1 text-sm leading-6 text-zinc-500">{copy}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 lg:px-8">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-violet-400/15 bg-[#141419] px-6 py-14 text-center surface-glow lg:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(139,92,246,.22),transparent_55%)]" />
            <div className="relative"><WandSparkles className="mx-auto size-6 text-violet-300" /><h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Your Next Favorite AI Tool Is Waiting.</h2><p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-400">Start exploring a curated marketplace built to help you work smarter.</p><Link href="/explore" className="mt-7 inline-flex h-11 items-center gap-2 rounded-lg bg-violet-600 px-5 text-sm font-medium hover:bg-violet-500">Explore the marketplace <ArrowRight className="size-4" /></Link></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Section({ title, description, link, linkLabel, children }: { title: string; description: string; link: string; linkLabel: string; children: React.ReactNode }) {
  return <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20"><div className="mb-7 flex items-end justify-between gap-4"><div><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2><p className="mt-2 text-sm text-zinc-500">{description}</p></div><Link href={link} className="hidden items-center gap-1 text-sm text-zinc-400 transition hover:text-white sm:flex">{linkLabel}<ArrowRight className="size-3.5" /></Link></div>{children}</section>;
}
