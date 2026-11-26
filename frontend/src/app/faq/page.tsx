"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";

const faqs=[
["What is AI-MarketPlace?","AI-MarketPlace is a premium discovery frontend for exploring AI tools and agents."],
["Is this data live?","The current catalog uses clearly labeled demo data and can be connected to a backend later."],
["Can I save tools?","Yes. Favorites and collections are stored in your browser using localStorage."],
["How does comparison work?","Select tools from cards or details pages, then open the Compare page."],
["Are payments connected?","No. The pricing page is illustrative and does not process payments."],
];

export default function FAQPage(){
 const [open,setOpen]=useState<number|null>(0);
 return <PublicShell><div className="mx-auto max-w-3xl px-5 py-14 lg:px-8 lg:py-20"><span className="text-xs text-violet-400">FAQ</span><h1 className="mt-3 text-4xl font-semibold">Frequently asked questions</h1><div className="mt-8 divide-y divide-white/[0.07] rounded-xl border border-white/[0.07] px-5">{faqs.map(([q,a],index)=><div key={q}><button onClick={()=>setOpen(open===index?null:index)} className="flex w-full items-center justify-between py-5 text-left text-sm font-medium"><span>{q}</span><ChevronDown className={`size-4 text-zinc-500 transition ${open===index?"rotate-180":""}`} /></button>{open===index&&<p className="pb-5 text-sm leading-6 text-zinc-500">{a}</p>}</div>)}</div></div></PublicShell>;
}
