"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "@/components/Icon";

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

/* ── Phone vs laptop ─────────────────────────────────── */
function useIsDesktop() {
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desk;
}

/* ── Journey: pinned sideways scroll on laptop, swipeable row on phone ── */
export type Stop = { year: string; place: string; title: string; body: string; color: string; icon: string };


const stopSlug = (s: Stop) => "stop-" + s.place.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Index of the stop named in the URL hash (#stop-xlri-jamshedpur), or -1. */
function hashStop(stops: Stop[]) {
  if (typeof location === "undefined" || !location.hash.startsWith("#stop-")) return -1;
  return stops.findIndex((s) => stopSlug(s) === location.hash.slice(1));
}

function CopyStopLink({ s }: { s: Stop }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(`${location.origin}/#${stopSlug(s)}`);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
      className="mt-4 inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 transition hover:text-white"
    >
      {done ? "Link copied" : "Copy link to this stop"}
    </button>
  );
}

function StopCard({ s, i }: { s: Stop; i: number }) {
  return (
    <article
      data-stop={stopSlug(s)}
      className="on-dark relative flex h-[440px] w-[80vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[28px] p-7 sm:w-[400px] md:h-[60vh] md:min-h-[420px] md:w-[460px] md:p-10"
      style={{ background: `linear-gradient(160deg, ${s.color}, #120f1d 78%)` }}
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">Stop {String(i + 1).padStart(2, "0")}</span>
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15 md:h-16 md:w-16">
          <Icon name={s.icon} size={30} />
        </span>
      </div>
      <div>
        <p className="font-serif-i text-6xl leading-none text-white/90 md:text-8xl">{s.year}</p>
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/60">{s.place}</p>
        <h3 className="mt-2 text-2xl font-semibold leading-tight md:text-3xl">{s.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/70">{s.body}</p>
        {s.place.startsWith("Your company") ? (
          <a href="#contact" className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:scale-105">
            Make this stop yours →
          </a>
        ) : (
          <CopyStopLink s={s} />
        )}
      </div>
    </article>
  );
}

export function Journey({ stops }: { stops: Stop[] }) {
  const desk = useIsDesktop();
  return desk ? <JourneyPinned stops={stops} /> : <JourneySwipe stops={stops} />;
}

function JourneySwipe({ stops }: { stops: Stop[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const onScroll = () => {
    const el = row.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const w = card ? card.offsetWidth + 16 : el.clientWidth;
    setActive(Math.min(stops.length - 1, Math.round(el.scrollLeft / w)));
  };
  const go = (i: number) => {
    const el = row.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  };
  useEffect(() => {
    const i = hashStop(stops);
    if (i < 0) return;
    const t = setTimeout(() => {
      row.current?.closest("section")?.scrollIntoView({ block: "start" });
      go(i);
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <section className="py-16">
      <div className="mb-6 flex items-end justify-between px-5">
        <h2 className="font-serif-i text-5xl leading-none">The route so far</h2>
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">Swipe →</p>
      </div>
      <div
        ref={row}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2"
        style={{ scrollPaddingInline: "20px" }}
      >
        {stops.map((s, i) => <StopCard key={s.year + s.place} s={s} i={i} />)}
      </div>
      <div className="mt-3 flex justify-center" role="tablist" aria-label="Journey stops">
        {stops.map((s, i) => (
          <button
            key={s.place}
            onClick={() => go(i)}
            aria-label={`Go to ${s.year} ${s.place}`}
            className="flex h-11 items-center justify-center px-[7px]"
          >
            <span className={`block h-2 rounded-full transition-all ${i === active ? "w-6 bg-[var(--accent)]" : "w-2 bg-white/25"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}

function JourneyPinned({ stops }: { stops: Stop[] }) {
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

  // Left/right arrows step one stop at a time while the pinned journey fills the screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const t = e.target;
      if ((t instanceof Element && t.closest("input, textarea, select, [contenteditable]")) || !ref.current || !dist) return;
      const r = ref.current.getBoundingClientRect();
      if (r.top > 1 || r.bottom < window.innerHeight - 1) return;
      e.preventDefault();
      const step = dist / Math.max(1, stops.length - 1);
      const now = Math.round(-r.top / step);
      const next = Math.min(stops.length - 1, Math.max(0, now + (e.key === "ArrowRight" ? 1 : -1)));
      window.scrollTo({ top: r.top + window.scrollY + next * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dist, stops.length]);

  useEffect(() => {
    const i = hashStop(stops);
    if (i < 0 || !dist || !ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + dist * (i / Math.max(1, stops.length - 1)), behavior: "instant" });
  }, [dist, stops]);

  return (
    <div ref={ref} className="relative" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-12 flex w-full max-w-7xl items-end justify-between px-10">
          <h2 className="font-serif-i text-7xl leading-none">The route so far</h2>
          <p className="max-w-xs text-sm text-white/50">Keep scrolling (or use ← →). Each stop changed what I wanted to build next.</p>
        </div>
        <motion.div ref={track} style={{ x }} className="flex gap-8 pl-10 pr-[20vw]">
          {stops.map((s, i) => <StopCard key={s.year + s.place} s={s} i={i} />)}
        </motion.div>
        <div className="mx-auto mt-10 h-[2px] w-[min(90%,1100px)] overflow-hidden rounded bg-white/10">
          <motion.div style={{ width: bar }} className="h-full bg-gradient-to-r from-[#ff7a45] to-[#ff4f8b]" />
        </div>
      </div>
    </div>
  );
}

/* ── Stacking sticky cards (laptop only; plain list on phone) ── */
export function StackCard({ children, index, total }: { children: ReactNode; index: number; total: number }) {
  const desk = useIsDesktop();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (total - index) * 0.04]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.5]);
  if (!desk) {
    return <div ref={ref} className="px-4 py-3">{children}</div>;
  }
  return (
    <div ref={ref} className="sticky h-[100svh]" style={{ top: 0 }}>
      <div className="flex h-full items-center justify-center px-10" style={{ paddingTop: `${index * 18}px` }}>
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
        <p className="bg-gradient-to-b from-white to-white/30 bg-clip-text pb-[0.14em] text-[26vw] font-bold leading-[0.85] tracking-[-0.06em] text-transparent md:text-[18vw]">{value}</p>
        <p className="font-serif-i mt-4 text-3xl md:text-5xl">{label}</p>
        {detail && <p className="mt-3 text-sm uppercase tracking-[0.2em] text-white/45">{detail}</p>}
      </motion.div>
    </div>
  );
}

/* ── Background colour that shifts as you scroll ──────── */
// Two fixed layers cross-fade with scroll. Only opacity changes, so the
// browser never re-renders React or repaints a giant gradient per frame.
export function ScrollHue() {
  const { scrollYProgress } = useScroll();
  const late = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" style={{ background: "var(--bg)" }}>
      <div className="hue-a absolute inset-0" style={{ background: "radial-gradient(1200px 800px at 80% 0%, hsla(260,80%,40%,.22), transparent 60%), radial-gradient(900px 700px at 0% 100%, hsla(320,90%,55%,.14), transparent 60%)" }} />
      <motion.div className="absolute inset-0 will-change-[opacity]" style={{ opacity: late, background: "radial-gradient(1200px 800px at 80% 0%, hsla(340,80%,40%,.22), transparent 60%), radial-gradient(900px 700px at 0% 100%, hsla(40,90%,55%,.14), transparent 60%)" }} />
    </div>
  );
}

/* ── Hero blob that follows the cursor ────────────────── */
// Moves with transforms driven by motion values (no React state per move).
export function CursorBlob() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 30, damping: 20 });
  const sy = useSpring(y, { stiffness: 30, damping: 20 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      x.set(e.clientX - window.innerWidth / 2);
      y.set(e.clientY - window.innerHeight * 0.4);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      className="cursor-blob pointer-events-none absolute left-1/2 top-[40%] h-[60vmax] w-[60vmax] rounded-full opacity-60 blur-[90px] will-change-transform"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%", background: "conic-gradient(from 90deg, #ff7a45, #ff4f8b, #7b5cff, #ff7a45)" }}
    />
  );
}
