import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";

export default function ResetPasswordPage() {
  return <AuthShell title="Choose a new password" subtitle="Use a strong password you haven’t used elsewhere."><form className="space-y-4"><label className="block text-xs text-zinc-400">New password<input required type="password" className="mt-2 h-11 w-full rounded-lg border border-white/[0.09] bg-[#141419] px-3 text-sm" /></label><label className="block text-xs text-zinc-400">Confirm password<input required type="password" className="mt-2 h-11 w-full rounded-lg border border-white/[0.09] bg-[#141419] px-3 text-sm" /></label><button className="h-11 w-full rounded-lg bg-violet-600 text-sm font-medium">Update password</button></form><Link href="/login" className="mt-5 block text-center text-xs text-zinc-500">Back to sign in</Link></AuthShell>;
}
