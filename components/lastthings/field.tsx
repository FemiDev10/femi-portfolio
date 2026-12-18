"use client";

/* Colour with a job. Each part of the work owns one hue, and that hue pours in from the edge of the screen while
   you are in it. Person: whoever died, their own colour. Certificate orange, payments blue, funeral rose, probate teal.
   Ink stays readable on every hue, so text never has to change colour on top of it.

   Field       the light at the edge of the screen; crossfades when the hue changes
   JobReel     what the service does, one job at a time
   Steps       a list where the one you're on opens and the rest fold to a line
   RubReveal   something hard to read stays covered until you rub it clear */

import { useCallback, useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

/** top: the saturated edge. mid: where it thins out. ink: the same hue, dark enough to carry a white icon or sit on white. */
export type Hue = { top: string; mid: string; ink: string };
export const JOB = {
  cert: { top: "#FF9A2E", mid: "#FFD6A3", ink: "#D65F00" },
  pay: { top: "#4B9DFF", mid: "#B4DEFF", ink: "#0F6BFF" },
  funeral: { top: "#FF7297", mid: "#FFC9D6", ink: "#DB2560" },
  probate: { top: "#2CC7AB", mid: "#B0EDDF", ink: "#0A8570" },
  done: { top: "#4CCB86", mid: "#BDF0D1", ink: "#1F7A4D" },
  ask: { top: "#8FD0FF", mid: "#DBF0FF", ink: "#0F6BFF" },
  rest: { top: "#FFA48A", mid: "#FFE0CF", ink: "#C4502B" },
} satisfies Record<string, Hue>;
const OWN: Record<string, Hue> = {
  "#A8452A": { top: "#FF8352", mid: "#FFC9AB", ink: "#C4502B" },
  "#1E5B57": { top: "#3CC6A6", mid: "#B5ECDB", ink: "#1E7A6C" },
  "#9C3550": { top: "#FF7C9B", mid: "#FFCBD7", ink: "#B93A5C" },
  "#A96A12": { top: "#FFB63D", mid: "#FFE2AE", ink: "#A96A12" },
  "#2F4B66": { top: "#69B0FF", mid: "#C6E3FF", ink: "#2F6BA6" },
};
export const ownHue = (tint: [string, string]): Hue => OWN[tint[0]] ?? OWN["#A8452A"];

export function Field({ hue, h = 360, from = "top", strength = 1 }: { hue: Hue; h?: number; from?: "top" | "bottom"; strength?: number }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.1 });
  const at = from === "top" ? "0%" : "100%", off = from === "top" ? -70 : 70;
  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-x-0 overflow-hidden" style={{ [from]: 0, height: h, zIndex: -1, opacity: strength }}>
      <AnimatePresence initial={false}>
        <motion.div key={hue.top} className="absolute inset-0" initial={{ opacity: 0, y: off }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.7, ease: "linear" } }} transition={{ duration: reduce ? 0 : 0.9, ease: EASE_OUT }}>
          <div className="absolute inset-0" style={{ background: `radial-gradient(135% 100% at 50% ${at}, ${hue.top} 0%, ${hue.top} 20%, ${hue.mid} 58%, ${hue.mid}00 100%)` }} />
          {/* a slow drift, so the light never sits dead still */}
          <motion.div className="absolute" style={{ left: "-30%", right: "-30%", height: "80%", [from]: "-30%", background: `radial-gradient(50% 50% at 50% 50%, ${hue.top} 0%, ${hue.top}00 100%)` }}
            animate={seen && !reduce ? { x: [-70, 70, -70], y: [0, 22, 0] } : { x: 0, y: 0 }} transition={seen && !reduce ? { duration: 13, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── JobReel ────────────────────────────────────────────── */

export type Job = { id: string; label: string; icon: ReactNode; hue: Hue };
const LINE = 62;
export function JobReel({ jobs, at, onStep, ink }: { jobs: Job[]; at: number; onStep: () => void; ink: string }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.5 });
  const step = useRef(onStep);
  useEffect(() => { step.current = onStep; });
  useEffect(() => { if (!seen || reduce) return; const id = setInterval(() => step.current(), 2300); return () => clearInterval(id); }, [seen, reduce]);
  const n = jobs.length;
  return (
    <div ref={box} role="list" aria-label="What we help with" className="relative w-full" style={{ height: LINE * 4.2, maskImage: "linear-gradient(transparent, #000 26%, #000 78%, transparent)", WebkitMaskImage: "linear-gradient(transparent, #000 26%, #000 78%, transparent)" }}>
      {jobs.map((j, i) => {
        // Nearest way round, so the reel never rewinds.
        let d = (((i - at) % n) + n) % n;
        if (d > n / 2) d -= n;
        const on = d === 0;
        return (
          <motion.div key={j.id} role="listitem" className="absolute left-0 flex items-center whitespace-nowrap" style={{ top: "50%", height: LINE, marginTop: -LINE / 2, originX: 0 }}
            initial={false} animate={{ y: d * LINE, scale: on ? 1 : 0.8, opacity: on ? 1 : Math.abs(d) > 1.5 ? 0 : 0.2 }} transition={{ duration: reduce ? 0 : 0.65, ease: EASE_IN_OUT }}>
            <motion.span className="flex overflow-hidden" style={{ color: j.hue.ink }} initial={false} animate={{ width: on ? 48 : 0, opacity: on ? 1 : 0, scale: on ? 1 : 0.6 }} transition={{ duration: reduce ? 0 : 0.5, delay: on ? 0.12 : 0, ease: EASE_OUT }}>{j.icon}</motion.span>
            <span style={{ fontSize: 36, fontWeight: 600, letterSpacing: "-0.035em", color: ink }}>{j.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ── Steps ──────────────────────────────────────────────── */

export type StepItem = { id: string; icon: ReactNode; title: string; body: ReactNode; aria?: string };
export function Steps({ items, at, onPick, hue, ink, muted, radio }: { items: StepItem[]; at: number; onPick: (i: number) => void; hue: Hue; ink: string; muted: string; radio?: boolean }) {
  const reduce = useReducedMotion();
  const T = { duration: reduce ? 0 : 0.45, ease: EASE_OUT };
  return (
    <div role={radio ? "radiogroup" : undefined}>
      {items.map((s, i) => {
        const on = i === at;
        return (
          <div key={s.id}>
            <button role={radio ? "radio" : undefined} aria-checked={radio ? on : undefined} aria-expanded={radio ? undefined : on} aria-label={s.aria} onClick={() => onPick(i)}
              className="flex w-full items-center text-left [-webkit-tap-highlight-color:transparent]" style={{ minHeight: 50, gap: 14 }}>
              <motion.span className="flex shrink-0" initial={false} animate={{ color: on ? hue.ink : muted, scale: on ? 1.16 : 1 }} transition={T}>{s.icon}</motion.span>
              <motion.span className="block" style={{ fontWeight: on ? 700 : 600, letterSpacing: "-0.02em", lineHeight: 1.15, originX: 0 }} initial={false} animate={{ fontSize: on ? 23 : 17, color: on ? ink : muted }} transition={T}>{s.title}</motion.span>
            </button>
            <motion.div initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ height: T, opacity: { duration: reduce ? 0 : 0.25, delay: on ? 0.12 : 0 } }} style={{ overflow: "hidden" }} aria-hidden={!on}>
              <div style={{ padding: "0 8px 14px 38px", fontSize: 16, lineHeight: "22px", color: muted }}>{s.body}</div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

/* ── RubReveal ──────────────────────────────────────────── */

type Bit = { x: number; y: number; vx: number; vy: number; r: number; life: number };
export function RubReveal({ cover, open, setOpen, hue, demo, children, height = 64 }: { cover: string; open: boolean; setOpen: (v: boolean) => void; hue: Hue; demo?: boolean; children: ReactNode; height?: number }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const skin = useRef<HTMLCanvasElement>(null);
  const dust = useRef<HTMLCanvasElement>(null);
  const finger = useRef<HTMLSpanElement>(null);
  const bits = useRef<Bit[]>([]);
  const loop = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const cells = useRef(new Set<number>());
  const touched = useRef(false);
  const seen = useInView(box, { amount: 0.8 });

  const paint = useCallback(() => {
    const c = skin.current, b = box.current;
    if (!c || !b) return;
    const w = b.offsetWidth, h = b.offsetHeight;
    c.width = w * 2; c.height = h * 2;
    const g = c.getContext("2d")!;
    g.scale(2, 2);
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, hue.mid); grad.addColorStop(1, hue.top);
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    // fine grain, so it reads as something you could rub off
    for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.34)" : "rgba(120,50,0,.12)"; g.fillRect((i * 73.13) % w, (i * 41.7) % h, 1.1, 1.1); }
    cells.current.clear();
  }, [hue]);
  useEffect(() => { if (!open) paint(); }, [open, paint]);
  useEffect(() => () => cancelAnimationFrame(loop.current), []);

  const fall = useCallback(() => {
    if (loop.current) return;
    const tick = () => {
      const c = dust.current, g = c?.getContext("2d");
      if (!c || !g) { loop.current = 0; return; }
      g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, c.width, c.height);
      bits.current = bits.current.filter((b) => b.life > 0);
      for (const b of bits.current) { b.vy += 0.16; b.x += b.vx; b.y += b.vy; b.life -= 0.02; g.globalAlpha = Math.max(0, Math.min(1, b.life * 1.6)); g.fillStyle = hue.top; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill(); }
      loop.current = bits.current.length ? requestAnimationFrame(tick) : 0;
    };
    loop.current = requestAnimationFrame(tick);
  }, [hue]);

  const rub = useCallback((x: number, y: number) => {
    const g = skin.current?.getContext("2d"), b = box.current;
    if (!g || !b) return;
    const from = last.current ?? { x, y };
    g.globalCompositeOperation = "destination-out";
    g.lineWidth = 36; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(x + 0.01, y); g.stroke();
    g.globalCompositeOperation = "source-over";
    last.current = { x, y };
    const W = b.offsetWidth, H = b.offsetHeight, dist = Math.hypot(x - from.x, y - from.y);
    for (let k = 0; k <= dist; k += 8) {
      const px = from.x + ((x - from.x) * k) / (dist || 1), py = from.y + ((y - from.y) * k) / (dist || 1);
      for (const oy of [-12, 0, 12]) { const cx = Math.floor((px / W) * 24), cy = Math.floor(((py + oy) / H) * 4); if (cx >= 0 && cx < 24 && cy >= 0 && cy < 4) cells.current.add(cy * 24 + cx); }
    }
    if (!reduce && dist > 1) for (let k = 0; k < 4; k++) bits.current.push({ x: x + (Math.random() - 0.5) * 30, y: y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 2 + (x - from.x) * 0.05, vy: Math.random() * -1.4, r: 0.6 + Math.random() * 1.3, life: 1 });
    fall();
    if (cells.current.size > 24 * 4 * 0.52) { last.current = null; setOpen(true); }
  }, [fall, reduce, setOpen]);

  // The case study shows the gesture once, then covers it again.
  useEffect(() => {
    if (!demo || !seen || reduce) return;
    let dead = false, raf = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      if (dead || touched.current) return;
      const b = box.current!, W = b.offsetWidth, H = b.offsetHeight, t0 = performance.now(), D = 2100;
      last.current = null;
      let stopped = false;
      const go = (now: number) => {
        if (dead || touched.current) { if (finger.current) finger.current.style.opacity = "0"; return; }
        const k = Math.min(1, (now - t0) / D), sweep = k * 3, leg = Math.min(2, Math.floor(sweep)), f = sweep - leg;
        const x = 24 + (leg % 2 ? 1 - f : f) * (W - 48), y = H * (0.28 + 0.24 * leg) + Math.sin(k * 30) * 4;
        if (finger.current) { finger.current.style.opacity = k < 1 && !stopped ? "1" : "0"; finger.current.style.transform = `translate(${x - 20}px, ${y - 20}px)`; }
        if (!stopped) { rub(x, y); if (cells.current.size > 50) stopped = true; }
        if (k < 1 && !stopped) raf = requestAnimationFrame(go);
        else { if (finger.current) finger.current.style.opacity = "0"; timers.push(setTimeout(() => { if (!dead && !touched.current) setOpen(false); }, 3200), setTimeout(run, 6000)); }
      };
      raf = requestAnimationFrame(go);
    };
    timers.push(setTimeout(run, 1400));
    return () => { dead = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, [demo, seen, reduce, rub, setOpen]);

  const p = (e: PointerEvent) => { const b = box.current!.getBoundingClientRect(), s = b.width / box.current!.offsetWidth; return [(e.clientX - b.left) / s, (e.clientY - b.top) / s] as const; };
  return (
    <div className="relative">
      <div ref={box} className="relative overflow-hidden" style={{ height, borderRadius: 22, touchAction: "pan-y", cursor: open ? "default" : "grab" }}
        onPointerDown={(e) => { touched.current = true; if (open) return; e.currentTarget.setPointerCapture(e.pointerId); last.current = null; rub(...p(e)); }}
        onPointerMove={(e) => { if (!open && last.current) rub(...p(e)); }} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}>
        <div aria-hidden={!open} className="absolute inset-0 flex items-center" style={{ padding: "0 18px", boxShadow: "inset 0 0 0 1px rgba(0,0,0,.08)", borderRadius: 22 }}>{children}</div>
        <canvas ref={skin} aria-hidden className="absolute inset-0 h-full w-full" style={{ opacity: open ? 0 : 1, transition: open ? "opacity .45s" : "opacity .2s" }} />
        <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ fontSize: 16, fontWeight: 600, color: "#171717", opacity: open ? 0 : 1, mixBlendMode: "multiply", transition: "opacity .2s" }}>{cover}</span>
      </div>
      <canvas ref={dust} aria-hidden width={716} height={320} className="pointer-events-none absolute left-0 top-0" style={{ width: 358, height: 160 }} />
      <span ref={finger} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-full" style={{ width: 40, height: 40, opacity: 0, background: "rgba(110,110,110,.4)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.6)", transition: "opacity .25s" }} />
    </div>
  );
}
