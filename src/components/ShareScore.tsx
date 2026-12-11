"use client";

// Share a game result: native share sheet on phones, clipboard elsewhere.
import { useState } from "react";
import { track } from "@vercel/analytics";

export default function ShareScore({ text, anchor, game }: { text: string; anchor: string; game: string }) {
  const [done, setDone] = useState(false);
  const share = async () => {
    const url = `${location.origin}/#${anchor}`;
    track("Score shared", { game });
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) { await navigator.share({ text, url }); return; }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {}
  };
  return (
    <button type="button" onClick={share} className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition hover:border-white/60">
      {done ? "Copied" : "Share my score"}
    </button>
  );
}
