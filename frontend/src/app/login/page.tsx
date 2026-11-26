"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";

export default function LoginPage() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => { setLoading(false); setError("Demo mode: authentication requires a backend connection."); }, 700);
  }
  return <AuthShell title="Welcome back" subtitle="Sign in to your AI-MarketPlace account."><form onSubmit={submit} className="space-y-4"><button type="button" className="h-11 w-full rounded-lg border border-white/[0.09] text-sm hover:bg-white/[0.03]">Continue with Google</button><div className="flex items-center gap-3 text-xs text-zinc-600"><span className="h-px flex-1 bg-white/[0.06]" />or continue with email<span className="h-px flex-1 bg-white/[0.06]" /></div><label className="block text-xs text-zinc-400">Email<input required type="email" placeholder="you@example.com" className="mt-2 h-11 w-full rounded-lg border border-white/[0.09] bg-[#141419] px-3 text-sm" /></label><label className="block text-xs text-zinc-400"><span className="flex justify-between">Password<Link href="/forgot-password" className="text-violet-300">Forgot password?</Link></span><span className="mt-2 flex h-11 items-center rounded-lg border border-white/[0.09] bg-[#141419] px-3"><input required type={visible ? "text" : "password"} placeholder="Enter your password" className="h-full flex-1 bg-transparent text-sm" /><button type="button" onClick={() => setVisible(!visible)}>{visible ? <EyeOff className="size-4 text-zinc-500" /> : <Eye className="size-4 text-zinc-500" />}</button></span></label>{error && <p className="rounded-lg border border-amber-400/15 bg-amber-400/[0.06] px-3 py-2 text-xs text-amber-300">{error}</p>}<button disabled={loading} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-violet-600 text-sm font-medium hover:bg-violet-500">{loading && <LoaderCircle className="size-4 animate-spin" />}Sign in</button><p className="text-center text-xs text-zinc-500">New here? <Link href="/register" className="text-violet-300">Create an account</Link></p></form></AuthShell>;
}
