"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";

export default function RegisterPage() {
  const [visible, setVisible] = useState(false);
  const [password, setPassword] = useState("");
  const strength = password.length > 12 ? 4 : password.length > 8 ? 3 : password.length > 4 ? 2 : password ? 1 : 0;
  return <AuthShell title="Create your account" subtitle="Start curating your AI workspace."><form className="space-y-4" onSubmit={(event) => event.preventDefault()}><button type="button" className="h-11 w-full rounded-lg border border-white/[0.09] text-sm hover:bg-white/[0.03]">Continue with Google</button><label className="block text-xs text-zinc-400">Name<input required placeholder="Alex Morgan" className="mt-2 h-11 w-full rounded-lg border border-white/[0.09] bg-[#141419] px-3 text-sm" /></label><label className="block text-xs text-zinc-400">Email<input required type="email" placeholder="you@example.com" className="mt-2 h-11 w-full rounded-lg border border-white/[0.09] bg-[#141419] px-3 text-sm" /></label><label className="block text-xs text-zinc-400">Password<span className="mt-2 flex h-11 items-center rounded-lg border border-white/[0.09] bg-[#141419] px-3"><input required value={password} onChange={(event) => setPassword(event.target.value)} type={visible ? "text" : "password"} placeholder="Create a password" className="h-full flex-1 bg-transparent text-sm" /><button type="button" onClick={() => setVisible(!visible)}>{visible ? <EyeOff className="size-4 text-zinc-500" /> : <Eye className="size-4 text-zinc-500" />}</button></span></label><div className="grid grid-cols-4 gap-1">{[1,2,3,4].map((item) => <span key={item} className={`h-1 rounded-full ${item <= strength ? "bg-violet-500" : "bg-white/[0.07]"}`} />)}</div><label className="flex gap-2 text-xs text-zinc-500"><input type="checkbox" className="mt-0.5 accent-violet-500" />I agree to the Terms and Privacy Policy.</label><button className="h-11 w-full rounded-lg bg-violet-600 text-sm font-medium hover:bg-violet-500">Create account</button><p className="text-center text-xs text-zinc-500">Already have an account? <Link href="/login" className="text-violet-300">Sign in</Link></p></form></AuthShell>;
}
