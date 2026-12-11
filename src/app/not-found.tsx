import Link from "next/link";

// Error 404, as a wrong turn off the route.
export default function NotFound() {
  return (
    <main className="core-page grid min-h-[80vh] place-items-center text-center">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">Stop 404</p>
        <h1 className="mt-5 text-6xl font-extrabold leading-[0.9] tracking-[-0.04em] md:text-8xl">
          Wrong <span className="font-serif-i grad-text font-normal">turn.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[var(--muted)]">This stop isn&apos;t on the map. The route is still there, eight stops long.</p>
        <Link href="/" className="mt-8 inline-block rounded-full px-6 py-3 font-semibold" style={{ background: "var(--fg)", color: "var(--bg)" }}>
          ← Back to stop 00
        </Link>
      </div>
    </main>
  );
}
