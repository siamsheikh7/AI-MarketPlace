"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft, X } from "lucide-react";
import { tools } from "@/data/marketplace";

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = tools.filter((tool) => `${tool.name} ${tool.description} ${tool.category} ${tool.provider}`.toLowerCase().includes(query.toLowerCase())).slice(0, 6);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!open) window.dispatchEvent(new CustomEvent("open-search"));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 80);
  }, [open]);

  function navigateToTool() {
    if (!results[selected]) return;
    const slug = results[selected].slug;
    onClose();
    router.push(`/tools/${slug}`);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={onClose}>
          <motion.div initial={{ opacity: 0, y: -12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} onMouseDown={(event) => event.stopPropagation()} className="w-full max-w-xl overflow-hidden rounded-xl border border-white/[0.10] bg-[#141419] shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Search className="size-4 text-zinc-500" />
              <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setSelected(0); }} onKeyDown={(event) => {
                if (event.key === "Escape") onClose();
                if (event.key === "ArrowDown") { event.preventDefault(); setSelected((value) => Math.min(value + 1, results.length - 1)); }
                if (event.key === "ArrowUp") { event.preventDefault(); setSelected((value) => Math.max(value - 1, 0)); }
                if (event.key === "Enter") navigateToTool();
              }} placeholder="Search tools, categories, providers..." className="h-14 flex-1 bg-transparent text-sm text-white placeholder:text-zinc-600" />
              <button onClick={onClose} className="grid size-7 place-items-center rounded-md text-zinc-500 hover:bg-white/[0.05] hover:text-white" aria-label="Close search"><X className="size-4" /></button>
            </div>
            <div className="max-h-96 p-2">
              {results.length ? results.map((tool, index) => (
                <button key={tool.slug} onMouseEnter={() => setSelected(index)} onClick={() => { onClose(); router.push(`/tools/${tool.slug}`); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left ${selected === index ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"}`}>
                  <span className="grid size-9 place-items-center rounded-lg text-sm font-semibold" style={{ background: `${tool.color}22`, color: tool.color }}>{tool.icon}</span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{tool.name}</span><span className="block truncate text-xs text-zinc-500">{tool.provider} · {tool.category}</span></span>
                  {selected === index && <CornerDownLeft className="size-3.5 text-zinc-600" />}
                </button>
              )) : <div className="px-4 py-10 text-center text-sm text-zinc-500">No matching tools found.</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
