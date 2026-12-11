"use client";

// Round three: swipe experiment results. Right = ship, left = kill. Then see what I'd do and why.
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { useState } from "react";
import { track } from "@vercel/analytics";
import ShareScore from "./ShareScore";

type Card = { title: string; stat: string; detail: string; ship: boolean; why: string };
const CARDS: Card[] = [
  { title: "One-tap checkout", stat: "+4.1% conversion", detail: "Refund requests also up 2.8%.", ship: false, why: "Kill, for now. Faster buying that leads to more refunds is borrowing revenue. Fix the confirmation step, then test again." },
  { title: "Dark mode", stat: "38% turned it on", detail: "No change in retention. Two weeks of design time.", ship: true, why: "Ship. Not every feature has to move a metric. People asked for it, it's done, and it costs nothing to keep." },
  { title: "AI summary on every page", stat: "+11% time on page", detail: "Survey: 'feels cluttered' doubled.", ship: false, why: "Kill. Time on page went up because people were reading more, not because they found what they needed faster." },
  { title: "Streak reminder at 8 pm", stat: "+9% day-7 return", detail: "Unsubscribes flat. Users in 3 time zones.", ship: true, why: "Ship, but send it at 8 pm local time. A habit nudge that people don't turn off is a good one." },
  { title: "New onboarding quiz", stat: "−6% sign-ups", detail: "Those who finish it stay twice as long.", ship: true, why: "Ship, with a skip button. Fewer, better users beat more users who leave in a week. Watch the skip rate." },
];

export default function ShipOrKill() {
  const [i, setI] = useState(0);
  const [verdict, setVerdict] = useState<boolean | null>(null);
  const [agree, setAgree] = useState(0);
  const done = i >= CARDS.length;
  const c = CARDS[Math.min(i, CARDS.length - 1)];
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-12, 12]);
  const shipO = useTransform(x, [20, 120], [0, 1]);
  const killO = useTransform(x, [-120, -20], [1, 0]);

  const decide = (ship: boolean) => {
    if (verdict !== null) return;
    setVerdict(ship);
    if (ship === c.ship) setAgree((a) => a + 1);
  };
  const next = () => {
    const n = i + 1;
    x.set(0); setVerdict(null); setI(n);
    if (n >= CARDS.length) track("Ship or kill played", { agree });
  };
  const onEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 110) decide(true);
    else if (info.offset.x < -110) decide(false);
  };

  return (
    <section id="ship-or-kill" className="mx-auto max-w-6xl px-5 py-[10vh] md:px-10">
      <p className="text-xs uppercase tracking-[0.35em] text-white/50">Round three · the hard calls</p>
      <h2 className="mt-4 text-5xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-7xl">
        Ship it or <span className="font-serif-i grad-text font-normal">kill it.</span>
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">Five experiment results. Swipe right to ship, left to kill. Then see what I&apos;d do.</p>

      <div className="relative mx-auto mt-10 h-[390px] max-w-md md:h-[350px]">
        {!done && CARDS.slice(i + 1, i + 3).map((k, d) => (
          <div key={k.title} className="absolute inset-0 rounded-3xl border border-white/10 bg-white/[0.03]" style={{ transform: `translateY(${(d + 1) * 10}px) scale(${1 - (d + 1) * 0.04})`, zIndex: -d - 1 }} />
        ))}
        <AnimatePresence mode="popLayout">
          {!done ? (
            <motion.div
              key={c.title}
              drag={verdict === null ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.9}
              onDragEnd={onEnd}
              style={{ x, rotate }}
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={verdict === null ? { scale: 1, opacity: 1, y: 0 } : { scale: 1, opacity: 1, y: 0, x: verdict ? 40 : -40 }}
              exit={{ x: verdict ? 500 : -500, opacity: 0, rotate: verdict ? 20 : -20, transition: { duration: 0.35 } }}
              className="absolute inset-0 flex cursor-grab flex-col rounded-3xl border border-white/15 bg-[var(--card,#16121f)] p-6 shadow-2xl active:cursor-grabbing md:p-7"
            >
              <motion.span style={{ opacity: verdict === true ? 1 : shipO }} className="absolute right-5 top-5 rotate-6 rounded-lg border-2 border-emerald-400 px-2 py-0.5 text-sm font-black tracking-widest text-emerald-400">SHIP</motion.span>
              <motion.span style={{ opacity: verdict === false ? 1 : killO }} className="absolute left-5 top-5 -rotate-6 rounded-lg border-2 border-rose-400 px-2 py-0.5 text-sm font-black tracking-widest text-rose-400">KILL</motion.span>
              <p className="mt-6 font-mono text-xs uppercase tracking-widest text-white/40">Experiment {String(i + 1).padStart(2, "0")} / {String(CARDS.length).padStart(2, "0")}</p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-4 text-4xl font-extrabold tracking-tight text-[var(--accent)]">{c.stat}</p>
              <p className="mt-2 text-white/65">{c.detail}</p>
              {verdict !== null && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-auto border-t border-white/10 pt-4 text-sm leading-relaxed text-white/80">
                  <b className={verdict === c.ship ? "text-emerald-400" : "text-rose-400"}>{verdict === c.ship ? "Same call as me." : "I'd go the other way."}</b> {c.why}
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div key="end" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/15 bg-white/[0.04] p-7 text-center">
              <p className="text-6xl font-extrabold tracking-tight">{agree}<span className="text-white/40">/{CARDS.length}</span></p>
              <p className="mt-3 text-lg text-white/75">{agree >= 4 ? "We'd make a good team. Let's talk." : agree >= 2 ? "Some good arguments ahead of us." : "We'd disagree a lot. That's useful."}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => { setI(0); setAgree(0); setVerdict(null); x.set(0); }} className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold hover:border-white/60">Play again</button>
                <ShareScore game="ship-or-kill" anchor="ship-or-kill" text={`I made the same call as Prabhat on ${agree} of ${CARDS.length} ship-or-kill decisions. Your turn:`} />
                <a href="#contact" className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white">Argue with me</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!done && (
        <div className="mx-auto mt-8 flex max-w-md items-center justify-between gap-3">
          {verdict === null ? (
            <>
              <button type="button" onClick={() => decide(false)} className="flex-1 rounded-full border border-rose-400/50 py-3 text-sm font-bold tracking-wide text-rose-300 transition hover:bg-rose-400/10">← Kill</button>
              <button type="button" onClick={() => decide(true)} className="flex-1 rounded-full border border-emerald-400/50 py-3 text-sm font-bold tracking-wide text-emerald-300 transition hover:bg-emerald-400/10">Ship →</button>
            </>
          ) : (
            <button type="button" onClick={next} className="flex-1 rounded-full bg-white py-3 text-sm font-bold text-black">{i + 1 < CARDS.length ? "Next result" : "See the score"}</button>
          )}
        </div>
      )}
    </section>
  );
}
