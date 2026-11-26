"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return <PublicShell><div className="mx-auto max-w-4xl px-5 py-14 lg:px-8 lg:py-20"><span className="text-xs text-violet-400">Contact</span><h1 className="mt-3 text-4xl font-semibold">How can we help?</h1><p className="mt-3 text-sm text-zinc-500">Share feedback, partnership questions, or support requests.</p>{sent?<div className="mt-9 rounded-xl border border-green-400/15 bg-green-400/[0.05] p-6 text-sm text-green-300"><Check className="mb-3 size-5" />Demo message received. This form is not connected to a backend.</div>:<form onSubmit={(event)=>{event.preventDefault();setSent(true)}} className="mt-9 grid gap-4 sm:grid-cols-2"><label className="text-xs text-zinc-500">Name<input required className="mt-2 h-11 w-full rounded-lg border border-white/[0.08] bg-[#141419] px-3 text-sm text-zinc-200" /></label><label className="text-xs text-zinc-500">Email<input required type="email" className="mt-2 h-11 w-full rounded-lg border border-white/[0.08] bg-[#141419] px-3 text-sm text-zinc-200" /></label><label className="text-xs text-zinc-500 sm:col-span-2">Subject<select className="mt-2 h-11 w-full rounded-lg border border-white/[0.08] bg-[#141419] px-3 text-sm"><option>General question</option><option>Product submission</option><option>Partnership</option><option>Support</option></select></label><label className="text-xs text-zinc-500 sm:col-span-2">Message<textarea required rows={6} className="mt-2 w-full resize-none rounded-lg border border-white/[0.08] bg-[#141419] p-3 text-sm text-zinc-200" /></label><button className="h-11 rounded-lg bg-violet-600 text-sm font-medium sm:w-32">Send message</button></form>}</div></PublicShell>;
}
