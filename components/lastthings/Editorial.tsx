"use client";

import { useEffect, useId, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { List } from "lucide-react";
import { Phone } from "@/components/cs/Phone";
import type { ScreenDef } from "@/components/cs/types";

/* The case study's own editorial kit, learned from Nitish Gannu's Pogo case study:
   neutral type and UI, colour only in the grainy backdrops that product shots sit on,
   a dotted-grid "brief" card with a mono kicker, quiet fact tiles, and a tick scrubber
   for the reading timeline. The colours are a winter palette (Peter died in late November),
   one per chapter, never on text. */

export const GRAIN = {
  dusk: ["#8FA3BB", "#C9D4E0"], // the journey, late at night
  clay: ["#C98E72", "#E8C6B3"], // money
  heather: ["#C08A8C", "#EBD2CF"], // people and support
  sage: ["#93A88F", "#D0DBCB"], // done, and what's next
} as const;
export type GrainTone = keyof typeof GRAIN;

export const INK = "#171717";
export const MUTED = "rgba(23,23,23,.56)";
export const LINE = "rgba(23,23,23,.09)";
export const MONO = "var(--font-sooner-mono), ui-monospace, monospace";

/** A soft two-tone gradient with film grain, for product shots to sit on. */
export function Grain({ tone, className = "", style, children }: { tone: GrainTone; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const id = useId().replace(/:/g, "");
  const [a, b] = GRAIN[tone];
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `radial-gradient(120% 90% at 20% 0%, ${b} 0%, ${a} 100%)`, ...style }}>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden style={{ mixBlendMode: "overlay", opacity: 0.55 }}>
        <filter id={`g${id}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter={`url(#g${id})`} />
      </svg>
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/** "THE BRIEF": a dotted-grid card, a mono kicker, one centred statement, an illustration rising from the bottom edge. */
export function BriefCard({ kicker, children, art }: { kicker: string; children: ReactNode; art?: ReactNode }) {
  return (
    <figure className="relative overflow-hidden" style={{ boxShadow: `inset 0 0 0 1px ${LINE}`, background: "#fff" }}>
      <div className="pointer-events-none absolute inset-0" aria-hidden
        style={{ backgroundImage: `radial-gradient(${"rgba(23,23,23,.16)"} 1px, transparent 1.2px)`, backgroundSize: "14px 14px", maskImage: "radial-gradient(70% 60% at 50% 45%, transparent 30%, #000 75%)", WebkitMaskImage: "radial-gradient(70% 60% at 50% 45%, transparent 30%, #000 75%)" }} />
      <div className="relative flex flex-col items-center px-6 pt-14 text-center sm:pt-20">
        <p className="text-[12px] tracking-[0.12em]" style={{ fontFamily: MONO, color: MUTED }}>{kicker}</p>
        <p className="mt-3 max-w-[26ch] text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.2] tracking-[-0.02em]" style={{ color: INK }}>{children}</p>
        <div className="mt-8 w-full max-w-[340px]">{art}</div>
      </div>
    </figure>
  );
}

/** Letters for a dead man still arriving: the brief's illustration. Drawn, rising from the card's bottom edge. */
export function Letters() {
  const reduce = useReducedMotion();
  const sheet = (r: number, x: number, d: number, lines: number[]) => (
    <motion.g initial={reduce ? false : { y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, delay: d, ease: [0.23, 1, 0.32, 1] }}>
      <g transform={`translate(${x} 18) rotate(${r} 60 80)`}>
        <rect width="120" height="150" rx="6" fill="#fff" stroke="rgba(23,23,23,.14)" />
        {lines.map((w, k) => <rect key={k} x="14" y={20 + k * 13} width={w} height="5" rx="2.5" fill={k === 0 ? "rgba(23,23,23,.55)" : "rgba(23,23,23,.14)"} />)}
      </g>
    </motion.g>
  );
  return (
    <svg viewBox="0 0 340 150" className="block w-full" overflow="visible" aria-hidden>
      {sheet(-9, 52, 0.05, [54, 86, 70, 80, 44])}
      {sheet(7, 160, 0.15, [62, 88, 76, 50, 82])}
      {/* the envelope in front, in the money colour */}
      <motion.g initial={reduce ? false : { y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}>
        <rect x="84" y="78" width="172" height="100" rx="8" fill={GRAIN.clay[1]} stroke="rgba(23,23,23,.12)" />
        <path d="M84 86 L170 132 L256 86" fill="none" stroke="rgba(23,23,23,.18)" strokeWidth="1.5" />
        <rect x="104" y="146" width="70" height="5" rx="2.5" fill="rgba(23,23,23,.4)" />
      </motion.g>
    </svg>
  );
}

/** A quiet square tile: concentric arcs, an icon in a white rounded square, a number and what it counts. */
export function FactTile({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  return (
    <div className="relative flex aspect-square items-center justify-center overflow-hidden" style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 14 }, (_, k) => <circle key={k} cx="0" cy="0" r={22 + k * 8} fill="none" stroke="rgba(23,23,23,.06)" strokeWidth=".35" />)}
      </svg>
      <div className="relative flex items-center gap-3 px-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white" style={{ boxShadow: `inset 0 0 0 1px ${LINE}, 0 1px 2px rgba(0,0,0,.04)`, color: INK }}>{icon}</span>
        <span className="text-[14px] leading-[1.35]">
          <span className="block tabular-nums" style={{ color: MUTED }}>{value}</span>
          <span className="block max-w-[18ch]" style={{ color: INK }}>{label}</span>
        </span>
      </div>
    </div>
  );
}

/** The reading timeline: one tick per section, filled up to where you are. Hover a tick for its name; click to jump. */
export function Scrubber({ toc }: { toc: { id: string; label: string }[] }) {
  const [cur, setCur] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const els = toc.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setCur(toc.findIndex((t) => t.id === e.target.id)); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [toc]);
  const shown = hover ?? cur;
  return (
    <nav aria-label="Contents" className="fixed bottom-4 right-4 z-50 sm:bottom-5 sm:left-1/2 sm:right-auto sm:-translate-x-1/2">
      {open && (
        <ol className="mb-2 max-h-[60vh] w-[290px] overflow-y-auto rounded-[16px] p-2 text-[14px]" style={{ background: "#1C1C1C", color: "#F2F2F2" }}>
          {toc.map((t, i) => (
            <li key={t.id}>
              <a href={`#${t.id}`} onClick={() => setOpen(false)} className="flex rounded-[10px] px-3 py-2" style={{ minHeight: 40, background: i === cur ? "rgba(255,255,255,.08)" : "transparent", color: i <= cur ? "#F2F2F2" : "rgba(242,242,242,.55)" }}>{t.label}</a>
            </li>
          ))}
        </ol>
      )}
      <div className="relative ml-auto w-max sm:mx-auto">
        {hover !== null && (
          <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[8px] px-2.5 py-1 text-[13px]" style={{ background: "#1C1C1C", color: "#F2F2F2" }}>{toc[shown].label}</span>
        )}
        <div className="flex h-11 items-center rounded-full px-1.5 sm:h-10 sm:pl-2 sm:pr-4" style={{ background: "#1C1C1C", boxShadow: "0 6px 20px rgba(0,0,0,.18)" }}>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={`Contents. Now reading ${toc[cur].label}`} className="flex h-8 w-8 items-center justify-center rounded-full sm:mr-2" style={{ color: "#F2F2F2" }}>
            <List size={15} strokeWidth={2} />
          </button>
          <div className="hidden items-center sm:flex" style={{ gap: 4 }} onMouseLeave={() => setHover(null)}>
            {toc.map((t, i) => (
              <a key={t.id} href={`#${t.id}`} aria-label={t.label} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
                className="flex h-8 items-center" style={{ width: 4 }}>
                <span className="block w-[2px] rounded-full transition-[height,background-color] duration-150"
                  style={{ height: hover === i ? 16 : i === cur ? 14 : 10, background: hover === i ? "#fff" : i <= cur ? "rgba(255,255,255,.85)" : "rgba(255,255,255,.28)" }} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

/** Shots: big screens on grain tiles in a row you scroll sideways, each the whole phone in frame.
    For people who look rather than read: the screens are the size a recruiter can actually see. */
export function Shots({ items }: { items: { screen: ScreenDef; caption?: string }[] }) {
  const tones: GrainTone[] = ["dusk", "clay", "heather", "sage"];
  return (
    <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:-mx-10 sm:px-10 [scrollbar-width:thin]" style={{ scrollSnapType: "x mandatory", scrollPaddingInline: 20 }}>
      <div className="flex w-max gap-4">
        {items.map(({ screen, caption }, k) => (
          <figure key={screen.id} className="w-[300px] sm:w-[380px]" style={{ scrollSnapAlign: "start" }}>
            <Grain tone={tones[k % tones.length]} className="px-6 py-8 sm:py-10">
              <div className="mx-auto w-[230px] sm:w-[290px]"><Phone tone={screen.tone} bg={screen.bg}><screen.Component /></Phone></div>
            </Grain>
            {caption && <figcaption className="mt-3 text-[14px] leading-[1.55]" style={{ color: MUTED }}>{caption}</figcaption>}
          </figure>
        ))}
      </div>
    </div>
  );
}
