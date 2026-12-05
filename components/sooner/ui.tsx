 
import type { CSSProperties, ReactNode } from "react";
import { Check, ChevronLeft, AlertTriangle, Info, Phone as PhoneIcon } from "lucide-react";
import { sooner } from "./tokens";
import { SAFE_TOP, SAFE_BOTTOM } from "@/components/cs/Phone";

const C = sooner.color;
const G = sooner.space.gutter;

export const photo = (f: string) => `/sooner/photos/${f}`;

/* ── Layout ─────────────────────────────────────────────── */

export function Screen({ children, bg = C.surface, style }: { children: ReactNode; bg?: string; style?: CSSProperties }) {
  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: bg, paddingTop: SAFE_TOP, paddingBottom: SAFE_BOTTOM, fontFamily: sooner.font.text, color: C.ink, ...style }}
    >
      {children}
    </div>
  );
}

export function Body({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div className="flex-1 overflow-hidden" style={{ padding: `0 ${G}px`, ...style }}>{children}</div>;
}

/** Funnel header: back, a labelled progress bar ("Step 4 of 11"), and an optional section name. */
export function FunnelBar({ step, total, section }: { step: number; total: number; section?: string }) {
  const pct = Math.max(0, Math.min(1, step / total));
  return (
    <div style={{ padding: `6px ${G}px 20px` }}>
      <div className="flex items-center justify-between" style={{ height: 44 }}>
        <span className="inline-flex items-center gap-[2px]" style={{ fontSize: 17, fontWeight: 500, color: C.accent, marginLeft: -6 }}>
          <ChevronLeft size={24} strokeWidth={1.75} /> Back
        </span>
        <span style={{ ...sooner.type.small, color: C.muted }}>Step {step} of {total}</span>
      </div>
      <div className="rounded-full overflow-hidden" style={{ height: 6, background: C.line, marginTop: 8 }}>
        <div style={{ width: `${pct * 100}%`, height: "100%", background: C.accent, borderRadius: 999 }} />
      </div>
      {section && <p style={{ ...sooner.type.micro, color: C.accent, textTransform: "uppercase", marginTop: 20 }}>{section}</p>}
    </div>
  );
}

/** Plain nav header for non-funnel screens. */
export function NavBar({ title, back = true, right }: { title?: string; back?: boolean; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between" style={{ height: 44, padding: `0 ${G}px`, margin: "6px 0 8px" }}>
      <span className="inline-flex items-center gap-[2px]" style={{ fontSize: 17, fontWeight: 500, color: C.accent, marginLeft: -6, minWidth: 70, visibility: back ? "visible" : "hidden" }}>
        <ChevronLeft size={24} strokeWidth={1.75} /> Back
      </span>
      {title && <span style={{ fontSize: 17, fontWeight: 600 }}>{title}</span>}
      <span style={{ minWidth: 70, textAlign: "right" }}>{right}</span>
    </div>
  );
}

export function BottomBar({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div style={{ padding: `12px ${G}px 12px` }}>
      {note && <p style={{ ...sooner.type.small, color: C.muted, textAlign: "center", marginBottom: 12 }}>{note}</p>}
      <div className="flex flex-col gap-[10px]">{children}</div>
    </div>
  );
}

/* ── Type ──────────────────────────────────────────────── */

export function Eyebrow({ children, color = C.accent }: { children: ReactNode; color?: string }) {
  return <p style={{ ...sooner.type.micro, textTransform: "uppercase", color, marginBottom: 10 }}>{children}</p>;
}

export function Title({ children, size = "title", style }: { children: ReactNode; size?: "hero" | "title" | "heading"; style?: CSSProperties }) {
  const serif = size !== "heading";
  return <h2 style={{ fontFamily: serif ? sooner.font.display : sooner.font.text, fontVariationSettings: serif ? '"SOFT" 50, "opsz" 72' : undefined, ...sooner.type[size], color: C.ink, margin: 0, ...style }}>{children}</h2>;
}

export function Lead({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <p style={{ ...sooner.type.body, color: C.muted, marginTop: 10, ...style }}>{children}</p>;
}

/* ── Actions ───────────────────────────────────────────── */

export function PrimaryButton({ children, disabled, icon }: { children: ReactNode; disabled?: boolean; icon?: ReactNode }) {
  return (
    <div
      className="flex items-center justify-center gap-[10px]"
      style={{ height: 56, borderRadius: sooner.radius.button, background: disabled ? C.line : C.accent, color: disabled ? C.faint : C.accentInk, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}
    >
      {icon}{children}
    </div>
  );
}

export function SecondaryButton({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <div
      className="flex items-center justify-center gap-[10px]"
      style={{ height: 56, borderRadius: sooner.radius.button, background: C.card, border: `1px solid ${C.line}`, color: C.ink, fontSize: 17, fontWeight: 600 }}
    >
      {icon}{children}
    </div>
  );
}

export function TextLink({ children, color = C.accent }: { children: ReactNode; color?: string }) {
  return <span style={{ fontSize: 17, fontWeight: 600, color, textDecoration: "underline", textUnderlineOffset: 3 }}>{children}</span>;
}

/* ── Selection ─────────────────────────────────────────── */

function Tick({ on, shape = "circle" }: { on: boolean; shape?: "circle" | "square" }) {
  return (
    <span
      className="inline-flex items-center justify-center shrink-0"
      style={{ width: 26, height: 26, borderRadius: shape === "circle" ? 999 : 7, background: on ? C.accent : C.card, border: on ? "none" : `2px solid ${C.faint}` }}
    >
      {on && <Check size={16} strokeWidth={3} color="#fff" />}
    </span>
  );
}

/** Large tappable row. `multi` draws a checkbox instead of a radio. */
export function OptionRow({ label, sub, selected = false, multi = false, leading, trailing }: { label: ReactNode; sub?: ReactNode; selected?: boolean; multi?: boolean; leading?: ReactNode; trailing?: ReactNode }) {
  return (
    <div
      className="flex items-center gap-[14px]"
      style={{
        minHeight: 64, padding: "14px 16px", borderRadius: sooner.radius.card,
        background: selected ? C.accentTint : C.card, border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, margin: selected ? 0 : 1,
      }}
    >
      {leading}
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{label}</p>
        {sub && <p style={{ ...sooner.type.small, color: C.muted, marginTop: 3 }}>{sub}</p>}
      </div>
      {trailing ?? <Tick on={selected} shape={multi ? "square" : "circle"} />}
    </div>
  );
}

export function IconTile({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" | "amber" | "urgent" }) {
  const map = {
    neutral: { bg: C.surface, fg: C.ink },
    accent: { bg: C.accentTint, fg: C.accent },
    amber: { bg: C.amberTint, fg: C.amber },
    urgent: { bg: C.urgentTint, fg: C.urgent },
  }[tone];
  return <span className="inline-flex items-center justify-center shrink-0" style={{ width: 44, height: 44, borderRadius: 12, background: map.bg, color: map.fg }}>{children}</span>;
}

export function Chip({ children, selected = false, icon }: { children: ReactNode; selected?: boolean; icon?: ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-[6px]"
      style={{ height: 44, padding: "0 16px", borderRadius: sooner.radius.chip, fontSize: 16, fontWeight: 600, background: selected ? C.accent : C.card, color: selected ? "#fff" : C.ink, border: `1px solid ${selected ? C.accent : C.line}` }}
    >
      {selected && <Check size={16} strokeWidth={2.5} />}{icon}{children}
    </span>
  );
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" | "amber" | "urgent" }) {
  const map = {
    neutral: { bg: C.surface, fg: C.ink },
    accent: { bg: C.accentTint, fg: C.accent },
    amber: { bg: C.amberTint, fg: C.amber },
    urgent: { bg: C.urgentTint, fg: C.urgent },
  }[tone];
  return <span className="inline-flex items-center gap-[5px]" style={{ height: 26, padding: "0 10px", borderRadius: 999, fontSize: 13, fontWeight: 600, background: map.bg, color: map.fg }}>{children}</span>;
}

export function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, padding: 16, ...style }}>{children}</div>;
}

/** iOS-style switch. */
export function Toggle({ on }: { on: boolean }) {
  return (
    <span className="inline-flex shrink-0 rounded-full" style={{ width: 51, height: 31, padding: 2, background: on ? C.accent : "#D6D6D0", justifyContent: on ? "flex-end" : "flex-start" }}>
      <span className="rounded-full" style={{ width: 27, height: 27, background: "#fff", boxShadow: "0 2px 4px rgba(0,0,0,.18)" }} />
    </span>
  );
}

/** Segmented control. */
export function Segmented({ options, value }: { options: string[]; value: string }) {
  return (
    <div className="flex" style={{ background: "#ECECE6", borderRadius: 12, padding: 3 }}>
      {options.map((o) => (
        <span key={o} className="flex-1 text-center" style={{ height: 38, lineHeight: "38px", borderRadius: 10, fontSize: 15, fontWeight: 600, background: o === value ? C.card : "transparent", boxShadow: o === value ? "0 1px 3px rgba(0,0,0,.12)" : undefined, color: o === value ? C.ink : C.muted }}>{o}</span>
      ))}
    </div>
  );
}

/** Callout. `safety` is the red-bordered "call 111 / 999" safety-netting block used on every symptom screen. */
export function Notice({ children, tone = "info", title }: { children: ReactNode; tone?: "info" | "amber" | "safety"; title?: string }) {
  const map = {
    info: { bg: C.accentTint, fg: C.accent, icon: <Info size={20} strokeWidth={1.75} /> },
    amber: { bg: C.amberTint, fg: C.amber, icon: <AlertTriangle size={20} strokeWidth={1.75} /> },
    safety: { bg: C.urgentTint, fg: C.urgent, icon: <PhoneIcon size={20} strokeWidth={1.75} /> },
  }[tone];
  return (
    <div className="flex gap-[12px]" style={{ background: map.bg, borderRadius: 14, padding: "14px 16px", borderLeft: tone === "safety" ? `4px solid ${C.urgent}` : undefined }}>
      <span style={{ color: map.fg, marginTop: 1 }}>{map.icon}</span>
      <div style={{ ...sooner.type.small, color: C.ink }}>
        {title && <p style={{ fontWeight: 700, marginBottom: 2 }}>{title}</p>}
        {children}
      </div>
    </div>
  );
}

export function Field({ label, value, placeholder, focused = false, trailing, hint }: { label: string; value?: string; placeholder?: string; focused?: boolean; trailing?: ReactNode; hint?: string }) {
  return (
    <div>
      <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{label}</p>
      {hint && <p style={{ ...sooner.type.small, color: C.muted, marginBottom: 8 }}>{hint}</p>}
      <div
        className="flex items-center justify-between"
        style={{ height: 54, padding: "0 16px", borderRadius: sooner.radius.field, background: C.card, border: `${focused ? 2 : 1}px solid ${focused ? C.accent : C.line}`, margin: focused ? 0 : 1 }}
      >
        <span style={{ fontSize: 17, color: value ? C.ink : C.faint }}>{value ?? placeholder}</span>
        {trailing}
      </div>
    </div>
  );
}

/** Sooner wordmark (placeholder until the brand agent replaces Brand.tsx's Logo). */
export function Wordmark({ size = 26, color = C.ink }: { size?: number; color?: string }) {
  return (
    <span style={{ fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 100, "opsz" 72', fontWeight: 600, fontSize: size, letterSpacing: "-0.03em", color, lineHeight: 1 }}>
      Sooner
    </span>
  );
}
