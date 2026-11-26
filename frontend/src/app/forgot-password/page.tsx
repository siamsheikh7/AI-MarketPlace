"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return <AuthShell title="Reset your password" subtitle="We’ll send a reset link to your email.">{sent ? <div className="rounded-xl border border-green-400/15 bg-green-400/[0.05] p-5 text-sm text-green-300"><Check className="mb-3 size-5" />Demo reset link prepared. Check your email in a real integration.</div> : <form onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label className="block text-xs text-zinc-400">Email<input required type="email" placeholder="you@example.com" className="mt-2 h-11 w-full rounded-lg border border-white/[0.09] bg-[#141419] px-3 text-sm" /></label><button className="mt-4 h-11 w-full rounded-lg bg-violet-600 text-sm font-medium">Send reset link</button></form>}<Link href="/login" className="mt-5 block text-center text-xs text-zinc-500 hover:text-white">Back to sign in</Link></AuthShell>;
}
