import type { CSSProperties } from "react";
import { sooner } from "./tokens";

/*
  Sooner brand primitives. Hand-built SVG, no imagery.

  The mark: a clock sweep that thickens as it moves forward and stops just short of a dot.
  Time is passing, and it is passing towards something: your appointment. It is deliberately
  not a cross, a heart or a lozenge; it should feel like a calm watch face, not a pharmacy.
*/

const C = sooner.color;

/* ── Geometry ─────────────────────────────────────────── */

const ARC = { cx: 50, cy: 50, r: 31, from: 42, to: 316, w0: 3.5, w1: 13, dotAt: 0, dotR: 8.5 };

/** Point on a circle, angle in degrees measured clockwise from 12 o'clock. */
function pt(deg: number, r: number, cx = ARC.cx, cy = ARC.cy) {
  const a = (deg * Math.PI) / 180;
  return [Math.round((cx + r * Math.sin(a)) * 100) / 100, Math.round((cy - r * Math.cos(a)) * 100) / 100] as const;
}

const f = (n: number) => n.toFixed(2);

/** A clockwise arc whose stroke swells from w0 to w1, with round caps, as one filled path. */
function sweepPath() {
  const { r, from, to, w0, w1 } = ARC;
  const N = 64;
  const outer: string[] = [];
  const inner: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const deg = from + (to - from) * t;
    const w = w0 + (w1 - w0) * Math.pow(t, 0.9);
    const [ox, oy] = pt(deg, r + w / 2);
    const [ix, iy] = pt(deg, r - w / 2);
    outer.push(`${f(ox)} ${f(oy)}`);
    inner.unshift(`${f(ix)} ${f(iy)}`);
  }
  return `M${outer.join(" L")} A${f(w1 / 2)} ${f(w1 / 2)} 0 0 1 ${inner[0]} L${inner.join(" L")} A${f(w0 / 2)} ${f(w0 / 2)} 0 0 1 ${outer[0]} Z`;
}

const SWEEP = sweepPath();
const DOT = pt(ARC.dotAt, ARC.r);

function MarkShapes({ color, dotColor = color, track = 0.22 }: { color: string; dotColor?: string; track?: number }) {
  return (
    <>
      {track > 0 && <circle cx={ARC.cx} cy={ARC.cy} r={ARC.r} fill="none" stroke={color} strokeOpacity={track} strokeWidth={3.5} />}
      <path d={SWEEP} fill={color} />
      <circle cx={DOT[0]} cy={DOT[1]} r={ARC.dotR} fill={dotColor} />
    </>
  );
}

/* ── Mark, logo, icon ─────────────────────────────────── */

/** The symbol on its own, trimmed to its bounds. */
export function Mark({ size = 40, color = C.accent, dotColor }: { size?: number; color?: string; dotColor?: string }) {
  return (
    <svg width={size} height={size} viewBox="11.5 11.5 77 77" role="img" aria-label="Sooner" style={{ display: "block", flexShrink: 0 }}>
      <MarkShapes color={color} dotColor={dotColor} />
    </svg>
  );
}

/** Mark + wordmark. `size` is the cap-to-baseline scale of the lockup (the mark's height). */
export function Logo({ size = 40, color = C.ink, markColor, dotColor }: { size?: number; color?: string; markColor?: string; dotColor?: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: size * 0.3, color }}>
      <Mark size={size} color={markColor ?? color} dotColor={dotColor} />
      <span
        style={{
          fontFamily: sooner.font.display,
          fontVariationSettings: '"SOFT" 100, "opsz" 96',
          fontWeight: 560,
          fontSize: size * 1.02,
          lineHeight: 1,
          letterSpacing: "-0.025em",
          marginTop: -size * 0.08,
        }}
      >
        Sooner
      </span>
    </span>
  );
}

/** iOS app icon. Squircle-ish corners (22.5%) when rounded; square when the OS masks it. */
export function AppIcon({ size = 64, rounded = true }: { size?: number; rounded?: boolean }) {
  const id = `sooner-icon-${Math.round(size)}-${rounded ? "r" : "s"}`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Sooner app icon" style={{ display: "block", flexShrink: 0, borderRadius: rounded ? size * 0.225 : 0 }}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24806C" />
          <stop offset="1" stopColor={C.accent} />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-bg)`} />
      <g transform="translate(50 51) scale(0.86) translate(-50 -50)">
        <MarkShapes color="#FFFFFF" dotColor={C.dawn} track={0.24} />
      </g>
    </svg>
  );
}

/* ── Pathway glyph ────────────────────────────────────── */

/**
 * A small horizontal care-pathway tracker. `stage` is the 1-based current stage;
 * stages before it are done, stages after it are still to come.
 * Shape and fill carry the state too, so it never relies on colour alone.
 */
export function PathwayGlyph({ stage, total = 7, width = 320, color = C.accent, style }: { stage: number; total?: number; width?: number; color?: string; style?: CSSProperties }) {
  const h = 28;
  const pad = 13;
  const cy = h / 2;
  const step = (width - pad * 2) / Math.max(1, total - 1);
  const xs = Array.from({ length: total }, (_, i) => pad + i * step);
  const cur = Math.max(1, Math.min(total, stage)) - 1;
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={`Stage ${cur + 1} of ${total}`} style={{ display: "block", overflow: "visible", ...style }}>
      {xs.slice(1).map((x, i) => {
        const x0 = xs[i];
        const done = i < cur;
        return done ? (
          <line key={i} x1={x0} y1={cy} x2={x} y2={cy} stroke={color} strokeWidth={3} strokeLinecap="round" />
        ) : (
          <line key={i} x1={x0 + 10} y1={cy} x2={x - 10} y2={cy} stroke={C.faint} strokeWidth={2} strokeLinecap="round" strokeDasharray="0.1 6" />
        );
      })}
      {xs.map((x, i) =>
        i < cur ? (
          <g key={i}>
            <circle cx={x} cy={cy} r={8} fill={color} />
            <path d={`M${x - 3.6} ${cy + 0.2} L${x - 1} ${cy + 2.8} L${x + 3.8} ${cy - 2.6}`} fill="none" stroke="#fff" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : i === cur ? (
          <g key={i}>
            <circle cx={x} cy={cy} r={13} fill={C.accentTint} />
            <circle cx={x} cy={cy} r={8} fill="#fff" stroke={color} strokeWidth={2.5} />
            <circle cx={x} cy={cy} r={3.5} fill={color} />
          </g>
        ) : (
          <circle key={i} cx={x} cy={cy} r={5.5} fill="#fff" stroke={C.faint} strokeWidth={1.75} />
        ),
      )}
    </svg>
  );
}

/* ── Map preview ──────────────────────────────────────── */

/*
  A stylised map of a Leeds-like city: a river running east-west below the centre, an inner ring road,
  arterial roads, two parks. Drawn in a 400 × 400 space and cropped to fit, so the home pin stays centred.
*/

const MAP = {
  land: "#ECEDE6",
  park: "#DCE7DD",
  water: "#CFDFDF",
  road: "#FFFFFF",
  casing: "#DAD9D1",
  minor: "#F7F7F3",
};

const ARTERIALS = [
  "M200 200 C 206 150, 214 100, 222 0",            // north
  "M200 200 C 250 196, 320 176, 400 168",          // east
  "M200 200 C 240 240, 270 300, 300 400",          // south-east
  "M200 200 C 168 236, 120 300, 70 400",           // south-west
  "M200 200 C 150 196, 80 210, 0 222",             // west
  "M200 200 C 168 160, 120 100, 60 0",             // north-west
  "M200 200 C 240 160, 300 110, 400 70",           // north-east
];

const MINOR = [
  "M120 140 L 300 150", "M110 260 L 290 268", "M140 90 L 150 320", "M262 92 L 268 320",
  "M60 120 L 180 60", "M300 300 L 380 250", "M20 300 L 120 330", "M300 40 L 380 120",
  "M40 170 L 100 360", "M330 200 L 360 360", "M170 330 L 240 380", "M180 20 L 260 60",
];

export function MapPreview({ width = 360, height = 220, radiusMiles = 25, style }: { width?: number; height?: number; radiusMiles?: number; style?: CSSProperties }) {
  const ringR = 128 * Math.max(0.45, Math.min(1.1, radiusMiles / 25));
  const lab = pt(122, ringR, 200, 200);
  const label = `${radiusMiles} miles`;
  const labelW = label.length * 7.4 + 20;
  return (
    <svg width={width} height={height} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Map: ${radiusMiles} mile travel radius from home, with Northgate General Hospital and Westfield Treatment Centre inside it`} style={{ display: "block", background: MAP.land, ...style }}>
      {/* parks */}
      <path d="M268 40 C 312 26, 360 52, 352 94 C 344 128, 300 132, 278 112 C 256 92, 244 54, 268 40 Z" fill={MAP.park} />
      <path d="M128 112 C 146 100, 172 108, 170 128 C 168 146, 142 150, 130 140 C 120 132, 118 120, 128 112 Z" fill={MAP.park} />
      <path d="M40 300 C 70 286, 104 300, 96 330 C 88 356, 46 352, 36 332 C 30 318, 30 306, 40 300 Z" fill={MAP.park} />

      {/* minor streets */}
      {MINOR.map((d) => <path key={d} d={d} stroke={MAP.minor} strokeWidth={3} fill="none" strokeLinecap="round" />)}

      {/* river */}
      <path d="M0 252 C 60 240, 110 262, 160 246 C 210 230, 236 262, 290 250 C 330 241, 360 226, 400 230" stroke={MAP.water} strokeWidth={11} fill="none" strokeLinecap="round" />

      {/* roads: casing then fill */}
      <g fill="none" strokeLinecap="round">
        {ARTERIALS.map((d) => <path key={`c${d}`} d={d} stroke={MAP.casing} strokeWidth={8} />)}
        <ellipse cx={204} cy={196} rx={66} ry={58} stroke={MAP.casing} strokeWidth={9} />
        {ARTERIALS.map((d) => <path key={d} d={d} stroke={MAP.road} strokeWidth={5.5} />)}
        <ellipse cx={204} cy={196} rx={66} ry={58} stroke={MAP.road} strokeWidth={6.5} />
      </g>

      {/* travel radius */}
      <circle cx={200} cy={200} r={ringR} fill={C.accent} fillOpacity={0.07} stroke={C.accent} strokeWidth={2} strokeDasharray="1 7" strokeLinecap="round" />

      {/* hospitals */}
      <HospitalPin x={292} y={142} name="Northgate General" anchor="above" />
      <HospitalPin x={122} y={214} name="Westfield Treatment Centre" anchor="below" />

      {/* home */}
      <circle cx={200} cy={200} r={20} fill={C.accent} fillOpacity={0.16} />
      <circle cx={200} cy={200} r={9} fill={C.accent} stroke="#fff" strokeWidth={3.5} />

      {/* radius label */}
      <g transform={`translate(${lab[0]} ${lab[1]})`}>
        <rect x={-labelW / 2} y={-13} width={labelW} height={26} rx={13} fill="#fff" stroke={C.accent} strokeWidth={1.5} />
        <text x={0} y={4.5} textAnchor="middle" style={{ font: `600 13px ${sooner.font.text}`, fill: C.accent }}>{label}</text>
      </g>
    </svg>
  );
}

function HospitalPin({ x, y, name, anchor }: { x: number; y: number; name: string; anchor: "above" | "below" }) {
  const w = name.length * 6.9 + 22;
  const ly = anchor === "above" ? y - 36 : y + 18;
  return (
    <g>
      <g style={{ filter: "drop-shadow(0 1px 1.5px rgba(19,32,30,0.18))" }}>
        <rect x={x - w / 2} y={ly} width={w} height={24} rx={7} fill="#fff" />
      </g>
      <text x={x} y={ly + 16} textAnchor="middle" style={{ font: `600 12.5px ${sooner.font.text}`, fill: C.ink, letterSpacing: "-0.01em" }}>{name}</text>
      <rect x={x - 11} y={y - 11} width={22} height={22} rx={6} fill={C.ink} stroke="#fff" strokeWidth={2.5} />
      <path d={`M${x - 4} ${y - 5} V${y + 5} M${x + 4} ${y - 5} V${y + 5} M${x - 4} ${y} H${x + 4}`} stroke="#fff" strokeWidth={2.1} strokeLinecap="round" fill="none" />
    </g>
  );
}

/* ── Pattern ──────────────────────────────────────────── */

/**
 * Brand texture: concentric sweeps radiating from a corner, each carrying a single dot,
 * like many clocks each a little closer to their time. For splash and hero panels.
 */
export function Pattern({ width = 390, height = 390, color = "#FFFFFF", opacity = 0.12, corner = "bottom-right", style }: { width?: number; height?: number; color?: string; opacity?: number; corner?: "bottom-right" | "top-right"; style?: CSSProperties }) {
  const ox = width;
  const oy = corner === "bottom-right" ? height : 0;
  const maxR = Math.hypot(width, height);
  const rings: { r: number; a: number }[] = [];
  for (let r = 56, i = 0; r < maxR; r += 40, i++) rings.push({ r, a: 18 + ((i * 23) % 54) });
  // angles in the quadrant facing into the panel
  const toXY = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    const rd = (n: number) => Math.round(n * 100) / 100;
    return corner === "bottom-right" ? [rd(ox - r * Math.cos(a)), rd(oy - r * Math.sin(a))] : [rd(ox - r * Math.cos(a)), rd(oy + r * Math.sin(a))];
  };
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden style={{ display: "block", ...style }}>
      <g opacity={opacity}>
        {rings.map(({ r, a }) => {
          const [dx, dy] = toXY(r, a);
          return (
            <g key={r}>
              <circle cx={ox} cy={oy} r={r} fill="none" stroke={color} strokeWidth={1.25} />
              <circle cx={dx} cy={dy} r={4} fill={color} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
