import Link from "next/link";
import { getContent } from "@/lib/data";
import QuickView from "@/components/QuickView";
import Extras from "@/components/Extras";
import AskBot from "@/components/AskBot";
import { Reveal } from "@/components/motion";
import { BigStat, CursorBlob, Journey, ScrollHue, StackCard, WordReveal, type Stop } from "@/components/scrolly";
import Shelf from "@/components/Shelf";
import { Cursor, Preloader } from "@/components/Cinema";

export const revalidate = 60;

export default async function Home() {
  const c = await getContent();

  const stops: Stop[] = [
    { year: "2017", place: "Mumbai", title: "Rank 2 in the class", body: "96.2% in ICSE at Ryan International, plus a taekwondo black belt and a lot of table tennis.", color: "#3b2a6b", emoji: "🎒" },
    { year: "2019", place: "MIT Manipal", title: "Computer Science, and a writing habit", body: "A 9.06 CGPA in CSE, and 50+ tech articles with 100K+ views on the side.", color: "#6b2a4f", emoji: "💻" },
    { year: "2021", place: "IAESTE India", title: "Leading a national team", body: "As National Secretary I led India's delegation among 80+ countries and secured 250 international positions.", color: "#7a3a1f", emoji: "🌍" },
    { year: "2023", place: "Wells Fargo", title: "Shipping at bank scale", body: "Software engineer on platforms behind 68M customer data syncs, working with 40+ stakeholders on two continents.", color: "#1f4a6b", emoji: "🏦" },
    { year: "2024", place: "Wells Fargo", title: "Fast-tracked", body: "Promoted in a year, won two Spotlight Awards, and found myself drawing wireframes more than writing code.", color: "#1f6b56", emoji: "🚀" },
    { year: "2025", place: "XLRI Jamshedpur", title: "The business side", body: "99.97 percentile in XAT, then a founder's office stint writing AI roadmaps at FlaskAI.", color: "#5a1f6b", emoji: "🎓" },
    { year: "2026", place: "Pidilite · MAXI", title: "Brands, insights, builds", body: "Summer intern at Pidilite, analytics lead at MAXI, and websites for a card game and a 3D campus.", color: "#6b4a1f", emoji: "🧪" },
    { year: "2027", place: "Your company?", title: "The next chapter", body: "Looking for a product team that wants a PM who can talk to engineers, customers and the P&L.", color: "#b03a5b", emoji: "✨" },
  ];

  return (
    <main className="relative overflow-x-clip">
      <QuickView position="bottom-left" name={c.name} avatar={c.avatar} headline={c.headline} heroStats={c.heroStats} email={c.email} resumeUrl={c.resumeUrl} links={c.links} openTo={c.openTo} location={c.location} />
      <Extras email={c.email} />
      <AskBot content={c} />
      <Preloader />
      <Cursor />
      <ScrollHue />

      {/* nav */}
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <a href="#" className="font-serif-i text-2xl text-white">P.N.</a>
          <nav className="flex items-center gap-5 text-sm text-white md:gap-8">
            <a href="#story" className="hidden sm:inline">Story</a>
            <a href="#work" className="hidden sm:inline">Work</a>
            <Link href="/blog">Blog</Link>
            <a href="#contact" className="rounded-full border border-white px-4 py-1.5">Say hi</a>
          </nav>
        </div>
      </header>

      {/* hero */}
      <section className="noise relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5">
        <CursorBlob />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <div className="hero-in" style={{ ["--d" as string]: "0s" }}>
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">A story in seven stops</p>
          </div>
          <div className="hero-in" style={{ ["--d" as string]: "0.1s" }}>
            <h1 className="mt-6 text-[15vw] font-extrabold leading-[0.85] tracking-[-0.05em] md:text-[11vw]">
              From <span className="font-serif-i font-normal">code</span>
              <br />
              to <span className="font-serif-i grad-text font-normal">customers</span>.
            </h1>
          </div>
          <div className="hero-in" style={{ ["--d" as string]: "0.25s" }}>
            <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              I&apos;m {c.name}. I spent two years writing the code. Now I want to decide what gets written.
            </p>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50">
          Scroll
          <span className="scroll-cue block h-8 w-[1px] bg-white/60" />
        </div>
      </section>

      {/* intro words */}
      <section id="story" className="mx-auto max-w-5xl px-5 py-[18vh] md:px-10">
        <WordReveal text={c.about[0]} className="text-3xl font-semibold leading-[1.25] tracking-tight md:text-5xl" />
        <div className="mt-16 flex items-center gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.avatar} alt={c.name} className="h-16 w-16 rounded-full object-cover ring-2 ring-white/20" />
          <div>
            <p className="font-semibold">{c.name}</p>
            <p className="text-sm text-white/55">{c.role} · {c.location}</p>
          </div>
        </div>
      </section>

      {/* horizontal journey */}
      <Journey stops={stops} />

      {/* big stats */}
      <section className="py-[10vh]">
        <Reveal>
          <p className="text-center text-xs uppercase tracking-[0.35em] text-white/50">Interlude: the numbers</p>
        </Reveal>
        {c.heroStats.map((s) => (
          <BigStat key={s.label} value={s.value} label={s.label} detail={s.detail} />
        ))}
      </section>

      {/* second words */}
      <section className="mx-auto max-w-5xl px-5 py-[14vh] md:px-10">
        <WordReveal text={c.about[1]} className="text-3xl font-semibold leading-[1.25] tracking-tight md:text-5xl" />
      </section>

      {/* case studies stacked */}
      <section id="work" className="relative">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-[10vh] md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Selected work</p>
            <h2 className="mt-4 text-6xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
              Four problems, <span className="font-serif-i grad-text font-normal">solved.</span>
            </h2>
          </Reveal>
        </div>
        {c.caseStudies.map((cs, i) => (
          <StackCard key={cs.slug} index={i} total={c.caseStudies.length}>
            <article
              className="noise relative grid min-h-[72svh] overflow-hidden rounded-[32px] border border-white/10 p-7 md:grid-cols-[1.1fr_1fr] md:gap-12 md:p-14"
              style={{ background: ["linear-gradient(135deg,#2b1747,#120e1c)", "linear-gradient(135deg,#47172e,#120e1c)", "linear-gradient(135deg,#173847,#120e1c)", "linear-gradient(135deg,#473017,#120e1c)"][i % 4] }}
            >
              <div className="flex flex-col justify-between gap-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">{String(i + 1).padStart(2, "0")} / {cs.org} / {cs.year}</p>
                  <h3 className="mt-5 text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl">{cs.title}</h3>
                  <span className="mt-5 inline-block rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">{cs.kind}</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-serif-i text-4xl md:text-6xl">{m.value}</p>
                      <p className="mt-1 text-xs text-white/55">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 space-y-6 md:mt-0">
                {([["Problem", cs.problem], ["Approach", cs.approach], ["Outcome", cs.outcome]] as const).map(([h, b]) => (
                  <div key={h} className="rounded-2xl bg-black/25 p-5 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{h}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/80">{b}</p>
                  </div>
                ))}
              </div>
            </article>
          </StackCard>
        ))}
      </section>

      {/* experience list */}
      <section className="mx-auto max-w-6xl px-5 py-[14vh] md:px-10">
        <Reveal>
          <h2 className="text-6xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
            Where I&apos;ve <span className="font-serif-i font-normal">worked</span>
          </h2>
        </Reveal>
        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {c.experience.map((r) => (
            <Reveal key={r.company + r.title}>
              <details className="group py-7 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <span className="text-3xl font-bold tracking-tight transition group-hover:translate-x-2 md:text-5xl">{r.company}</span>
                  <span className="flex items-center gap-4 text-sm text-white/55">
                    {r.title} · {r.period}
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.3fr]">
                  <p className="font-serif-i text-2xl leading-snug text-white/85">{r.summary}</p>
                  <ul className="space-y-2.5 text-[15px] text-white/70">
                    {r.highlights.map((h) => <li key={h} className="flex gap-3"><span className="text-[var(--accent)]">→</span>{h}</li>)}
                  </ul>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* builds marquee + grid */}
      <section className="py-[10vh]">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Weekend builds</p>
            <h2 className="mt-4 text-6xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
              I still <span className="font-serif-i grad-text font-normal">make things.</span>
            </h2>
          </Reveal>
        </div>
        <div className="mt-14 space-y-4 overflow-hidden">
          {[0, 1].map((row) => (
            <div key={row} className={`marquee ${row ? "rev" : ""}`}>
              {[...c.builds, ...c.builds].map((b, i) => (
                <span key={i} className="mx-2 shrink-0 rounded-full border border-white/15 px-6 py-3 text-lg font-semibold md:text-2xl">
                  {row ? <span className="font-serif-i font-normal">{b.tagline}</span> : b.name}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="mx-auto mt-14 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
          {c.builds.map((b, i) => (
            <Reveal key={b.name} delay={(i % 3) * 0.06}>
              <a
                href={b.href || undefined}
                target={b.href ? "_blank" : undefined}
                rel="noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-white/25"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#ff7a45] to-[#ff4f8b] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between text-xs text-white/45">
                  <span className="uppercase tracking-[0.18em]">{b.category}</span>
                  <span>{b.href ? "Live ↗" : "Private"}</span>
                </div>
                <h3 className="mt-8 text-2xl font-bold">{b.name}</h3>
                <p className="font-serif-i mt-1 text-lg text-[var(--accent)]">{b.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{b.description}</p>
                <p className="mt-5 text-xs text-white/40">{b.stack.join(" · ")}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* leadership */}
      <section className="mx-auto max-w-6xl px-5 py-[12vh] md:px-10">
        <Reveal>
          <h2 className="text-6xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
            People <span className="font-serif-i font-normal">first</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {c.leadership.map((l, i) => (
            <Reveal key={l.org} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-gradient-to-b from-white/[0.07] to-transparent p-7">
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">{l.period}</p>
                <h3 className="mt-4 text-2xl font-bold">{l.role}</h3>
                <p className="font-serif-i text-xl text-[var(--accent)]">{l.org}</p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/70">
                  {l.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* trophy shelf */}
      <section className="mx-auto max-w-6xl px-5 py-[12vh] md:px-10">
        <Reveal>
          <h2 className="mb-10 text-6xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
            The <span className="font-serif-i grad-text font-normal">trophy shelf</span>
          </h2>
        </Reveal>
        <Shelf items={c.achievements} />
      </section>

      {/* life */}
      <section className="mx-auto max-w-6xl px-5 py-[12vh] md:px-10">
        <WordReveal text={c.about[2]} className="text-3xl font-semibold leading-[1.25] tracking-tight md:text-5xl" />
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3">
          {c.life.map((l, i) => (
            <Reveal key={l.title} delay={(i % 3) * 0.06}>
              <div className="group h-full rounded-3xl border border-white/10 p-6 transition hover:bg-white/[0.04]">
                <span className="inline-block text-4xl transition group-hover:scale-125 group-hover:rotate-6">{l.emoji}</span>
                <p className="mt-4 font-semibold">{l.title}</p>
                <p className="mt-1 text-sm text-white/55">{l.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="noise relative overflow-hidden px-5 pb-10 pt-[16vh] md:px-10">
        <div className="absolute left-1/2 top-1/3 h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full bg-[conic-gradient(from_0deg,#ff7a45,#ff4f8b,#7b5cff,#ff7a45)] opacity-25 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl text-center">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">Stop 08 · 2027</p>
            <h2 className="mt-6 text-[14vw] font-extrabold leading-[0.85] tracking-[-0.05em] md:text-[10vw]">
              Write the <span className="font-serif-i grad-text font-normal">next chapter</span> with me.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${c.email}`} className="rounded-full bg-white px-7 py-4 font-semibold text-black transition hover:scale-105">{c.email}</a>
              <a href={c.resumeUrl} target="_blank" className="rounded-full border border-white/30 px-7 py-4 font-semibold transition hover:bg-white/10">Résumé ↓</a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-white/60">
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="hover:text-white">{c.phone}</a>
              {c.links.filter((l) => !l.href.startsWith("mailto")).map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hover:text-white">{l.label} ↗</a>
              ))}
              <Link href="/blog" className="hover:text-white">Blog →</Link>
            </div>
          </Reveal>
          <p className="mt-24 text-xs text-white/35">© {new Date().getFullYear()} {c.name} · {c.quote.text}</p>
        </div>
      </section>
    </main>
  );
}
