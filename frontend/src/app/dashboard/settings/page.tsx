"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  return <><h1 className="text-3xl font-semibold">Settings</h1><p className="mt-2 text-sm text-zinc-500">Manage your profile and account preferences.</p><div className="mt-8 max-w-2xl space-y-6"><section className="rounded-xl border border-white/[0.07] bg-[#141419] p-5"><h2 className="font-medium">Profile</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-xs text-zinc-500">Name<input defaultValue="Alex Morgan" className="mt-2 h-10 w-full rounded-lg border border-white/[0.08] bg-[#191920] px-3 text-sm text-zinc-200" /></label><label className="text-xs text-zinc-500">Email<input defaultValue="alex@example.com" className="mt-2 h-10 w-full rounded-lg border border-white/[0.08] bg-[#191920] px-3 text-sm text-zinc-200" /></label></div></section><section className="rounded-xl border border-white/[0.07] bg-[#141419] p-5"><h2 className="font-medium">Appearance</h2><label className="mt-5 flex items-center justify-between text-sm text-zinc-400"><span>Dark interface</span><input type="checkbox" defaultChecked className="accent-violet-500" /></label></section><button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1800); }} className="h-10 rounded-lg bg-violet-600 px-4 text-sm">{saved ? "Saved" : "Save preferences"}</button></div></>;
}
