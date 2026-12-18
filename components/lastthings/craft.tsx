"use client";

/* The three pieces made for this project and nothing else:
   YearMark: one line for every year the person lived. Theirs instead of a photo, and never a progress ring.
   RelationWheel: the first question, answered by turning a word inside a sentence.
   GrantRuler: drag through the weeks and see what the grant changes. */

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/* ── YearMark ───────────────────────────────────────────── */

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const [x, y] = [hex(a), hex(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(",")})`;
};
/** The name sets the shape, so no two people get the same one. */
const seedOf = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7);

export function YearMark({ name, born, years, tint, size = 280, children, quiet = false, onYear }: {
  name: string; born: number; years: number; tint: [string, string]; size?: number; children?: ReactNode; quiet?: boolean; onYear?: (y: number | null) => void;
}) {
  const reduce = useReducedMotion();
  const big = size > 100;
  const c = size / 2;
  const inner = big ? size * 0.335 : size * 0.17;
  const room = big ? size * 0.035 : 0;
  const base = size * (big ? 0.03 : 0.1);
  const SWEEP = big ? 0.2 : 0.5; // each line leans the same way, like petals
  const seed = seedOf(name);
  const rays = Array.from({ length: years }, (_, i) => {
    const k = i / years;
    const a = k * Math.PI * 2 - Math.PI / 2;
    const wave = 0.5 + 0.28 * Math.sin(k * Math.PI * 2 * (2 + (seed % 3)) + seed) + 0.22 * Math.sin(k * Math.PI * 2 * (5 + (seed % 4)) + seed * 1.7);
    // Every tenth year stands taller, so a long life can be read in decades.
    const decade = i > 0 && i % 10 === 0 ? 1 : 0.35 + wave * 0.5;
    const len = base + Math.min(1, decade) * (size / 2 - inner - room - base - 2);
    // Colour runs out and back, so the ring closes without a seam.
    return { a, len, col: mix(tint[0], tint[1], 0.5 - 0.5 * Math.cos(k * Math.PI * 2)) };
  });
  const petal = (r: { a: number; len: number }, extra = 0) => {
    const at = (R: number, a: number) => `${(c + Math.cos(a) * R).toFixed(2)} ${(c + Math.sin(a) * R).toFixed(2)}`;
    const L = r.len + extra;
    const turn = SWEEP * (L / (size / 2 - inner));
    return `M${at(inner, r.a)} Q${at(inner + L * 0.6, r.a + turn * 0.15)} ${at(inner + L, r.a + turn)}`;
  };
  const lines = useRef<(SVGPathElement | null)[]>([]);
  const now = useRef<number[]>([]);
  const goal = useRef<number[]>([]);
  const raf = useRef(0);
  const last = useRef<number | null>(null);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const step = () => {
    let moving = false;
    rays.forEach((r, i) => {
      const g = goal.current[i] ?? 0, n = now.current[i] ?? 0;
      const v = Math.abs(g - n) < 0.05 ? g : n + (g - n) * 0.22;
      if (v !== g) moving = true;
      if (v === n) return;
      now.current[i] = v;
      lines.current[i]?.setAttribute("d", petal(r, v));
    });
    raf.current = moving ? requestAnimationFrame(step) : 0;
  };
  const run = () => { if (!raf.current) raf.current = requestAnimationFrame(step); };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - b.left) / b.width) * size - c, y = ((e.clientY - b.top) / b.height) * size - c;
    if (Math.hypot(x, y) < inner * 0.6) return leave();
    let k = (Math.atan2(y, x) + Math.PI / 2) / (Math.PI * 2);
    if (k < 0) k += 1;
    const at = k * years;
    const idx = Math.min(years - 1, Math.floor(at));
    if (idx !== last.current) { last.current = idx; onYear?.(born + idx); }
    if (reduce) return;
    goal.current = rays.map((_, i) => {
      const d = Math.min(Math.abs(i - at), years - Math.abs(i - at)) / years;
      return Math.exp(-((d / 0.035) ** 2)) * room;
    });
    run();
  };
  const leave = () => {
    if (last.current === null) return;
    last.current = null;
    onYear?.(null);
    goal.current = rays.map(() => 0);
    run();
  };
  const listen = big && !quiet;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size, touchAction: listen ? "pan-y" : undefined }}
      onPointerMove={listen ? move : undefined} onPointerDown={listen ? move : undefined} onPointerLeave={listen ? leave : undefined} onPointerCancel={listen ? leave : undefined}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${years} lines, one for each year from ${born} to 2026`} className="absolute inset-0">
        {rays.map((r, i) => (
          <path key={i} ref={(el) => { lines.current[i] = el; }} pathLength={1} d={petal(r)} fill="none"
            stroke={r.col} strokeWidth={big ? (years < 45 ? 4 : 3) : Math.max(1.1, size * 0.032)} strokeLinecap="round"
            className={reduce ? undefined : "lt-ray"} style={reduce ? undefined : { animationDelay: `${Math.round((i / years) * 700)}ms` }} />
        ))}
      </svg>
      {!reduce && <style>{`.lt-ray{stroke-dasharray:1 2;animation:lt-ray .55s cubic-bezier(.23,1,.32,1) backwards}@keyframes lt-ray{from{stroke-dashoffset:1;opacity:0}to{stroke-dashoffset:0;opacity:1}}`}</style>}
      {children && <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>}
    </div>
  );
}

/* ── RelationWheel ──────────────────────────────────────── */

const ROW = 54;

function WheelWord({ label, i, y, size, onTap }: { label: string; i: number; y: MotionValue<number>; size: number; onTap: () => void }) {
  const off = useTransform(y, (v) => i + v / ROW); // 0 at the centre, ±1 a row away
  const rotateX = useTransform(off, [-3, 0, 3], [62, 0, -62]);
  const opacity = useTransform(off, [-2.6, -1, -0.35, 0, 0.35, 1, 2.6], [0, 0.22, 0.45, 1, 0.45, 0.22, 0]);
  const scale = useTransform(off, [-2, 0, 2], [0.82, 1, 0.82]);
  return (
    <motion.div onClick={onTap} aria-hidden className="cursor-pointer whitespace-nowrap" style={{ height: ROW, lineHeight: `${ROW}px`, fontSize: size, rotateX, opacity, scale, transformOrigin: "0% 50%", transformPerspective: 500 }}>
      {label}
    </motion.div>
  );
}

/** "My [sister] has died." Turn the word; the rest of the sentence closes up around it. */
export function RelationWheel({ items, value, onChange, ink, demo = [] }: { items: string[]; value: string; onChange: (v: string) => void; ink: string; demo?: string[] }) {
  const reduce = useReducedMotion();
  const id = useId();
  const SIZE = 33;
  const at = Math.max(0, items.indexOf(value));
  const y = useMotionValue(-at * ROW);
  const [cur, setCur] = useState(at);
  const mirror = useRef<HTMLSpanElement>(null);
  const [w, setW] = useState(58);
  const moved = useRef(false);
  const used = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.6 });
  const max = items.length - 1;
  useEffect(() => y.on("change", (v) => {
    const k = Math.max(0, Math.min(max, Math.round(-v / ROW)));
    setCur((c) => (c === k ? c : k));
  }), [y, max]);
  useEffect(() => {
    const fit = () => { if (mirror.current) setW(mirror.current.offsetWidth); };
    fit();
    document.fonts?.ready.then(fit);
  }, [cur]);
  useEffect(() => { if (items[cur] !== value) onChange(items[cur]); }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps
  const to = (k: number, velocity = 0) => animate(y, -Math.max(0, Math.min(max, k)) * ROW, reduce ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: velocity ? 0.16 : 0, velocity });
  // On the case study page it turns itself once, so people can see that it turns.
  useEffect(() => {
    if (!seen || reduce || !demo.length) return;
    const ids = demo.map((w, k) => setTimeout(() => { if (!used.current) animate(y, -items.indexOf(w) * ROW, { duration: 0.9, ease: [0.77, 0, 0.175, 1] }); }, 1100 + k * 1700));
    return () => ids.forEach(clearTimeout);
  }, [seen, reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  const key = (e: KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    used.current = true;
    to(cur + d);
  };
  return (
    <div ref={box} onPointerDown={() => { used.current = true; y.stop(); }} className="relative overflow-hidden" style={{ height: ROW * 5, fontWeight: 700, letterSpacing: "-0.015em", color: ink, fontSize: SIZE }}>
      <span ref={mirror} aria-hidden className="invisible absolute whitespace-nowrap">{items[cur]}</span>
      <div className="absolute inset-x-0 flex items-center" style={{ top: ROW * 2, height: ROW, lineHeight: `${ROW}px` }}>
        <span style={{ width: 49 }}>My</span>
        <motion.span className="relative block" initial={false} animate={{ width: w }} transition={{ duration: reduce ? 0 : 0.28, ease: EASE_OUT }} style={{ height: ROW, margin: "0 9px" }} />
        <span className="whitespace-nowrap">has died.</span>
      </div>
      <motion.div
        role="slider" tabIndex={0} aria-label="Who has died" aria-orientation="vertical" aria-valuemin={0} aria-valuemax={max} aria-valuenow={cur} aria-valuetext={`My ${items[cur]}`} id={id} onKeyDown={key}
        className="absolute inset-y-0 left-0 w-full cursor-grab touch-none rounded-lg outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[#171717]"
        onPan={(_, info) => {
          moved.current = true;
          const next = y.get() + info.delta.y;
          const over = next > 0 ? next : next < -max * ROW ? next + max * ROW : 0;
          y.set(over ? y.get() + info.delta.y * 0.3 : next);
        }}
        onPanEnd={(_, info) => {
          to(Math.round(-(y.get() + info.velocity.y * 0.16) / ROW), info.velocity.y);
          setTimeout(() => { moved.current = false; }, 0);
        }}>
        <motion.div style={{ y, paddingTop: ROW * 2, marginLeft: 58, width: "fit-content" }}>
          {items.map((label, i) => <WheelWord key={label} label={label} i={i} y={y} size={SIZE} onTap={() => { if (!moved.current) to(i); }} />)}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ── GrantRuler ─────────────────────────────────────────── */

/* Average weeks from application: 5 for a probate grant, 10 for letters of administration without a will (MoJ, April to June 2026). */
const SPAN = (long?: boolean) => (long ? { DAYS: 84, GRANT: 70 } : { DAYS: 42, GRANT: 35 });
const day = (d: number) => new Date(Date.UTC(2026, 11, 14 + d)).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
export const grantDate = (long?: boolean) => day(SPAN(long).GRANT);

/** Six weeks (or twelve, with no will), one tick a day. Drag the handle past the grant and the rest of the money opens. */
export function GrantRuler({ long, demo, onOpen, tint, ink, muted, edge, page }: { long?: boolean; demo?: boolean; onOpen: (open: boolean) => void; tint: string; ink: string; muted: string; edge: string; page: string }) {
  const reduce = useReducedMotion();
  const { DAYS, GRANT } = SPAN(long);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.8 });
  const [d, setD] = useState(0);
  const pos = useMotionValue(0); // 0 to 1
  const left = useTransform(pos, (v) => `${v * 100}%`);
  const touched = useRef(false);
  const open = d >= GRANT;
  useEffect(() => pos.on("change", (v) => setD(Math.round(v * DAYS))), [pos, DAYS]);
  useEffect(() => { onOpen(open); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  // It moves on arrival and comes back, so it reads as something to drag. On the case study page it goes all the way.
  useEffect(() => {
    if (!seen || reduce) return;
    const id = setTimeout(() => { if (!touched.current) animate(pos, demo ? [0, 0.9, 0.9, 0] : [0, 0.14, 0], demo ? { duration: 5, ease: [0.77, 0, 0.175, 1], times: [0, 0.4, 0.68, 1] } : { duration: 1.5, ease: [0.77, 0, 0.175, 1], times: [0, 0.45, 1] }); }, 700);
    return () => clearTimeout(id);
  }, [seen, reduce, pos, demo]);
  const at = (e: PointerEvent) => {
    const b = box.current!.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - b.left) / b.width));
  };
  const grab = (e: PointerEvent<HTMLDivElement>) => {
    touched.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    animate(pos, at(e), { duration: reduce ? 0 : 0.18, ease: EASE_OUT });
  };
  const drag = (e: PointerEvent<HTMLDivElement>) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) { pos.stop(); pos.set(at(e)); } };
  const drop = () => {
    const v = pos.get() * DAYS;
    const goal = Math.abs(v - GRANT) < 2.5 ? GRANT : Math.round(v);
    animate(pos, goal / DAYS, reduce ? { duration: 0 } : { type: "spring", duration: 0.35, bounce: 0 });
  };
  const key = (e: KeyboardEvent) => {
    const go: Record<string, number> = { ArrowRight: d + 1, ArrowUp: d + 1, ArrowLeft: d - 1, ArrowDown: d - 1, PageUp: d + 7, PageDown: d - 7, Home: 0, End: DAYS };
    if (!(e.key in go)) return;
    e.preventDefault();
    touched.current = true;
    pos.stop();
    pos.set(Math.max(0, Math.min(DAYS, go[e.key])) / DAYS);
  };
  const label = d === 0 ? "Today" : d === GRANT ? `${day(d)}, grant arrives` : day(d);
  return (
    <div style={{ padding: "0 14px" }}>
      <div ref={box} role="slider" tabIndex={0} aria-label="Move through the weeks" aria-valuemin={0} aria-valuemax={DAYS} aria-valuenow={d} aria-valuetext={label}
        onPointerDown={grab} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} onKeyDown={key}
        className="relative cursor-grab touch-pan-y select-none rounded outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-8" style={{ height: 92 }}>
        {Array.from({ length: DAYS + 1 }, (_, i) => {
          const week = i % 7 === 0, gate = i === GRANT, past = i <= d;
          return (
            <span key={i} className="absolute rounded-full" style={{
              left: `${(i / DAYS) * 100}%`, bottom: 26, width: gate ? 3 : long ? 1.5 : 2, marginLeft: gate ? -1.5 : -1, height: gate ? 46 : week ? 24 : 14,
              background: i >= GRANT ? (past ? tint : edge) : past ? ink : edge, transition: "background .18s",
            }} />
          );
        })}
        <span className="absolute" style={{ left: 0, bottom: 0, fontSize: 13, color: muted, marginLeft: -1 }}>14 Dec</span>
        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(GRANT / DAYS) * 100}%`, bottom: 0, fontSize: 13, color: open ? ink : muted, transition: "color .18s" }}>The grant</span>
        <motion.span className="absolute" style={{ left, bottom: 20, width: 2, height: 50, marginLeft: -1, background: ink, borderRadius: 1 }}>
          <span className="absolute left-1/2 flex items-center justify-center rounded-full" style={{ width: 30, height: 30, marginLeft: -15, top: -14, background: page, boxShadow: `inset 0 0 0 2px ${ink}, 0 3px 8px rgba(0,0,0,.16)` }}>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 1 1 5l4 4M11 1l4 4-4 4" /></svg>
          </span>
        </motion.span>
      </div>
      <p aria-hidden className="text-center" style={{ fontSize: 14, color: muted, marginTop: 8 }}>{d === 0 ? "Drag to look ahead" : label}</p>
    </div>
  );
}
