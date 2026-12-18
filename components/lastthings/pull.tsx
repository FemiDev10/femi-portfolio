"use client";

/* PullApart: everything still leaving the account is one body. Pull a payment and it stretches, necks and snaps off.
   The total falls as it goes, and the button says what you are about to do.
   One small spring simulation drives it. Circles and necks are drawn in an SVG with a goo filter; labels are HTML on top. */

import { useCallback, useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export type Drop = { id: string; name: string; amt: number; mark: (size: number) => ReactNode };
type Node = { x: number; y: number; vx: number; vy: number; r: number; state: "on" | "off" };

const W = 374, H = 404;
const HUB = { x: W / 2, y: 164 };
const TRAY_Y = 348;
const ANGLES = [-54, 12, 80, 172]; // around the body, in degrees
const PULL = [-6, 48, 84, 172]; // the way the demo finger pulls each one, clear of the body
const BREAK = 62; // how far past rest it stretches before it lets go
const rad = (d: number) => (d * Math.PI) / 180;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function PullApart({ drops, off, setOff, demo, center }: { drops: Drop[]; off: string[]; setOff: (f: (o: string[]) => string[]) => void; demo?: boolean; center: ReactNode }) {
  const reduce = useReducedMotion();
  const gid = useId().replace(/:/g, "");
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.3 });
  const big = Math.max(...drops.map((d) => d.amt));
  const size = useCallback((amt: number) => 27 + 20 * Math.sqrt(amt / big), [big]);
  const hubR = useCallback((n: number) => 76 - n * 3.5, []);
  const rest = useCallback((i: number, n: number) => {
    const a = rad(ANGLES[i % 4]), d = hubR(n) + size(drops[i].amt) * 0.78;
    return { x: HUB.x + Math.cos(a) * d * 1.06, y: HUB.y + Math.sin(a) * d };
  }, [drops, hubR, size]);
  const slot = useCallback((i: number) => ({ x: W / 2 + ((drops.length - 1) / 2 - i) * 78, y: TRAY_Y }), [drops.length]);

  // First paint is already in place, so it looks right before the simulation starts (and without it).
  const [first] = useState(() => drops.map((d, i) => ({ ...(off.includes(d.id) ? slot(i) : rest(i, off.length)), r: off.includes(d.id) ? 26 : size(d.amt) })));
  const nodes = useRef<Node[]>([]);
  const hub = useRef({ x: HUB.x, y: HUB.y, vx: 0, vy: 0, r: hubR(off.length), vr: 0 });
  const held = useRef<{ i: number; x: number; y: number; dx: number; dy: number; moved: boolean } | null>(null);
  const offRef = useRef(off);
  const touched = useRef(false);
  const circles = useRef<(SVGCircleElement | null)[]>([]);
  const necks = useRef<(SVGPathElement | null)[]>([]);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const hubC = useRef<SVGCircleElement>(null);
  const hubL = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);

  useEffect(() => { offRef.current = off; nodes.current.forEach((n, i) => { n.state = off.includes(drops[i].id) ? "off" : "on"; }); }, [off, drops]);

  const detach = useCallback((i: number) => {
    const n = nodes.current[i], h = hub.current;
    n.state = "off";
    // The body recoils away from what was torn off.
    const d = Math.hypot(n.x - h.x, n.y - h.y) || 1;
    h.vx -= ((n.x - h.x) / d) * 260; h.vy -= ((n.y - h.y) / d) * 260; h.vr -= 70;
    setOff((o) => (o.includes(drops[i].id) ? o : [...o, drops[i].id]));
  }, [drops, setOff]);
  const attach = useCallback((i: number) => {
    nodes.current[i].state = "on";
    hub.current.vr += 60;
    setOff((o) => o.filter((x) => x !== drops[i].id));
  }, [drops, setOff]);

  const draw = useCallback(() => {
    const h = hub.current;
    hubC.current?.setAttribute("cx", h.x.toFixed(1)); hubC.current?.setAttribute("cy", h.y.toFixed(1)); hubC.current?.setAttribute("r", h.r.toFixed(1));
    if (hubL.current) hubL.current.style.transform = `translate(${h.x}px, ${h.y}px) translate(-50%, -50%)`;
    nodes.current.forEach((n, i) => {
      const c = circles.current[i], l = labels.current[i], k = necks.current[i];
      c?.setAttribute("cx", n.x.toFixed(1)); c?.setAttribute("cy", n.y.toFixed(1)); c?.setAttribute("r", n.r.toFixed(1));
      if (l) l.style.transform = `translate(${n.x}px, ${n.y}px) translate(-50%, -50%)`;
      if (!k) return;
      if (n.state === "off") { k.setAttribute("d", ""); return; }
      // The neck: wide where it meets each circle, thinner in the middle the further it is pulled.
      const dx = n.x - h.x, dy = n.y - h.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, px = -uy, py = ux;
      const over = Math.max(0, d - h.r - n.r * 0.78);
      const mid = Math.max(3.5, n.r * 0.5 * (1 - over / (BREAK * 1.12)));
      const a = h.r * 0.4, b = n.r * 0.66, sx = h.x + ux * h.r * 0.6, sy = h.y + uy * h.r * 0.6, ex = n.x - ux * n.r * 0.2, ey = n.y - uy * n.r * 0.2;
      const mx = h.x + ux * (h.r + over / 2), my = h.y + uy * (h.r + over / 2);
      const p = (x: number, y: number, w: number) => `${(x + px * w).toFixed(1)} ${(y + py * w).toFixed(1)}`;
      k.setAttribute("d", `M${p(sx, sy, a)} Q${p(mx, my, mid * 0.4)} ${p(ex, ey, b)} L${p(ex, ey, -b)} Q${p(mx, my, -mid * 0.4)} ${p(sx, sy, -a)} Z`);
    });
  }, []);

  useEffect(() => {
    if (!nodes.current.length) nodes.current = first.map((f, i) => ({ ...f, vx: 0, vy: 0, state: offRef.current.includes(drops[i].id) ? "off" as const : "on" as const }));
    draw();
    if (!inView) return;
    let raf = 0, last = performance.now();
    const t0 = last;
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000); last = now;
      const h = hub.current, n0 = offRef.current.length, t = (now - t0) / 1000, live = reduce ? 0 : 1;
      // Held drop tugs the body after it.
      const g = held.current;
      let tx = HUB.x, ty = HUB.y + Math.sin(t * 1.3) * 2 * live;
      if (g && nodes.current[g.i].state === "on") { const r = rest(g.i, n0); tx += (nodes.current[g.i].x - r.x) * 0.16; ty += (nodes.current[g.i].y - r.y) * 0.16; }
      h.vx += ((tx - h.x) * 240 - h.vx * 17) * dt; h.vy += ((ty - h.y) * 240 - h.vy * 17) * dt;
      h.vr += ((hubR(n0) - h.r) * 260 - h.vr * 14) * dt;
      h.x += h.vx * dt; h.y += h.vy * dt; h.r += h.vr * dt;
      nodes.current.forEach((n, i) => {
        const amt = drops[i].amt;
        if (g?.i === i) {
          const ox = g.x - g.dx, oy = g.y - g.dy, r = rest(i, n0);
          let gx = ox, gy = oy;
          if (n.state === "on") {
            // Attached, it resists: it follows the finger at a little under one to one until it lets go.
            gx = r.x + (ox - r.x) * 0.82; gy = r.y + (oy - r.y) * 0.82;
            if (Math.hypot(n.x - h.x, n.y - h.y) > h.r + n.r * 0.78 + BREAK || Math.hypot(n.x - r.x, n.y - r.y) > BREAK * 1.9) detach(i);
          }
          n.vx = (gx - n.x) * 26; n.vy = (gy - n.y) * 26;
          n.x += n.vx * dt; n.y += n.vy * dt;
          n.r += ((n.state === "on" ? size(amt) : 34) - n.r) * 12 * dt;
          return;
        }
        const to = n.state === "on" ? rest(i, n0) : slot(i);
        if (n.state === "on") { to.x += (h.x - HUB.x) * 0.8 + Math.sin(t * 1.1 + i * 2) * 1.6 * live; to.y += (h.y - HUB.y) * 0.8 + Math.cos(t * 1.4 + i) * 1.6 * live; }
        const k = n.state === "on" ? 210 : 150, c = n.state === "on" ? 14 : 19;
        if (reduce) { n.x = to.x; n.y = to.y; } else {
          n.vx += ((to.x - n.x) * k - n.vx * c) * dt; n.vy += ((to.y - n.y) * k - n.vy * c) * dt;
          n.x += n.vx * dt; n.y += n.vy * dt;
        }
        n.r += ((n.state === "on" ? size(amt) : 26) - n.r) * 10 * dt;
      });
      draw();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, drops, rest, slot, size, hubR, draw, detach, first]);

  const drop = useCallback(() => {
    const g = held.current;
    held.current = null;
    if (!g) return;
    const n = nodes.current[g.i], h = hub.current;
    // A quick flick counts too: judge it by where the finger got to, not by where the spring has caught up.
    const r = rest(g.i, offRef.current.length);
    if (n.state === "on" && g.moved && Math.hypot(g.x - g.dx - r.x, g.y - g.dy - r.y) > BREAK * 1.2) { detach(g.i); return; }
    if (n.state === "off" && g.moved && Math.hypot(n.x - h.x, n.y - h.y) < h.r + n.r + 6) attach(g.i);
  }, [attach, detach, rest]);

  /* On the case study page a finger does it, so nobody has to guess. It stops the moment you touch it. */
  useEffect(() => {
    if (!demo || reduce || !inView) return;
    let dead = false;
    const el = dot.current;
    const at = { x: W / 2, y: H + 10 };
    const show = (o: number, s = 1) => { if (el) { el.style.opacity = String(o); el.style.transform = `translate(${at.x}px, ${at.y}px) translate(-50%, -50%) scale(${s})`; } };
    const glide = async (x: number, y: number, ms: number, s: number) => {
      const fx = at.x, fy = at.y, b = performance.now();
      while (!dead && !touched.current) {
        const k = Math.min(1, (performance.now() - b) / ms), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
        at.x = fx + (x - fx) * e; at.y = fy + (y - fy) * e; show(1, s);
        if (held.current) { held.current.x = at.x; held.current.y = at.y; }
        if (k === 1) return;
        await new Promise((r) => requestAnimationFrame(r));
      }
    };
    const stop = () => dead || touched.current;
    const pull = async (i: number) => {
      const n = nodes.current[i];
      if (stop() || !n) return;
      await glide(n.x + 8, n.y + 6, 650, 1.15); if (stop()) return;
      show(1, 0.9); await wait(130); if (stop()) return;
      held.current = { i, x: at.x, y: at.y, dx: at.x - n.x, dy: at.y - n.y, moved: true };
      const a = rad(PULL[i]);
      await glide(at.x + Math.cos(a) * 96, at.y + Math.sin(a) * 96, 1000, 0.9); if (stop()) return;
      const s = slot(i);
      await glide(s.x, s.y - 14, 620, 0.9); if (stop()) return;
      drop(); show(1, 1.15); await wait(350);
    };
    (async () => {
      await wait(1100);
      while (!stop()) {
        for (const i of [0, 1, 2]) await pull(i);
        if (stop()) break;
        await glide(W / 2 + 40, H + 10, 600, 1.1); show(0);
        await wait(2400); if (stop()) break;
        for (const i of [0, 1, 2]) { attach(i); await wait(160); }
        await wait(1600);
      }
      if (!dead) show(0);
    })();
    return () => { dead = true; held.current = null; show(0); };
  }, [demo, reduce, inView, attach, drop, slot]);

  const local = (e: PointerEvent) => {
    const b = box.current!.getBoundingClientRect();
    return { x: ((e.clientX - b.left) / b.width) * W, y: ((e.clientY - b.top) / b.height) * H };
  };
  const grab = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    touched.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = local(e), n = nodes.current[i];
    held.current = { i, ...p, dx: p.x - n.x, dy: p.y - n.y, moved: false };
  };
  const move = (e: PointerEvent) => {
    const g = held.current;
    if (!g || !touched.current) return;
    const p = local(e);
    if (Math.hypot(p.x - g.x, p.y - g.y) > 0 && Math.hypot(p.x - g.dx - nodes.current[g.i].x, p.y - g.dy - nodes.current[g.i].y) > 4) g.moved = true;
    g.x = p.x; g.y = p.y;
  };
  const tap = (i: number) => { if (nodes.current[i].state === "on") detach(i); else attach(i); };

  return (
    <div ref={box} className="relative" style={{ width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 overflow-visible" aria-hidden>
        <defs>
          <filter id={`goo${gid}`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
            <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
          </filter>
          <radialGradient id={`lit${gid}`} gradientUnits="userSpaceOnUse" cx={HUB.x - 20} cy={HUB.y - 60} r="230"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E3E2DE" /></radialGradient>
        </defs>
        {/* where each one lands */}
        {drops.map((d, i) => <circle key={d.id} cx={slot(i).x} cy={slot(i).y} r="25" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="1.5" strokeDasharray="3 5" strokeLinecap="round" />)}
        <g filter={`url(#goo${gid})`} fill={`url(#lit${gid})`}>
          <circle ref={hubC} cx={HUB.x} cy={HUB.y} r={hubR(off.length)} />
          {drops.map((d, i) => <path key={`n${d.id}`} ref={(el) => { necks.current[i] = el; }} />)}
          {drops.map((d, i) => <circle key={d.id} ref={(el) => { circles.current[i] = el; }} cx={first[i].x} cy={first[i].y} r={first[i].r} />)}
        </g>
      </svg>
      <div ref={hubL} className="pointer-events-none absolute left-0 top-0 text-center" style={{ color: "#111214", transform: `translate(${HUB.x}px, ${HUB.y}px) translate(-50%, -50%)` }}>{center}</div>
      {drops.map((d, i) => {
        const gone = off.includes(d.id);
        return (
          <button key={d.id} ref={(el) => { labels.current[i] = el; }} aria-pressed={gone} aria-label={`${d.name}, £${d.amt.toFixed(2)} a month. ${gone ? "Will stop. Press to put back" : "Press to stop"}`}
            onPointerDown={grab(i)} onPointerMove={move} onPointerCancel={drop}
            onPointerUp={() => { const m = held.current?.moved; drop(); if (!m) tap(i); }} onClick={(e) => { if (e.detail === 0) tap(i); }}
            className="absolute left-0 top-0 flex cursor-grab touch-none select-none flex-col items-center justify-center rounded-full outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-white"
            style={{ width: 76, height: 76, color: "#111214", transform: `translate(${first[i].x}px, ${first[i].y}px) translate(-50%, -50%)` }}>
            <span className="relative flex origin-center" style={{ transform: gone ? "translateY(0) scale(1.62)" : "translateY(-9px) scale(1)", transition: "transform .32s cubic-bezier(.23,1,.32,1)" }}>
              {d.mark(28)}
              <span className="absolute flex items-center justify-center rounded-full" style={{ right: -4, bottom: -3, width: 12, height: 12, background: "#fff", opacity: gone ? 1 : 0, transform: gone ? "scale(1)" : "scale(.5)", transition: "all .2s .12s cubic-bezier(.23,1,.32,1)" }}>
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="#111214" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1.5 4.2 3.2 6l3.3-4" /></svg>
              </span>
            </span>
            <span style={{ position: "absolute", top: gone ? 72 : 46, fontSize: 13, fontWeight: 700, letterSpacing: "-0.01em", lineHeight: "16px", color: gone ? "rgba(255,255,255,.65)" : "#111214", opacity: 1, transition: "color .15s, top .2s" }}>{gone ? d.name : `£${d.amt.toFixed(2)}`}</span>
          </button>
        );
      })}
      <span ref={dot} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-full" style={{ width: 44, height: 44, opacity: 0, background: "rgba(120,120,120,.42)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.55)", transition: "opacity .25s" }} />
    </div>
  );
}
