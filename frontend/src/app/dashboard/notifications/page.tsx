"use client";

import { useState } from "react";

export default function NotificationsPage() {
  const [read, setRead] = useState(false);
  return <><div className="flex items-end justify-between"><div><h1 className="text-3xl font-semibold">Notifications</h1><p className="mt-2 text-sm text-zinc-500">Updates from your AI workspace.</p></div><button onClick={() => setRead(true)} className="text-xs text-violet-300">Mark all as read</button></div><div className="mt-8 space-y-3">{["Cursor was featured in the marketplace", "Your collection has a new recommendation", "A new AI Coding tool was added"].map((item, index) => <div key={item} className={`rounded-xl border p-4 ${read ? "border-white/[0.06]" : "border-violet-400/15 bg-violet-500/[0.04]"}`}><div className="flex items-center gap-3"><span className={`size-2 rounded-full ${read ? "bg-zinc-700" : "bg-violet-400"}`} /><div><p className="text-sm">{item}</p><p className="mt-1 text-xs text-zinc-600">{index + 1} hour{index ? "s" : ""} ago</p></div></div></div>)}</div></>;
}
