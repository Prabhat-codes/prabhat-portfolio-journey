"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** Intro loader: counts to 100 once per session, then lifts like a curtain. */
export function Preloader() {
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (sessionStorage.getItem("seen-intro")) return;
    setShow(true);
    let v = 0;
    const finish = () => { sessionStorage.setItem("seen-intro", "1"); setShow(false); };
    const id = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 9));
      setN(v);
      if (v >= 100) { clearInterval(id); setTimeout(finish, 350); }
    }, 55);
    const safety = setTimeout(finish, 4500); // never trap the visitor behind the loader
    return () => { clearInterval(id); clearTimeout(safety); };
  }, []);
  const words = ["Engineer", "Builder", "Storyteller", "Product Manager"];
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col justify-between bg-[var(--bg)] p-6 md:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="font-serif-i text-2xl">P.N.</p>
          <div className="h-[1.2em] overflow-hidden text-4xl font-bold tracking-tight md:text-6xl">
            <motion.div animate={{ y: `-${Math.min(3, Math.floor(n / 26)) * 1.2}em` }} transition={{ type: "spring", stiffness: 200, damping: 24 }}>
              {words.map((w) => <p key={w} className="h-[1.2em]">{w}<span className="text-[#ff7a45]">.</span></p>)}
            </motion.div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-sm text-white/50">Loading the story</p>
            <p className="font-serif-i text-[22vw] leading-[0.8] tabular-nums md:text-[14vw]">{n}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Custom cursor: a dot that grows into a ring over links. Desktop only. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a, button, summary, [role=button]"));
    };
    window.addEventListener("pointermove", move);
    document.documentElement.classList.add("cursor-none-desktop");
    return () => { window.removeEventListener("pointermove", move); document.documentElement.classList.remove("cursor-none-desktop"); };
  }, [x, y]);
  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[250] rounded-full mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%", background: "#fff" }}
      animate={{ width: hover ? 56 : 12, height: hover ? 56 : 12, opacity: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    />
  );
}
