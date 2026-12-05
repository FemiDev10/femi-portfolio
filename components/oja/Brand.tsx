import { useId } from "react";
import { oja } from "./tokens";

/* Ọjà brand kit. Owned by the brand agent. Everything is hand-built SVG on a 100-unit grid.
 *
 * The mark: the Ọ of Ọjà. A heavy ring (the pot seen from above, the O of the word) with its
 * Yoruba under-dot drawn as a pepper seed. Every box ships its heat separately in a pepper pack,
 * so the dot that makes the word Yoruba is also the product promise: heat you add at the table. */

const C = oja.color;

/* ── Geometry (100 × 100 grid) ─────────────────────────── */

const RING = { cx: 50, cy: 35, r: 23.5, w: 13 };
const SEED_AT = { x: 50, y: 82.5, r: 10.5 };

/** A pepper seed, unit radius 9 at 0,0: a flat round disc with the small hilum notch every chilli
 *  seed has, cut at one o'clock. Geometric enough to be a diacritic, specific enough to be a seed. */
const SEED = "M2.33 -8.69Q3.4 -4.2 6.36 -6.36A9 9 0 1 1 2.33 -8.69Z";

function Seed({ x, y, r = 9, fill }: { x: number; y: number; r?: number; fill: string }) {
  return <path d={SEED} fill={fill} transform={`translate(${x} ${y}) scale(${r / 9})`} />;
}

/* ── Mark ──────────────────────────────────────────────── */

/** The standalone symbol: ring + pepper dot, one colour. */
export function Mark({ size = 48, color = C.accent }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Ọjà">
      <circle cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke={color} strokeWidth={RING.w} />
      <Seed {...SEED_AT} fill={color} />
    </svg>
  );
}

/* ── App icon ─────────────────────────────────────────── */

/** iOS app icon. Scotch-bonnet red field, cream ring, gold pepper. One soft top-light gradient. */
export function AppIcon({ size = 64, rounded = true }: { size?: number; rounded?: boolean }) {
  const id = useId().replace(/:/g, "");
  // iOS squircle approximated with a continuous-corner superellipse path when rounded.
  const r = rounded ? 22.5 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Ọjà app icon" style={{ display: "block", flexShrink: 0 }}>
      <defs>
        <linearGradient id={`${id}-l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.10" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.10" />
        </linearGradient>
        <clipPath id={`${id}-c`}>
          {rounded ? <path d={squircle(100, r)} /> : <rect width="100" height="100" />}
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect width="100" height="100" fill={C.accent} />
        <rect width="100" height="100" fill={`url(#${id}-l)`} />
        <g transform="translate(50 50.5) scale(0.7) translate(-50 -49)">
          <circle cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke={C.surface} strokeWidth={RING.w} />
          <Seed {...SEED_AT} fill={C.gold} />
        </g>
      </g>
    </svg>
  );
}

/** Continuous-corner rounded square (closer to the iOS mask than a plain border-radius). */
function squircle(s: number, pct: number) {
  const r = (s * pct) / 100;
  const k = r * 1.28; // corner extent, smoothing beyond a circular arc
  const c = r * 0.36; // control handle inset
  return [
    `M${k} 0H${s - k}`,
    `C${s - c} 0 ${s} ${c} ${s} ${k}`,
    `V${s - k}`,
    `C${s} ${s - c} ${s - c} ${s} ${s - k} ${s}`,
    `H${k}`,
    `C${c} ${s} 0 ${s - c} 0 ${s - k}`,
    `V${k}`,
    `C0 ${c} ${c} 0 ${k} 0Z`,
  ].join("");
}

/* ── Wordmark + lockup ────────────────────────────────── */

/** "Ọjà" set in Bricolage 800. The under-dot is drawn (the pepper), not taken from the font. */
export function Wordmark({ size = 40, color = C.ink, dot = color }: { size?: number; color?: string; dot?: string }) {
  return (
    <span
      aria-label="Ọjà"
      style={{ fontFamily: oja.font.display, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: "-0.045em", color, display: "inline-flex", alignItems: "baseline", whiteSpace: "nowrap" }}
    >
      <span aria-hidden style={{ position: "relative", display: "inline-block" }}>
        O
        <svg
          viewBox="-9 -9 18 18"
          width={size * 0.17}
          height={size * 0.17}
          style={{ position: "absolute", left: "50%", top: "0.86em", transform: "translateX(-50%)", overflow: "visible" }}
        >
          <path d={SEED} fill={dot} />
        </svg>
      </span>
      <span aria-hidden>jà</span>
    </span>
  );
}

/** Lockup: the mark in a squircle badge, then the wordmark. The badge keeps the two Ọs from
 *  reading as a stutter: one is the symbol, one is the name. `size` is the wordmark font size. */
export function Logo({ size = 40, color = C.accent, knockout }: { size?: number; color?: string; knockout?: string }) {
  const inner = knockout ?? (color.toUpperCase() === C.surface ? C.accent : C.surface);
  const b = size * 1.12;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: size * 0.3 }}>
      <svg width={b} height={b} viewBox="0 0 100 100" aria-hidden style={{ display: "block", flexShrink: 0 }}>
        <path d={squircle(100, 22.5)} fill={color} />
        <g transform="translate(50 50.5) scale(0.7) translate(-50 -49)">
          <circle cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke={inner} strokeWidth={RING.w} />
          <Seed {...SEED_AT} fill={inner} />
        </g>
      </svg>
      <Wordmark size={size} color={color} />
    </span>
  );
}

/* ── Pattern ──────────────────────────────────────────── */

/** Adire-inspired repeat built from the mark: rings with pepper seeds, alternating with a
 *  ring of eight resist-dots, on a 48-unit tile. Use at low opacity on cream or night. */
export function Pattern({ width = 400, height = 200, color = C.accent, tile = 48 }: { width?: number | string; height?: number | string; color?: string; tile?: number }) {
  const id = useId().replace(/:/g, "");
  const seeds = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return [Math.round((36 + Math.cos(a) * 7.5) * 100) / 100, Math.round((36 + Math.sin(a) * 7.5) * 100) / 100] as const;
  });
  return (
    <svg width={width} height={height} aria-hidden style={{ display: "block" }}>
      <defs>
        <pattern id={`${id}-p`} width={tile} height={tile} patternUnits="userSpaceOnUse" viewBox="0 0 48 48">
          {/* motif A: the mark, small */}
          <circle cx="12" cy="10.5" r="5.6" fill="none" stroke={color} strokeWidth="2.4" />
          <Seed x={12} y={20.5} r={2.6} fill={color} />
          {/* motif B: ring of resist dots around a seed */}
          {seeds.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.25" fill={color} />
          ))}
          <circle cx="36" cy="36" r="1.9" fill={color} />
          {/* stitch lines tying the grid together */}
          <path d="M30 10.5H42M12 30V42" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeDasharray="0.1 3.9" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-p)`} />
    </svg>
  );
}

/* ── Delivery box ─────────────────────────────────────── */

/** The Ọjà box in three-quarter view: kraft card, red sleeve with the logo, gold pepper-pack sticker. */
export function BoxIllustration({ width = 320 }: { width?: number }) {
  const ink = C.ink;
  const sw = 1.75;
  const line = { stroke: ink, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  // Side face maps (u, v) → (208 + u, v − 0.3889u): a 72-wide face receding up-right.
  const side = "matrix(1 -0.3889 0 1 208 0)";
  return (
    <svg width={width} height={(width * 240) / 320} viewBox="0 0 320 240" role="img" aria-label="Ọjà delivery box with a pepper pack">
      {/* ground shadow */}
      <ellipse cx="166" cy="216" rx="128" ry="9" fill={ink} opacity="0.10" />

      {/* top */}
      <path d="M48 100L120 72H280L208 100Z" fill={C.kraft} {...line} />
      <path d="M48 100L120 72H280L208 100Z" fill="#fff" opacity="0.22" />
      {/* flap seam + tape */}
      <path d="M76.3 89H236.3L251.7 83H91.7Z" fill={C.surface} opacity="0.45" />
      <path d="M84 86H244" {...line} strokeWidth={1.25} />

      {/* front */}
      <rect x="48" y="100" width="160" height="112" fill={C.kraft} {...line} />
      {/* side */}
      <g transform={side}>
        <rect x="0" y="100" width="72" height="112" fill={C.kraftShade} {...line} />
      </g>

      {/* red sleeve, front + side */}
      <rect x="48" y="124" width="160" height="40" fill={C.accent} />
      <g transform={side}>
        <rect x="0" y="124" width="72" height="40" fill={C.accent} />
        <rect x="0" y="124" width="72" height="40" fill="#000" opacity="0.16" />
      </g>
      <path d="M48 124H208L280 96M48 164H208L280 136" fill="none" {...line} />

      {/* logo on the sleeve */}
      <g transform="translate(66 129) scale(0.3)">
        <circle cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke={C.surface} strokeWidth={RING.w} />
        <Seed {...SEED_AT} fill={C.gold} />
      </g>
      <text x="101" y="150.5" fontFamily={oja.font.display} fontWeight={800} fontSize="21" letterSpacing="-0.9" fill={C.surface}>
        Ojà
      </text>
      <Seed x={108.6} y={155.6} r={2.3} fill={C.surface} />

      {/* line on the front, below the sleeve */}
      <text x="64" y="196" fontFamily={oja.font.text} fontWeight={600} fontSize="9.5" letterSpacing="0.2" fill={ink} opacity="0.72">
        Taste of home, in a box.
      </text>
      <path d="M64 176H112" stroke={ink} strokeWidth="1" opacity="0.35" />

      {/* this-way-up arrows, top-right of front */}
      <g {...line} strokeWidth={1.25} fill="none" opacity="0.6">
        <path d="M184 196V184M180.5 187.5L184 184L187.5 187.5" />
        <path d="M194 196V184M190.5 187.5L194 184L197.5 187.5" />
      </g>

      {/* pepper-pack sticker on the side face */}
      <g transform={side}>
        <rect x="8" y="174" width="56" height="26" rx="4" fill={C.gold} stroke={ink} strokeWidth={1.25} />
        <Seed x={17} y={187} r={4.2} fill={C.accent} />
        <text x="25" y="186" fontFamily={oja.font.text} fontWeight={800} fontSize="5.6" letterSpacing="0.4" fill={ink}>
          PEPPER
        </text>
        <text x="25" y="193.5" fontFamily={oja.font.text} fontWeight={800} fontSize="5.6" letterSpacing="0.4" fill={ink}>
          PACK
        </text>
      </g>

      {/* re-stroke outer silhouette on top so fills never cover the outline */}
      <path d="M48 100L120 72H280V184L208 212H48Z" fill="none" {...line} />
      <path d="M208 100V212M48 100H208L280 72" fill="none" {...line} />
    </svg>
  );
}
