"use client";

// The route so far: a Figma-drawn map (laptop → bank → MBA → whiteboard)
// that draws itself left to right as it scrolls through the viewport.
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function JourneyMap() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 45%"] });
  const clip = useTransform(scrollYProgress, (p) => `inset(0 ${Math.max(0, 100 - p * 100)}% 0 0)`);
  const labels = [
    { t: "Code", x: "5%" },
    { t: "Wells Fargo", x: "36%" },
    { t: "XLRI", x: "68%" },
    { t: "Product", x: "93%" },
  ];
  return (
    <div ref={ref} className="mx-auto max-w-6xl px-5 pb-4 md:px-10" aria-label="The route so far: code, Wells Fargo, XLRI, product" role="img">
      <div className="relative">
        <motion.div style={{ clipPath: clip }} className="will-change-[clip-path]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/journey-map.svg" alt="" className="w-full" loading="lazy" />
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 -bottom-1 hidden md:block">
          {labels.map((l) => (
            <span key={l.t} className="absolute -translate-x-1/2 text-[11px] uppercase tracking-[0.25em] text-white/45" style={{ left: l.x }}>{l.t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
