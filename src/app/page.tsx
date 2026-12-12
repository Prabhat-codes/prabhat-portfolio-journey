import Link from "next/link";
import TabTitle from "@/components/TabTitle";
import NightTrain from "@/components/NightTrain";
import Magnetic from "@/components/Magnetic";
import JourneyMap from "@/components/JourneyMap";
import ShipOrKill from "@/components/ShipOrKill";
import Ticket from "@/components/Ticket";
import LocalTime from "@/components/LocalTime";
import BackToTop from "@/components/BackToTop";
import { getContent } from "@/lib/data";
import QuickView from "@/components/QuickView";
import JsonLd from "@/components/JsonLd";
import Extras from "@/components/Extras";
import SelectShare from "@/components/SelectShare";
import AskBot from "@/components/AskBot";
import { Reveal } from "@/components/motion";
import { BigStat, CursorBlob, Journey, ScrollHue, StackCard, WordReveal, type Stop } from "@/components/scrolly";
import Shelf from "@/components/Shelf";
import Icon from "@/components/Icon";
import BuildPopup from "@/components/BuildPopup";
import { GreyscaleLab, NorthStarGame, Notebook, RoadmapGame } from "@/components/Lab";
import { Preloader } from "@/components/Cinema";
import PMCursor from "@/components/PMCursor";

export const revalidate = 60;

export default async function Home() {
  const c = await getContent();

  const stops: Stop[] = [
    { year: "2019", place: "MIT Manipal", title: "Computer science, and a writing habit", body: "Learned to code, and wrote tech articles that 100K+ people read.", color: "#6b2a4f", icon: "laptop" },
    { year: "2021", place: "IAESTE India", title: "Leading a national team", body: "National Secretary. Represented India among 80+ countries.", color: "#7a3a1f", icon: "globe" },
    { year: "2023", place: "Wells Fargo", title: "Shipping at bank scale", body: "Interned twice, got the offer, then was promoted on the fast track within a year.", color: "#1f4a6b", icon: "bank" },
    { year: "2025", place: "FlaskAI", title: "Deciding what to build", body: "Founder's office at an AI startup: turning user feedback into the product plan.", color: "#1f6b56", icon: "bolt" },
    { year: "2025", place: "XLRI Jamshedpur", title: "The business side", body: "99.97 percentile in XAT. Information Systems and Marketing.", color: "#5a1f6b", icon: "grad" },
    { year: "2026", place: "Pidilite", title: "My first marketing job", body: "A summer on brand and growth for a floor-cleaner brand.", color: "#6b4a1f", icon: "drop" },
    { year: "2026", place: "MAXI", title: "Research at scale", body: "Led a 15-person team researching for 7+ companies at MAXI Fair.", color: "#4a1f6b", icon: "chart" },
    { year: "2027", place: "Your company?", title: "The next chapter", body: "A product team that wants a PM who speaks engineering, customers and P&L.", color: "#b03a5b", icon: "sparkle" },
  ];

  return (
    <main id="top" className="relative overflow-x-clip">
      <TabTitle titles={{ top: "Prabhat · Stop 00", story: "The story so far", work: "The work · Prabhat", contact: "Next stop: you" }} away={"The story's not over…"} awayIcon={'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="16" fill="#ff7a45"/><path d="M20 8a9 9 0 1 0 4 15a8 8 0 0 1-4-15z" fill="#fff"/></svg>'} />
      <JsonLd content={c} />
      <QuickView position="bottom-left" name={c.name} avatar={c.avatar} headline={c.headline} heroStats={c.heroStats} email={c.email} resumeUrl={c.resumeUrl} links={c.links} openTo={c.openTo} location={c.location} />
      <Extras email={c.email} resumeUrl={c.resumeUrl} />
      <SelectShare name={c.name} />
      <BackToTop />
      <AskBot content={c} />
      <Preloader />
      <PMCursor />
      <ScrollHue />

      {/* nav */}
      <header className="site-head fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <a href="#" className="font-serif-i text-2xl text-white">P.N.</a>
          <nav className="flex items-center gap-5 text-sm text-white md:gap-8">
            <a href="#story" className="hidden sm:inline">Story</a>
            <a href="#work" className="hidden sm:inline">Work</a>
            <Link href="/blog">Blog</Link>
            <Magnetic strength={0.25}><a href="#contact" className="block rounded-full border border-white px-4 py-1.5">Say hi</a></Magnetic>
            <NightTrain />
          </nav>
        </div>
      </header>

      {/* hero */}
      <section className="noise relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5">
        <CursorBlob />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <div className="hero-in" style={{ ["--d" as string]: "0s" }}>
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">A story in eight stops</p>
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
        <a href="#story" aria-label="Scroll to the story" className="absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 md:bottom-8">
          <span className="hidden md:block">Scroll</span>
          <span className="scroll-cue grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white/80">
            <Icon name="down" size={18} />
          </span>
        </a>
      </section>

      {/* intro words */}
      <section id="story" className="mx-auto max-w-5xl px-5 py-[9vh] md:px-10">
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

      {/* the route, drawn in Figma */}
      <JourneyMap />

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
      <section className="mx-auto max-w-5xl px-5 py-[10vh] md:px-10">
        <WordReveal text={c.about[1]} className="text-3xl font-semibold leading-[1.25] tracking-tight md:text-5xl" />
      </section>

      <Notebook />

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
              style={{ background: ["linear-gradient(135deg,color-mix(in oklab,#2b1747 var(--tint),var(--deep)),var(--deep))", "linear-gradient(135deg,color-mix(in oklab,#47172e var(--tint),var(--deep)),var(--deep))", "linear-gradient(135deg,color-mix(in oklab,#173847 var(--tint),var(--deep)),var(--deep))", "linear-gradient(135deg,color-mix(in oklab,#473017 var(--tint),var(--deep)),var(--deep))"][i % 4] }}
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

      <GreyscaleLab />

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
              <BuildPopup build={b} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-white/25">
                {b.image ? (
                  <div className="aspect-[16/9] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.image} alt={`Screenshot of ${b.name}`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                  </div>
                ) : (
                  <div className="grid aspect-[16/9] place-items-center bg-gradient-to-br from-[color-mix(in_oklab,#2b1747_var(--tint),var(--deep))] to-[var(--deep)] text-[var(--accent)]"><Icon name="lock" size={36} /></div>
                )}
                <div className="flex flex-1 flex-col p-6">
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#ff7a45] to-[#ff4f8b] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between text-xs text-white/45">
                  <span className="uppercase tracking-[0.18em]">{b.category}</span>
                  <span>{b.href ? "Open +" : "Private"}</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold">{b.name}</h3>
                <p className="font-serif-i mt-1 text-lg text-[var(--accent)]">{b.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{b.description}</p>
                <p className="mt-5 text-xs text-white/40">{b.stack.join(" · ")}</p>
                </div>
              </div>
              </BuildPopup>
            </Reveal>
          ))}
        </div>
      </section>

      <RoadmapGame />
      <NorthStarGame />
      <ShipOrKill />

      {/* leadership */}
      <section className="mx-auto max-w-6xl px-5 py-[9vh] md:px-10">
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
      <section className="mx-auto max-w-6xl px-5 py-[9vh] md:px-10">
        <Reveal>
          <h2 className="mb-10 text-6xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
            The <span className="font-serif-i grad-text font-normal">trophy shelf</span>
          </h2>
        </Reveal>
        <Shelf items={c.achievements} />
      </section>

      {/* life */}
      <section className="mx-auto max-w-6xl px-5 py-[9vh] md:px-10">
        <WordReveal text={c.about[2]} className="text-3xl font-semibold leading-[1.25] tracking-tight md:text-5xl" />
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {c.life.map((l, i) => (
            <Reveal key={l.title} delay={(i % 3) * 0.06}>
              <div className="group h-full rounded-3xl border border-white/10 p-6 transition hover:bg-white/[0.04]">
                <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] text-[var(--accent)] transition group-hover:scale-110 group-hover:rotate-6"><Icon name={l.icon} size={26} /></span>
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
            <LocalTime className="mt-6 text-sm text-white/60" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <Magnetic><a href={`mailto:${c.email}`} className="block rounded-full bg-white px-7 py-4 font-semibold text-black transition hover:scale-105">{c.email}</a></Magnetic>
              <Magnetic><a href={c.resumeUrl} target="_blank" className="block rounded-full border border-white/30 px-7 py-4 font-semibold transition hover:bg-white/10">Résumé ↓</a></Magnetic>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {[
                ...c.links.filter((l) => !l.href.startsWith("mailto")).map((l) => ({ label: l.label, href: l.href, icon: l.label.toLowerCase().includes("git") ? "github" : "linkedin", ext: true })),
                { label: `Call ${c.phone}`, href: `tel:${c.phone.replace(/\s/g, "")}`, icon: "phone", ext: false },
                { label: "Blog", href: "/blog", icon: "blog", ext: false },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.ext ? "_blank" : undefined}
                  rel={l.ext ? "noreferrer" : undefined}
                  aria-label={l.label}
                  title={l.label}
                  className="grid h-14 w-14 place-items-center rounded-full border border-white/20 text-white/75 transition hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black"
                >
                  <Icon name={l.icon} size={24} />
                </a>
              ))}
            </div>
          </Reveal>
          <Ticket />
          <p className="mt-24 text-xs text-white/35">© {new Date().getFullYear()} {c.name} · {c.quote.text}</p>
        </div>
      </section>
    </main>
  );
}
