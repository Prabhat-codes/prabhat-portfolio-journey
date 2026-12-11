"use client";

// Wraps a button/link so it leans toward the cursor and springs back,
// and bursts a few sparks on click. Desktop pointers only; inert on touch.
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";

function sparks(x: number, y: number) {
  const colors = ["#ff7a45", "#ff4f8b", "#a78bfa", "#ffd166"];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    const a = (Math.PI * 2 * i) / 12;
    const d = 28 + Math.random() * 30;
    s.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:5px;height:5px;border-radius:9px;background:${colors[i % 4]};pointer-events:none;z-index:400`;
    document.body.appendChild(s);
    s.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.3)`, opacity: 0 }], { duration: 600, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => s.remove();
  }
}

export default function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 }), sy = useSpring(y, { stiffness: 260, damping: 18 });
  return (
    <motion.span
      ref={ref}
      className="inline-block"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
      onClick={(e) => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) sparks(e.clientX, e.clientY); }}
    >
      {children}
    </motion.span>
  );
}
