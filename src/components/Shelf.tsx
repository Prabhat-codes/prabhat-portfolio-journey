"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Achievement } from "@/content/types";

export default function Shelf({ items }: { items: Achievement[] }) {
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? items : items.filter((i) => i.category === cat);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`relative rounded-full px-4 py-2 text-sm transition ${cat === c ? "text-black" : "text-white/70 hover:text-white"}`}
          >
            {cat === c && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 500, damping: 35 }} />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <motion.ul layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((a) => (
            <motion.li
              layout
              key={a.title}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-[#ff7a45]/30 to-[#ff4f8b]/0 blur-2xl transition-opacity group-hover:opacity-100 md:opacity-0" />
              <div className="flex items-center justify-between text-xs text-white/45">
                <span className="uppercase tracking-[0.18em]">{a.category}</span>
                <span>{a.year}</span>
              </div>
              <p className="mt-6 text-xl font-semibold leading-snug">{a.title}</p>
              <p className="mt-2 text-sm text-white/55">{a.detail}</p>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
