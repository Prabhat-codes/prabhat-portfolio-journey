"use client";

// Three "stay a little longer" moments for the Journey site, each tied to
// something real from Prabhat's story:
//   Notebook          – the 2020 notebook where he wrote "XLRI", drawn as you scroll
//   GreyscaleLab      – the Fading the Allure phone experiment, try it on this site
//   RoadmapGame       – a 60-second "be the PM" prioritisation game
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { track } from "@vercel/analytics";

/* ── Notebook ─────────────────────────────────────────── */
// Hand-drawn strokes for X, L, R, I. Each path draws in as you scroll.
const STROKES = [
  "M20 30 C40 60, 60 95, 85 130",
  "M85 30 C65 65, 45 100, 22 132",
  "M120 28 C121 65, 119 100, 121 130 C140 129, 160 131, 178 128",
  "M210 130 C211 95, 209 60, 211 30 C245 24, 262 45, 250 66 C243 79, 225 82, 212 80 C230 95, 245 115, 262 132",
  "M300 30 C299 65, 301 100, 300 130",
];

export function Notebook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "center 0.45"] });
  const p0 = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const p1 = useTransform(scrollYProgress, [0.15, 0.35], [0, 1]);
  const p2 = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const p3 = useTransform(scrollYProgress, [0.45, 0.75], [0, 1]);
  const p4 = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
  const progress = [p0, p1, p2, p3, p4];
  const after = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  return (
    <section id="notebook" className="mx-auto max-w-5xl px-5 py-[14vh] md:px-10">
      <p className="text-xs uppercase tracking-[0.35em] text-white/50">25 July 2020</p>
      <h2 className="mt-4 text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] md:text-6xl">
        Four letters in the corner <span className="font-serif-i font-normal">of a notebook.</span>
      </h2>
      <div
        ref={ref}
        className="relative mt-12 -rotate-1 overflow-hidden rounded-xl p-6 shadow-2xl md:p-10"
        style={{
          background: "#f4efe3",
          backgroundImage: "repeating-linear-gradient(transparent 0 33px, #c9d6ea 33px 34px)",
          boxShadow: "0 30px 80px -20px rgba(0,0,0,.6)",
        }}
      >
        <div className="absolute inset-y-0 left-10 w-[2px] bg-[#e7a3a3] md:left-14" />
        <svg viewBox="0 0 330 160" className="relative mx-auto mt-2 w-[75%] max-w-[420px]" aria-label="XLRI, handwritten">
          {STROKES.map((d, i) => (
            <motion.path key={i} d={d} fill="none" stroke="#1f3a8a" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: progress[i] }} />
          ))}
        </svg>
      </div>
      <motion.div style={{ opacity: after }} className="mt-12 grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
        <p className="text-6xl font-extrabold tracking-[-0.04em] md:text-8xl">
          5 years <span className="font-serif-i grad-text font-normal">later</span>
        </p>
        <p className="text-lg leading-relaxed text-white/70">
          99.97 percentile in XAT, and a seat at XLRI Jamshedpur, batch of 2027. From a post I wrote in 2021:
          <span className="font-serif-i mt-3 block text-2xl text-white">&ldquo;Doubt kills more dreams than failure ever will.&rdquo;</span>
        </p>
      </motion.div>
    </section>
  );
}

/* ── Greyscale experiment ─────────────────────────────── */
export function GreyscaleLab() {
  const [grey, setGrey] = useState(false);

  const toggle = () => {
    setGrey((g) => {
      track("Greyscale toggled", { on: !g });
      return !g;
    });
  };

  const stats = [
    ["−40%", "screen time"],
    ["−52%", "late-night pickups"],
    ["−41%", "phone dependence"],
  ];

  return (
    <section id="lab" className="mx-auto max-w-6xl px-5 py-[14vh] md:px-10">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9999] transition-[backdrop-filter] duration-1000"
        style={{ backdropFilter: grey ? "grayscale(1)" : "grayscale(0)", WebkitBackdropFilter: grey ? "grayscale(1)" : "grayscale(0)" }}
      />
      <p className="text-xs uppercase tracking-[0.35em] text-white/50">Lab notes · with 1001 Stories</p>
      <h2 className="mt-4 text-5xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
        We turned 60 phones <span className="font-serif-i font-normal">grey.</span>
      </h2>
      <div className="mt-12 grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-white/70">
          <p>
            Colour is what makes apps feel like candy. So for four weeks, half of 60 volunteers switched their phones to greyscale and the
            other half didn&apos;t. Then we compared, and talked to 12 of them about how it felt.
          </p>
          <p>
            The part I&apos;m proudest of: 6 of our 22 tests came back flat or went the wrong way, and we published those too. A product
            person who only reports wins isn&apos;t doing research.
          </p>
          <button
            onClick={toggle}
            className="group mt-4 inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 font-semibold transition hover:bg-white hover:text-black"
          >
            <span className={`h-3 w-3 rounded-full transition ${grey ? "bg-white" : "bg-gradient-to-r from-[#ff7a45] to-[#ff4f8b]"}`} />
            {grey ? "Bring the colour back" : "Try it: turn this site grey"}
          </button>
          <AnimatePresence>
            {grey && (
              <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-sm text-white/50">
                Feel how everything got a little less urgent? That&apos;s the whole finding.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <div className="grid gap-4">
          {stats.map(([v, l], i) => (
            <motion.div
              key={l}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12 }}
              className="flex items-baseline justify-between rounded-3xl border border-white/10 bg-white/[0.03] px-7 py-6"
            >
              <span className="text-5xl font-extrabold tracking-[-0.04em] md:text-6xl">{v}</span>
              <span className="font-serif-i text-xl text-white/70">{l}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Roadmap game ─────────────────────────────────────── */
type Feature = { id: string; name: string; cost: number; value: number; why: string };

const FEATURES: Feature[] = [
  { id: "signup", name: "Fix the sign-up drop-off", cost: 4, value: 5, why: "Half of new users quit at sign-up. Nothing else matters if they never get in." },
  { id: "reminders", name: "Mission reminders", cost: 2, value: 4, why: "Cheap, and it brings people back the next day." },
  { id: "board", name: "Leaderboard", cost: 3, value: 3, why: "Gives students a reason to compete with their friends." },
  { id: "ai", name: "AI chatbot", cost: 6, value: 2, why: "Shiny, but nobody asked for it, and it eats most of the budget." },
  { id: "dark", name: "Dark mode", cost: 3, value: 1, why: "Nice to have. Not why anyone opens the app." },
  { id: "offline", name: "Offline campus map", cost: 5, value: 2, why: "Campus Wi-Fi is fine, so this solves a problem few people have." },
];
const BUDGET = 10;
const BEST = ["signup", "reminders", "board"];

export function RoadmapGame() {
  const [picked, setPicked] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const spent = picked.reduce((s, id) => s + FEATURES.find((f) => f.id === id)!.cost, 0);
  const score = picked.reduce((s, id) => s + FEATURES.find((f) => f.id === id)!.value, 0);
  const best = BEST.reduce((s, id) => s + FEATURES.find((f) => f.id === id)!.value, 0);

  const toggle = (f: Feature) => {
    if (done) return;
    if (picked.includes(f.id)) setPicked(picked.filter((p) => p !== f.id));
    else if (spent + f.cost <= BUDGET) setPicked([...picked, f.id]);
  };

  const ship = () => {
    setDone(true);
    track("Roadmap game played", { score, picks: picked.sort().join("+") });
  };

  const verdict = score >= best ? "Ship it. That's exactly what I'd do." : score >= best - 2 ? "Close. A solid roadmap." : "Bold. Let's argue about it over coffee.";

  return (
    <section id="game" className="mx-auto max-w-6xl px-5 py-[14vh] md:px-10">
      <p className="text-xs uppercase tracking-[0.35em] text-white/50">Your turn · 60 seconds</p>
      <h2 className="mt-4 text-5xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
        You&apos;re the <span className="font-serif-i grad-text font-normal">PM now.</span>
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
        A campus app like Campus Quest. Orientation starts in four weeks and the team has <b className="text-white">{BUDGET} points</b> of work
        left. Pick what ships.
      </p>

      <div className="mt-10 flex items-center gap-4">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-[#ff7a45] to-[#ff4f8b]" animate={{ width: `${(spent / BUDGET) * 100}%` }} />
        </div>
        <span className="w-28 text-right font-mono text-sm text-white/70">{spent} / {BUDGET} pts</span>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => {
          const on = picked.includes(f.id);
          const blocked = !on && spent + f.cost > BUDGET;
          return (
            <button
              key={f.id}
              onClick={() => toggle(f)}
              disabled={done || blocked}
              className={`relative rounded-3xl border p-6 text-left transition ${on ? "border-[#ff7a45] bg-[#ff7a45]/10" : "border-white/10 bg-white/[0.03] hover:border-white/30"} ${blocked && !done ? "opacity-40" : ""}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-lg font-semibold leading-snug">{f.name}</span>
                <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-xs text-white/70">{f.cost} pts</span>
              </div>
              <AnimatePresence>
                {done && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
                    <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                      Impact {"●".repeat(f.value)}{"○".repeat(5 - f.value)}
                      {BEST.includes(f.id) && <span className="ml-2 text-white/60">· my pick</span>}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{f.why}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {!done ? (
          <button
            onClick={ship}
            disabled={picked.length === 0}
            className="rounded-full bg-white px-7 py-3.5 font-semibold text-black transition hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
          >
            Ship it →
          </button>
        ) : (
          <>
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">
              You scored {score} / {best}. <span className="font-serif-i font-normal text-white/80">{verdict}</span>
            </motion.p>
            <button onClick={() => { setDone(false); setPicked([]); }} className="rounded-full border border-white/25 px-5 py-2.5 text-sm transition hover:bg-white/10">
              Play again
            </button>
          </>
        )}
      </div>
    </section>
  );
}
