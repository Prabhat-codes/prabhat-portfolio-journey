"use client";

// End of the journey: a ticket stub with today's date. "Keep your ticket" tears the stub
// and downloads the ticket as a PNG (drawn from the same SVG).
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";

export default function Ticket() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [date, setDate] = useState("");
  const [serial, setSerial] = useState("0000");
  const [torn, setTorn] = useState(false);

  useEffect(() => {
    setDate(new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase());
    setSerial(String(Math.floor(1000 + Math.random() * 9000)));
  }, []);

  const keep = () => {
    setTorn(true);
    track("Ticket kept");
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 1440; c.height = 560;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const a = document.createElement("a");
      a.download = "prabhat-journey-ticket.png";
      a.href = c.toDataURL("image/png");
      a.click();
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  };

  const holes = Array.from({ length: 13 });
  return (
    <div className="mx-auto mt-14 max-w-xl">
      <motion.div initial={{ rotate: -2, y: 20, opacity: 0 }} whileInView={{ rotate: -2, y: 0, opacity: 1 }} viewport={{ once: true }} whileHover={{ rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="relative">
        <svg ref={svgRef} viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-2xl" role="img" aria-label={`Ticket: you reached stop 08, ${date}`}>
          <defs>
            <linearGradient id="tk" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff7a45" />
              <stop offset="0.55" stopColor="#ff4f8b" />
              <stop offset="1" stopColor="#7b5cff" />
            </linearGradient>
          </defs>
          {/* main part */}
          <path d="M16 0H540a14 14 0 0 0 28 0h0V280h0a14 14 0 0 0-28 0H16A16 16 0 0 1 0 264V16A16 16 0 0 1 16 0Z" fill="url(#tk)" />
          <text x="36" y="52" fill="#fff" opacity="0.8" fontFamily="system-ui, sans-serif" fontSize="14" letterSpacing="5">ADMIT ONE · THE JOURNEY</text>
          <text x="36" y="118" fill="#fff" fontFamily="Georgia, serif" fontStyle="italic" fontSize="46">From code</text>
          <text x="36" y="166" fill="#fff" fontFamily="Georgia, serif" fontStyle="italic" fontSize="46">to customers</text>
          <text x="36" y="222" fill="#fff" opacity="0.85" fontFamily="system-ui, sans-serif" fontSize="15">Prabhat Namdharani · 8 stops · Passenger: you</text>
          <text x="36" y="250" fill="#fff" opacity="0.6" fontFamily="ui-monospace, monospace" fontSize="12">{date} · NO. {serial}</text>
          {holes.map((_, i) => <circle key={i} cx="554" cy={30 + i * 18.5} r="3" fill="#0c0a14" opacity="0.55" />)}
          {/* stub */}
          <g className={torn ? "ticket-stub torn" : "ticket-stub"}>
            <path d="M568 0H704A16 16 0 0 1 720 16V264A16 16 0 0 1 704 280H568a14 14 0 0 0-28 0V0a14 14 0 0 0 28 0Z" transform="translate(0 0)" fill="#fff" />
            <text x="644" y="58" textAnchor="middle" fill="#0c0a14" opacity="0.55" fontFamily="system-ui, sans-serif" fontSize="11" letterSpacing="3">STOP</text>
            <text x="644" y="130" textAnchor="middle" fill="#0c0a14" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="64">08</text>
            <text x="644" y="170" textAnchor="middle" fill="#0c0a14" opacity="0.6" fontFamily="system-ui, sans-serif" fontSize="12">NEXT: YOU</text>
            <g transform="translate(606 196)" fill="#0c0a14">
              {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 2].map((w, i, a) => (
                <rect key={i} x={a.slice(0, i).reduce((s, v) => s + v + 2, 0)} y="0" width={w} height="40" />
              ))}
            </g>
          </g>
        </svg>
      </motion.div>
      <button type="button" onClick={keep} className="mt-6 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:bg-white/10">
        {torn ? "Ticket saved. See you at the next stop." : "Keep your ticket ↓"}
      </button>
    </div>
  );
}
