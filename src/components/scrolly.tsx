"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ── Words light up as you scroll ─────────────────────── */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  );
}

/* ── Horizontal journey (pinned on desktop) ───────────── */
export type Stop = { year: string; place: string; title: string; body: string; color: string; emoji: string };

export function Journey({ stops }: { stops: Stop[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div ref={ref} className="relative" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-8 flex w-full max-w-7xl items-end justify-between px-5 md:mb-12 md:px-10">
          <h2 className="font-serif-i text-5xl leading-none md:text-7xl">The route so far</h2>
          <p className="hidden max-w-xs text-sm text-white/50 md:block">Keep scrolling. Each stop changed what I wanted to build next.</p>
        </div>
        <motion.div ref={track} style={{ x }} className="flex gap-5 pl-5 pr-[20vw] md:gap-8 md:pl-10">
          {stops.map((s, i) => (
            <article
              key={s.year + s.place}
              className="relative flex h-[58vh] min-h-[420px] w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-[28px] p-7 sm:w-[420px] md:h-[60vh] md:w-[480px] md:p-10"
              style={{ background: `linear-gradient(160deg, ${s.color}, #120f1d 78%)` }}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">Stop {String(i + 1).padStart(2, "0")}</span>
                <span className="text-4xl md:text-5xl">{s.emoji}</span>
              </div>
              <div>
                <p className="font-serif-i text-7xl leading-none text-white/90 md:text-8xl">{s.year}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/60">{s.place}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight md:text-3xl">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">{s.body}</p>
              </div>
            </article>
          ))}
        </motion.div>
        <div className="mx-auto mt-10 h-[2px] w-[min(90%,1100px)] overflow-hidden rounded bg-white/10">
          <motion.div style={{ width: bar }} className="h-full bg-gradient-to-r from-[#ff7a45] to-[#ff4f8b]" />
        </div>
      </div>
    </div>
  );
}

/* ── Stacking sticky cards ────────────────────────────── */
export function StackCard({ children, index, total }: { children: ReactNode; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (total - index) * 0.04]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.5]);
  return (
    <div ref={ref} className="sticky h-[100svh]" style={{ top: 0 }}>
      <div className="flex h-full items-center justify-center px-4 md:px-10" style={{ paddingTop: `${index * 18}px` }}>
        <motion.div style={{ scale }} className="relative w-full max-w-6xl origin-top">
          {children}
          <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-[32px] bg-black" />
        </motion.div>
      </div>
    </div>
  );
}

/* ── Giant stat that scales in ────────────────────────── */
export function BigStat({ value, label, detail }: { value: string; label: string; detail?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.6, 1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.75, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  return (
    <div ref={ref} className="flex min-h-[80svh] items-center justify-center px-5">
      <motion.div style={{ scale, opacity, y }} className="text-center">
        <p className="bg-gradient-to-b from-white to-white/30 bg-clip-text text-[26vw] font-bold leading-[0.85] tracking-[-0.06em] text-transparent md:text-[18vw]">{value}</p>
        <p className="font-serif-i mt-4 text-3xl md:text-5xl">{label}</p>
        {detail && <p className="mt-3 text-sm uppercase tracking-[0.2em] text-white/45">{detail}</p>}
      </motion.div>
    </div>
  );
}

/* ── Background colour that shifts as you scroll ──────── */
export function ScrollHue() {
  const { scrollYProgress } = useScroll();
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(v));
  const hue = 260 + p * 80;
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 transition-colors duration-300"
      style={{ background: `radial-gradient(1200px 800px at 80% 0%, hsla(${hue},80%,40%,.22), transparent 60%), radial-gradient(900px 700px at 0% 100%, hsla(${hue + 60},90%,55%,.14), transparent 60%), #0c0a14` }}
    />
  );
}

/* ── Hero blob that follows the cursor ────────────────── */
export function CursorBlob() {
  const [pos, setPos] = useState({ x: 50, y: 40 });
  useEffect(() => {
    const on = (e: PointerEvent) => setPos({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, []);
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute h-[60vmax] w-[60vmax] rounded-full opacity-60 blur-[90px]"
      animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      transition={{ type: "spring", stiffness: 30, damping: 20 }}
      style={{ translateX: "-50%", translateY: "-50%", background: "conic-gradient(from 90deg, #ff7a45, #ff4f8b, #7b5cff, #ff7a45)" }}
    />
  );
}
