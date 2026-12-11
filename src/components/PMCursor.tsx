"use client";

// Click empty space to cycle through a PM's tools as cursors.
// Each one leaves a faint trail that fades in about a second:
//   dot (default) · pen (ink line) · highlighter (soft marker stroke)
//   sticky note (tiny notes) · magnifier (insight rings)
// The trail canvas only animates while something is fading, so idle cost is zero.
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";

const MODES = ["dot", "pen", "highlighter", "sticky", "magnifier"] as const;
type Mode = (typeof MODES)[number];
const NAMES: Record<Mode, string> = { dot: "Pointer", pen: "Pen: sketch the flow", highlighter: "Highlighter: mark the insight", sticky: "Sticky notes: map the ideas", magnifier: "Magnifier: user research" };

type P = { x: number; y: number; px: number; py: number; t: number; life: number; kind: Mode; r: number };

function Glyph({ mode }: { mode: Mode }) {
  const s = { stroke: "#fff", strokeWidth: 1.6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (mode === "pen") return <svg width="26" height="26" viewBox="0 0 26 26" style={{ transform: "translate(1px,-23px)" }}><path d="M3 23l2-6L18 4l4 4L9 21z" {...s} fill="#ff7a45" /><path d="M15 7l4 4" {...s} /></svg>;
  if (mode === "highlighter") return <svg width="26" height="26" viewBox="0 0 26 26" style={{ transform: "translate(1px,-23px)" }}><path d="M4 22l3-1 13-13-3-3L4 18z" {...s} fill="#ff4f8b" /><path d="M3 23h7" {...s} /></svg>;
  if (mode === "sticky") return <svg width="24" height="24" viewBox="0 0 24 24" style={{ transform: "translate(-12px,-12px) rotate(-6deg)" }}><path d="M3 3h18v12l-6 6H3z" fill="#ffd166" stroke="#1f1828" strokeWidth="1.2" /><path d="M15 21v-6h6" fill="#e9b949" stroke="#1f1828" strokeWidth="1.2" /></svg>;
  if (mode === "magnifier") return <svg width="30" height="30" viewBox="0 0 30 30" style={{ transform: "translate(-11px,-11px)" }}><circle cx="11" cy="11" r="8" {...s} fill="rgba(255,255,255,.12)" /><path d="M17 17l9 9" {...s} strokeWidth="2.6" /></svg>;
  return null;
}

export default function PMCursor() {
  const [on, setOn] = useState(false);
  const [mode, setMode] = useState<Mode>("dot");
  const [hover, setHover] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const modeRef = useRef<Mode>("dot");
  const canvas = useRef<HTMLCanvasElement>(null);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 40 }), sy = useSpring(y, { stiffness: 600, damping: 40 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    document.documentElement.classList.add("cursor-none-desktop");
    const saved = sessionStorage.getItem("pm-cursor") as Mode | null;
    if (saved && MODES.includes(saved)) { setMode(saved); modeRef.current = saved; }

    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const parts: P[] = [];
    let raf = 0, lx = -1, ly = -1, acc = 0;

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        const k = 1 - (now - p.t) / p.life;
        if (k <= 0) { parts.splice(i, 1); continue; }
        if (p.kind === "pen") {
          ctx.strokeStyle = `rgba(255,122,69,${0.55 * k})`; ctx.lineWidth = 1.8; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
        } else if (p.kind === "highlighter") {
          ctx.strokeStyle = `rgba(255,79,139,${0.22 * k})`; ctx.lineWidth = 14; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
        } else if (p.kind === "sticky") {
          ctx.save(); ctx.translate(p.x, p.y + (1 - k) * 10); ctx.rotate(p.r);
          ctx.fillStyle = `rgba(255,209,102,${0.5 * k})`; ctx.fillRect(-5, -5, 10, 10); ctx.restore();
        } else if (p.kind === "magnifier") {
          ctx.strokeStyle = `rgba(167,139,250,${0.45 * k})`; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(p.x, p.y, 6 + (1 - k) * 22, 0, Math.PI * 2); ctx.stroke();
        }
      }
      raf = parts.length ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      setHover(!!(e.target as HTMLElement).closest("a, button, summary, input, [role=button]"));
      const m = modeRef.current;
      if (lx < 0) { lx = e.clientX; ly = e.clientY; return; }
      const d = Math.hypot(e.clientX - lx, e.clientY - ly);
      if (d > 90) { lx = e.clientX; ly = e.clientY; return; }
      const now = performance.now();
      if (m === "pen" || m === "highlighter") {
        if (d > 2) { parts.push({ x: e.clientX, y: e.clientY, px: lx, py: ly, t: now, life: m === "pen" ? 900 : 1100, kind: m, r: 0 }); kick(); }
      } else if (m === "sticky" || m === "magnifier") {
        acc += d;
        const gap = m === "sticky" ? 46 : 70;
        if (acc > gap) { acc = 0; parts.push({ x: e.clientX, y: e.clientY, px: 0, py: 0, t: now, life: m === "sticky" ? 1300 : 1000, kind: m, r: (Math.random() - 0.5) * 0.6 }); kick(); }
      }
      lx = e.clientX; ly = e.clientY;
    };
    let tt: ReturnType<typeof setTimeout>;
    const click = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, summary, input, textarea, select, label, [role=button], [role=dialog]")) return;
      if (window.getSelection()?.toString()) return;
      const next = MODES[(MODES.indexOf(modeRef.current) + 1) % MODES.length];
      modeRef.current = next; setMode(next); sessionStorage.setItem("pm-cursor", next);
      setToast(NAMES[next]); clearTimeout(tt); tt = setTimeout(() => setToast(null), 1400);
      track("Cursor changed", { cursor: next });
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("click", click);
    window.addEventListener("resize", size);
    return () => {
      window.removeEventListener("pointermove", move); window.removeEventListener("click", click); window.removeEventListener("resize", size);
      cancelAnimationFrame(raf); clearTimeout(tt);
      document.documentElement.classList.remove("cursor-none-desktop");
    };
  }, [x, y]);

  if (!on) return <canvas ref={canvas} hidden />;
  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[240] h-full w-full" />
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[250]" style={{ x: sx, y: sy }}>
        {mode === "dot" ? (
          <motion.div
            className="rounded-full bg-white mix-blend-difference"
            style={{ translateX: "-50%", translateY: "-50%" }}
            animate={{ width: hover ? 56 : 12, height: hover ? 56 : 12 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
          />
        ) : (
          <motion.div animate={{ scale: hover ? 1.25 : 1 }} style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,.35))" }}>
            <Glyph mode={mode} />
          </motion.div>
        )}
        <AnimatePresence>
          {toast && (
            <motion.span
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="absolute left-5 top-4 whitespace-nowrap rounded-full bg-black/80 px-2.5 py-1 text-[11px] text-white"
            >
              {toast}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
