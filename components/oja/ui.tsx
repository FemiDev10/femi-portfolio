/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import { ArrowBigUp, Check, ChevronLeft, Delete, Globe, Mic, X } from "lucide-react";
import { oja } from "./tokens";
import { SAFE_TOP, SAFE_BOTTOM } from "@/components/cs/Phone";

const C = oja.color;
const G = oja.space.gutter;

export const photo = (f: string) => `/oja/photos/${f}`;

/* ── Layout ─────────────────────────────────────────────── */

/** Full-screen wrapper. Pads for the status bar and home indicator, stacks children vertically. */
export function Screen({ children, bg = C.surface, style }: { children: ReactNode; bg?: string; style?: CSSProperties }) {
  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: bg, paddingTop: SAFE_TOP, paddingBottom: SAFE_BOTTOM, fontFamily: oja.font.text, color: C.ink, ...style }}
    >
      {children}
    </div>
  );
}

/** Scrollable-looking body area between the top bar and bottom bar. Content that would overflow is clipped. */
export function Body({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div className="flex-1 overflow-hidden" style={{ padding: `0 ${G}px`, ...style }}>{children}</div>;
}

/** Funnel header: back chevron, step counter, close, and a segmented progress bar. */
export function FunnelBar({ step, total, label }: { step: number; total: number; label?: string }) {
  return (
    <div style={{ padding: `6px ${G}px 16px` }}>
      <div className="flex items-center justify-between" style={{ height: 44 }}>
        <IconButton><ChevronLeft size={22} strokeWidth={1.75} /></IconButton>
        <span style={{ ...oja.type.small, color: C.muted }}>{label ?? `Step ${step} of ${total}`}</span>
        <IconButton><X size={20} strokeWidth={1.75} /></IconButton>
      </div>
      <div className="flex gap-[4px]" style={{ marginTop: 6 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className="flex-1 rounded-full" style={{ height: 4, background: i < step ? C.accent : C.line }} />
        ))}
      </div>
    </div>
  );
}

function IconButton({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "light" }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full"
      style={{ width: 40, height: 40, background: tone === "light" ? "rgba(255,255,255,.92)" : C.card, border: `1px solid ${C.line}`, color: C.ink }}
    >
      {children}
    </span>
  );
}
export { IconButton };

/** Pinned bottom area with the primary action. */
export function BottomBar({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div style={{ padding: `12px ${G}px 12px`, background: "transparent" }}>
      {note && <p style={{ ...oja.type.small, color: C.muted, textAlign: "center", marginBottom: 12 }}>{note}</p>}
      <div className="flex flex-col gap-[10px]">{children}</div>
    </div>
  );
}

/* ── Type ──────────────────────────────────────────────── */

export function Eyebrow({ children, color = C.accent }: { children: ReactNode; color?: string }) {
  return <p style={{ ...oja.type.micro, textTransform: "uppercase", color, marginBottom: 8 }}>{children}</p>;
}

export function Title({ children, size = "title", style }: { children: ReactNode; size?: "hero" | "title" | "heading"; style?: CSSProperties }) {
  return <h2 style={{ fontFamily: oja.font.display, ...oja.type[size], color: C.ink, margin: 0, ...style }}>{children}</h2>;
}

export function Lead({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <p style={{ ...oja.type.body, color: C.muted, marginTop: 8, ...style }}>{children}</p>;
}

/* ── Actions ───────────────────────────────────────────── */

export function PrimaryButton({ children, disabled }: { children: ReactNode; disabled?: boolean }) {
  return (
    <div
      className="flex items-center justify-center"
      style={{
        height: 56, borderRadius: oja.radius.button, background: disabled ? C.line : C.accent,
        color: disabled ? C.faint : C.accentInk, fontSize: 17, fontWeight: 650, letterSpacing: "-0.01em",
      }}
    >
      {children}
    </div>
  );
}

export function SecondaryButton({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <div
      className="flex items-center justify-center gap-[10px]"
      style={{ height: 56, borderRadius: oja.radius.button, background: C.card, border: `1px solid ${C.line}`, color: C.ink, fontSize: 16, fontWeight: 600 }}
    >
      {icon}{children}
    </div>
  );
}

export function TextLink({ children }: { children: ReactNode }) {
  return <span style={{ fontSize: 15, fontWeight: 600, color: C.ink, textDecoration: "underline", textUnderlineOffset: 3 }}>{children}</span>;
}

/* ── Selection ─────────────────────────────────────────── */

function CheckBadge({ on }: { on: boolean }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full shrink-0"
      style={{ width: 22, height: 22, background: on ? C.accent : "transparent", border: on ? "none" : `1.5px solid ${C.line}` }}
    >
      {on && <Check size={14} strokeWidth={3} color="#fff" />}
    </span>
  );
}

/** A tappable row: optional leading thumb/icon, label, sub-label, selected state. */
export function OptionRow({ label, sub, selected = false, leading, trailing }: { label: ReactNode; sub?: ReactNode; selected?: boolean; leading?: ReactNode; trailing?: ReactNode }) {
  return (
    <div
      className="flex items-center gap-[12px]"
      style={{
        minHeight: 64, padding: "10px 14px", borderRadius: oja.radius.card,
        background: selected ? C.accentTint : C.card, border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`,
        margin: selected ? 0 : 1, // keeps size identical between 1px and 2px borders
      }}
    >
      {leading}
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: 16, lineHeight: "20px", fontWeight: 600, color: C.ink }}>{label}</p>
        {sub && <p style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>{sub}</p>}
      </div>
      {trailing ?? <CheckBadge on={selected} />}
    </div>
  );
}

/** A photo tile for picking dishes/cuisines. Photo on top, label below. */
export function PhotoTile({ src, label, sub, selected = false, height = 116 }: { src: string; label: string; sub?: string; selected?: boolean; height?: number }) {
  return (
    <div
      className="relative overflow-hidden"
      style={{ borderRadius: oja.radius.card, background: C.card, border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, margin: selected ? 0 : 1 }}
    >
      <img src={photo(src)} alt="" style={{ width: "100%", height, objectFit: "cover", display: "block" }} />
      <div style={{ padding: "9px 12px 11px" }}>
        <p style={{ fontSize: 15, lineHeight: "19px", fontWeight: 600 }}>{label}</p>
        {sub && <p style={{ ...oja.type.small, color: C.muted, marginTop: 1 }}>{sub}</p>}
      </div>
      <span className="absolute" style={{ top: 8, right: 8 }}>
        {selected ? <CheckBadge on /> : <span className="inline-block rounded-full" style={{ width: 22, height: 22, background: "rgba(255,255,255,.9)", border: `1.5px solid ${C.line}` }} />}
      </span>
    </div>
  );
}

/** Pill chip, used for multi-select tags (ingredients to avoid, flavours). */
export function Chip({ children, selected = false, icon }: { children: ReactNode; selected?: boolean; icon?: ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-[6px]"
      style={{
        height: 40, padding: "0 14px", borderRadius: oja.radius.chip, fontSize: 15, fontWeight: 600,
        background: selected ? C.ink : C.card, color: selected ? "#fff" : C.ink, border: `1px solid ${selected ? C.ink : C.line}`,
      }}
    >
      {icon}{children}
    </span>
  );
}

/** Small label tag on cards (e.g. "Veg", "30 min"). */
export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "leaf" | "accent" | "dark" }) {
  const map = {
    neutral: { bg: C.surface, fg: C.ink },
    leaf: { bg: C.leafTint, fg: C.leaf },
    accent: { bg: C.accentTint, fg: C.accent },
    dark: { bg: "rgba(30,22,17,.78)", fg: "#fff" },
  }[tone];
  return (
    <span className="inline-flex items-center gap-[4px]" style={{ height: 24, padding: "0 8px", borderRadius: 6, fontSize: 12, fontWeight: 650, background: map.bg, color: map.fg }}>
      {children}
    </span>
  );
}

/** Spice level: 0–4 chilli pips. */
export function Spice({ level, size = 10 }: { level: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-[3px]" aria-label={`Spice ${level} of 4`}>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="inline-block rounded-full" style={{ width: size, height: size, background: i < level ? C.accent : C.line }} />
      ))}
    </span>
  );
}

/** Labelled text field. */
export function Field({ label, value, placeholder, focused = false, trailing }: { label: string; value?: string; placeholder?: string; focused?: boolean; trailing?: ReactNode }) {
  return (
    <div>
      <p style={{ ...oja.type.small, color: C.muted, marginBottom: 6 }}>{label}</p>
      <div
        className="flex items-center justify-between"
        style={{ height: 52, padding: "0 14px", borderRadius: 12, background: C.card, border: `${focused ? 2 : 1}px solid ${focused ? C.ink : C.line}`, margin: focused ? 0 : 1 }}
      >
        <span style={{ fontSize: 16, color: value ? C.ink : C.faint }}>{value ?? placeholder}</span>
        {trailing}
      </div>
    </div>
  );
}

/** Ọjà wordmark. The dot under the O is the brand's pepper seed. */
export function Wordmark({ size = 28, color = C.ink }: { size?: number; color?: string }) {
  return (
    <span style={{ fontFamily: oja.font.display, fontWeight: 800, fontSize: size, letterSpacing: "-0.04em", color, lineHeight: 1 }}>
      Ọjà
    </span>
  );
}

/* ── added by arrival screens designer ── */

/** iOS system keyboard (light), drawn to the bottom edge of the 390×844 canvas, home-indicator
 *  area included. Place it as the last child of <Screen> with `marginBottom: -SAFE_BOTTOM`
 *  handled internally. `caps` shows upper-case letters (postcode fields); `email` swaps the
 *  space row for "@ ." keys. `suggestions` fills the QuickType bar (max 3). Total height 336. */
export function Keyboard({ caps = false, email = false, suggestions = [], action = "return" }: { caps?: boolean; email?: boolean; suggestions?: string[]; action?: string }) {
  const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r) => (caps ? r.toUpperCase() : r).split(""));
  const SYS = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif";
  const key = (w: number | string, dark = false): CSSProperties => ({
    width: w, height: 42, borderRadius: 5, background: dark ? "#ABB0BA" : "#FFFFFF",
    boxShadow: "0 1px 0 rgba(0,0,0,.30)", display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: SYS, color: "#000", flexShrink: 0,
  });
  const letter: CSSProperties = { fontSize: 23, fontWeight: 400, lineHeight: 1 };
  const slots = [suggestions[0], suggestions[1], suggestions[2]];
  return (
    <div style={{ marginBottom: -SAFE_BOTTOM, background: "#D1D4DB", height: 336, padding: "0 3px", fontFamily: SYS, flexShrink: 0 }} aria-hidden>
      {/* QuickType bar */}
      <div className="flex items-center" style={{ height: 44 }}>
        {slots.map((s, i) => (
          <div key={i} className="flex flex-1 items-center justify-center" style={{ height: 30, borderLeft: i ? "1px solid rgba(0,0,0,.14)" : "none", fontSize: 16, color: "#000" }}>
            {s ? (i === 1 ? <span style={{ fontWeight: 500 }}>&ldquo;{s}&rdquo;</span> : s) : null}
          </div>
        ))}
      </div>
      <div className="flex flex-col" style={{ gap: 12, paddingTop: 4 }}>
        <div className="flex justify-center" style={{ gap: 6 }}>
          {rows[0].map((k) => <span key={k} style={{ ...key(32.4), ...letter }}>{k}</span>)}
        </div>
        <div className="flex justify-center" style={{ gap: 6 }}>
          {rows[1].map((k) => <span key={k} style={{ ...key(32.4), ...letter }}>{k}</span>)}
        </div>
        <div className="flex items-center" style={{ gap: 6 }}>
          <span style={{ ...key(42, !caps), background: caps ? "#FFFFFF" : "#ABB0BA" }}>
            <ArrowBigUp size={20} strokeWidth={1.75} fill={caps ? "#000" : "none"} />
          </span>
          <span className="flex flex-1 justify-center" style={{ gap: 6, padding: "0 7px" }}>
            {rows[2].map((k) => <span key={k} style={{ ...key(32.4), ...letter }}>{k}</span>)}
          </span>
          <span style={key(42, true)}><Delete size={20} strokeWidth={1.75} /></span>
        </div>
        <div className="flex items-center" style={{ gap: 6 }}>
          <span style={{ ...key(88, true), fontSize: 16 }}>123</span>
          {email ? (
            <>
              <span style={{ ...key("auto"), flex: 1, fontSize: 16 }}>space</span>
              <span style={{ ...key(42), ...letter, fontSize: 18 }}>@</span>
              <span style={{ ...key(42), ...letter }}>.</span>
            </>
          ) : (
            <span style={{ ...key("auto"), flex: 1, fontSize: 16 }}>space</span>
          )}
          <span style={{ ...key(88, true), fontSize: 16, ...(action === "return" ? {} : { background: "#0A84FF", color: "#fff" }) }}>{action}</span>
        </div>
      </div>
      {/* globe + dictation row */}
      <div className="flex items-center justify-between" style={{ padding: "14px 20px 0", color: "#50555C" }}>
        <Globe size={25} strokeWidth={1.5} />
        <Mic size={25} strokeWidth={1.5} />
      </div>
    </div>
  );
}

/* ── added by kitchen-screens agent ── */

/** iOS-style switch, 51×31. On = accent track; the knob position shows state, so it never relies on colour alone. */
export function Toggle({ on = false }: { on?: boolean }) {
  return (
    <span
      role="switch"
      aria-checked={on}
      className="relative inline-block shrink-0 rounded-full"
      style={{ width: 51, height: 31, background: on ? oja.color.accent : oja.color.line }}
    >
      <span
        className="absolute rounded-full"
        style={{ top: 2, left: on ? 22 : 2, width: 27, height: 27, background: "#fff", boxShadow: "0 3px 8px rgba(0,0,0,.15), 0 1px 1px rgba(0,0,0,.16)" }}
      />
    </span>
  );
}
