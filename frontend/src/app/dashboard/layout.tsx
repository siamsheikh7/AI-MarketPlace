"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bell, ChevronLeft, FolderHeart, Heart, LayoutDashboard, Menu, Settings, Star, History, Sparkles } from "lucide-react";

const items = [
  ["Overview", "/dashboard", LayoutDashboard],
  ["Favorites", "/dashboard/favorites", Heart],
  ["Recently viewed", "/dashboard/recently-viewed", History],
  ["Collections", "/dashboard/collections", FolderHeart],
  ["Reviews", "/dashboard/reviews", Star],
  ["Settings", "/dashboard/settings", Settings],
  ["Notifications", "/dashboard/notifications", Bell],
] as const;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  return <div className="min-h-screen bg-[#09090b]"><header className="fixed left-0 right-0 top-0 z-30 flex h-16 items-center border-b border-white/[0.06] bg-[#09090b]/90 px-4 backdrop-blur-xl md:left-auto md:w-[calc(100%-220px)]"><button onClick={() => setMobile(true)} className="grid size-9 place-items-center md:hidden"><Menu className="size-5" /></button><Link href="/" className="ml-2 flex items-center gap-2 md:hidden"><Sparkles className="size-4 text-violet-300" /><span className="text-sm font-semibold">AI-MarketPlace</span></Link><div className="ml-auto flex items-center gap-2"><Link href="/dashboard/notifications" className="relative grid size-9 place-items-center rounded-lg border border-white/[0.07]"><Bell className="size-4 text-zinc-400" /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-violet-400" /></Link><span className="grid size-9 place-items-center rounded-full bg-violet-500/15 text-xs font-semibold text-violet-300">AM</span></div></header>
  <aside className={`${mobile ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-40 flex w-[220px] flex-col border-r border-white/[0.06] bg-[#0e0e12] transition-transform md:translate-x-0 ${collapsed ? "md:w-[76px]" : ""}`}><div className="flex h-16 items-center justify-between px-4"><Link href="/" className="flex items-center gap-2"><span className="grid size-8 shrink-0 place-items-center rounded-lg border border-violet-400/20 bg-violet-500/10"><Sparkles className="size-4 text-violet-300" /></span>{!collapsed && <span className="text-sm font-semibold">AI-MarketPlace</span>}</Link></div><nav className="flex-1 space-y-1 px-3 pt-4">{items.map(([label, href, Icon]) => <Link key={href} href={href} onClick={() => setMobile(false)} title={collapsed ? label : undefined} className={`flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition ${pathname === href ? "bg-violet-500/12 text-violet-300" : "text-zinc-500 hover:bg-white/[0.03] hover:text-zinc-200"} ${collapsed ? "justify-center" : ""}`}><Icon className="size-4 shrink-0" />{!collapsed && label}</Link>)}</nav><button onClick={() => setCollapsed(!collapsed)} className="mb-4 hidden h-9 items-center justify-center border-t border-white/[0.06] pt-4 text-zinc-600 md:flex"><ChevronLeft className={`size-4 transition ${collapsed ? "rotate-180" : ""}`} /></button></aside>{mobile && <button onClick={() => setMobile(false)} className="fixed inset-0 z-30 bg-black/60 md:hidden" aria-label="Close sidebar" />}<main className={`pt-16 transition-all md:ml-[220px] ${collapsed ? "md:ml-[76px]" : ""}`}><div className="mx-auto max-w-6xl px-5 py-8 lg:px-8">{children}</div></main></div>;
}
