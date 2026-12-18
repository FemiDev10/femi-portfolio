"use client";

/* Last Things: a concept for UK banks (no bank named or imitated) that helps someone sort out the money of a
   person who has died.

   Visual system: docs/design-system/README.md.
   - White page with no boxes on it: rows and dividers only. No grey fills, no violet.
   - The one thing you are acting on sits on ink (STAGE): the sheet, the next card, the payment. One per screen.
   - Figures and titles are bold (700), row names 600. The pound sign is smaller and quieter than the number.
   - Each job owns a hue (field.tsx) that pours in from the edge while you're in it: certificate orange, payments blue,
     funeral rose, probate teal. The person who died has their own. Companies and relatives bring their own colour too.
   - The question sits in the colour at the top; the answers sit low, by the thumb. The open answer is big, the rest fold to a line.
   - One header for every screen (Bar): buttons start 22pt under the island, content starts TOP below the bar.
   - Who died is never assumed: copy is written with {tokens} and filled in by people.ts.
   - Sheets say "You are …" back to the person. Status is one word. Errors are a muted row, never a red banner.
   - Status is also a shape (filled tick, ring with dot, empty ring, dotted ring), never colour alone.
   Research basis per screen: docs/case-studies/last-things/literature-review.md (themes 1 to 7). */

import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useId, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, animate, motion, useInView, useMotionValue, useTransform, useReducedMotion } from "framer-motion";
import type { ScreenDef } from "@/components/cs/types";
import { SAFE_TOP, SAFE_BOTTOM } from "@/components/cs/Phone";
import { PEOPLE, WHEEL, ageOf, tell, type Person, type Rel } from "./people";
import { Field, JOB, JobReel, RubReveal, Steps, ownHue, type Hue, type Job } from "./field";
import { PullApart } from "./pull";
import { Company, Face, RELATIVES, hasMark, type Relative } from "./marks";
import { grantDate, GrantRuler, RelationWheel, YearMark } from "./craft";
import {
  ChevronLeft, X, Search, ChevronRight, ChevronDown, ChevronsDown, Check, Camera, Keyboard, Mail, Phone as PhoneIcon, User, FileText,
  ScrollText, MapPin, Landmark, Lock, Users, MessageCircle, Repeat, Clock, ArrowUpRight, Copy, CalendarDays, Undo2,
  CircleCheck, Info, ShieldCheck, Flower2, Scale, ScanFace, UserPlus, ArrowUp, Plus,
} from "lucide-react";

/* ── tokens ─────────────────────────────────────────────── */

/* Motion: ease-out for enter/exit, ease-in-out for on-screen moves, the drawer curve for sheets. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

type Theme = { page: string; group: string; edge: string; line: string; text: string; muted: string; accent: string; in: string; out: string; needs: string; btnBg: string; btnFg: string; outline: string; dark: boolean };
const LIGHT: Theme = { page: "#FFFFFF", group: "#FFFFFF", edge: "#E8E8E8", line: "rgba(0,0,0,.07)", text: "#171717", muted: "rgba(20,20,22,.78)", accent: "#171717", in: "#1F7A4D", out: "#111214", needs: "#A4500B", btnBg: "#171717", btnFg: "#FFFFFF", outline: "rgba(0,0,0,.14)", dark: false };
const DARK: Theme = { page: "#111214", group: "#111214", edge: "rgba(255,255,255,.12)", line: "rgba(255,255,255,.08)", text: "#F4F4F5", muted: "rgba(244,244,245,.6)", accent: "#F4F4F5", in: "#4CC38A", out: "#F4F4F5", needs: "#F0B46A", btnBg: "#E8E8EA", btnFg: "#111214", outline: "rgba(255,255,255,.18)", dark: true };
const ThemeCtx = createContext<Theme>(LIGHT);
const useT = () => useContext(ThemeCtx);
/** A surface is the page colour with a hairline edge, never a grey fill (learned from Snack's stats cards on ch.sh). */
const surf = (t: Theme): CSSProperties => ({ background: t.group, boxShadow: `inset 0 0 0 1px ${t.edge}${t.dark ? "" : ", 0 1px 2px rgba(0,0,0,.04)"}` });

/** Shared with the case-study page and the prototype frame. */
export const C = {
  paper: LIGHT.page,
  ink: LIGHT.text,
  ink2: LIGHT.muted,
  graphite: "#A3A4AA",
  rule: "#E6E6E8",
  wash: LIGHT.group,
  group: LIGHT.group,
  accent: LIGHT.accent,
  moss: LIGHT.in,
  ochre: LIGHT.needs,
  out: LIGHT.out,
  scrim: "rgba(0,0,0,.45)",
  night: DARK.page,
  onNight: DARK.text,
  onNight2: DARK.muted,
  lamp: DARK.needs,
  sage: DARK.in,
  nightRule: DARK.line,
};
const SANS = "var(--font-lt-sans), -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";
const TAB: CSSProperties = { fontVariantNumeric: "proportional-nums" };
/** The lit stage: one object at a time sits on ink, everything else stays on white. */
const STAGE: Theme = { ...DARK, page: "#111214", group: "#1D1E21", edge: "transparent" };
const STAGE_ON_DARK: Theme = { ...STAGE, page: "#1D1E21", group: "#292A2E" };
const PRESS = "transition-opacity duration-150 active:opacity-55 [-webkit-tap-highlight-color:transparent]";

/* ── the people and the money (sample data, nothing real) ── */

export const P = {
  died: "28 November 2026",
  you: "Tolu",
  current: "£5,212.80",
  saver: "£54,000.00",
  total: "£59,212.80",
  funeral: "£4,180.00",
  funeralHome: "Hartley & Sons",
};

type Pay = { id: string; name: string; how: string; amt: number; next: string; group: "stop" | "tell" | "tuo" | "family"; credit?: boolean };
export const PAYMENTS: Pay[] = [
  { id: "sky", name: "Sky", how: "Direct Debit, monthly on the 3rd", amt: 46, next: "3 Jan", group: "stop" },
  { id: "gym", name: "PureGym", how: "Card, monthly on the 6th", amt: 24.99, next: "6 Jan", group: "stop" },
  { id: "spotify", name: "Spotify", how: "Card, monthly on the 19th", amt: 11.99, next: "19 Dec", group: "stop" },
  { id: "rnli", name: "RNLI", how: "Direct Debit, monthly on the 1st", amt: 10, next: "1 Jan", group: "stop" },
  { id: "aviva", name: "Aviva home insurance", how: "Direct Debit, monthly on the 9th", amt: 52.4, next: "9 Jan", group: "tell" },
  { id: "ee", name: "EE", how: "Direct Debit, monthly on the 12th", amt: 18, next: "12 Jan", group: "tell" },
  { id: "tvl", name: "TV Licence", how: "Direct Debit, monthly on the 15th", amt: 13.25, next: "15 Dec", group: "tell" },
  { id: "council", name: "Lewisham council tax", how: "Direct Debit, monthly on the 1st", amt: 142.18, next: "1 Jan", group: "tuo" },
  { id: "pension", name: "State Pension", how: "Paid in every 4 weeks", amt: 739.6, next: "22 Dec", group: "tuo", credit: true },
  { id: "bola", name: "Bola Adeyemi", how: "Standing order, monthly on the 25th", amt: 100, next: "25 Dec", group: "family" },
];
const outgoing = PAYMENTS.filter((p) => !p.credit);
const monthlyOut = (stopped: string[]) => outgoing.filter((p) => !stopped.includes(p.id)).reduce((a, p) => a + p.amt, 0);
const gbp = (n: number) => "£" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ── navigation and live state for the clickable prototype (inert in the lab and strips) ── */

export type Step = "welcome" | "relation" | "role" | "naming" | "verify" | "home" | "payments" | "cert" | "funeral" | "funeralSent" | "probate" | "chat" | "helper" | "pause" | "who";
export const NavContext = createContext<(s: Step) => void>(() => {});
const useGo = () => useContext(NavContext);
type Live = { person: Person; setRel: (r: Rel) => void; noWill: boolean; setNoWill: (v: boolean) => void; cert: boolean; paid: boolean; stopped: string[]; stop: (id: string) => void; unstop?: (id: string) => void; name?: string; setName?: (n: string) => void; sheet: string | null; setSheet: (id: string | null) => void } | null;
export const LiveContext = createContext<Live>(null);

/** Whose screens these are, outside the prototype. The case study shows more than one person. */
const PersonCtx = createContext<Person>(PEOPLE.dad);
function usePerson() {
  const live = useContext(LiveContext);
  const fixed = useContext(PersonCtx);
  return live?.person ?? fixed;
}
function useNoWill() {
  const live = useContext(LiveContext);
  const person = usePerson();
  return live?.noWill ?? person.noWill;
}
/** The name the user chose on the naming screen. Legal documents keep the full name. */
function useName() {
  const live = useContext(LiveContext);
  const person = usePerson();
  return live?.name ?? person.name;
}
function Nm() {
  return <>{useName()}</>;
}
/** Fills {name}, {his}, {him}, {sorry}, {grant} and the rest for whoever died. */
function useNamed() {
  return tell(usePerson(), useName(), useNoWill());
}
/** Their payments: nobody under pension age has a State Pension coming in. */
function useOwnHue() {
  return ownHue(usePerson().tint);
}
function usePayments() {
  const age = ageOf(usePerson());
  return PAYMENTS.filter((p) => p.id !== "pension" || age >= 67);
}
function Mark({ size, quiet, onYear, children }: { size?: number; quiet?: boolean; onYear?: (y: number | null) => void; children?: ReactNode }) {
  const p = usePerson();
  return <YearMark key={p.rel} name={p.full} born={p.born} years={ageOf(p)} tint={p.tint} size={size} quiet={quiet} onYear={onYear}>{children}</YearMark>;
}

/* ── primitives ─────────────────────────────────────────── */

function Screen({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  const t = dark ? DARK : LIGHT;
  return (
    <ThemeCtx.Provider value={t}>
      <div className="absolute inset-0 flex flex-col" style={{ background: t.page, color: t.text, fontFamily: SANS, paddingTop: SAFE_TOP, paddingBottom: SAFE_BOTTOM, WebkitFontSmoothing: "antialiased", isolation: "isolate" }}>
        {children}
      </div>
    </ThemeCtx.Provider>
  );
}

/** A 40pt round button on the group surface: back, close, and the few top-right actions. */
function Round({ children, onClick, label }: { children: ReactNode; onClick?: () => void; label: string }) {
  const t = useT();
  return (
    <motion.button whileTap={{ scale: 0.94 }} transition={{ duration: 0.12, ease: EASE_OUT }} onClick={onClick} aria-label={label}
      className="flex shrink-0 items-center justify-center rounded-full [-webkit-tap-highlight-color:transparent]"
      style={{ width: 44, height: 44, color: t.text }}>
      {children}
    </motion.button>
  );
}

/** The one header. Buttons sit 22pt under the island (46 + 22 = 68); the title is always 17pt, centred, one line. */
const BAR = 62, TOP = 12;
function Bar({ left, title, right }: { left?: ReactNode; title?: ReactNode; right?: ReactNode }) {
  return (
    <div data-bar className="relative flex shrink-0 items-end justify-between" style={{ height: BAR, padding: "0 8px 6px" }}>
      <div className="flex" style={{ minWidth: 40 }}>{left}</div>
      {title && <div className="absolute flex items-center justify-center whitespace-nowrap" style={{ left: 64, right: 64, bottom: 8, height: 40, fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{title}</div>}
      <div className="flex items-center justify-end" style={{ gap: 2, minWidth: 40, minHeight: 40 }}>{right}</div>
    </div>
  );
}

/** A pushed screen: back or close on the left, a title or the onboarding stepper in the middle. */
function Top({ back, close, onBack, title, right, step }: { back?: boolean; close?: boolean; onBack?: () => void; title?: string; right?: ReactNode; step?: number }) {
  const name = useName();
  const label = close ? "Close" : back ? `Back to ${name}'s accounts` : "Back";
  return (
    <Bar left={<Round onClick={onBack} label={label}>{close ? <X size={19} strokeWidth={2} /> : <ChevronLeft size={21} strokeWidth={2} />}</Round>}
      title={step ? <Stepper n={step} /> : title} right={right} />
  );
}

/** A tab's own top bar: a title and nothing to go back to, because tabs are siblings, not children. */
function TabTop({ title, right }: { title: string; right?: ReactNode }) {
  return <Bar title={title} right={right} />;
}

/** Onboarding progress: four segments; the current one fills as the screen arrives. */
function Stepper({ n, of = 5 }: { n: number; of?: number }) {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <div role="progressbar" aria-valuemin={1} aria-valuemax={of} aria-valuenow={n} aria-valuetext={`Step ${n} of ${of}`} className="flex" style={{ gap: 4, width: 128 }}>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className="relative flex-1 overflow-hidden rounded-full" style={{ height: 4, background: t.dark ? "rgba(255,255,255,.14)" : "rgba(0,0,0,.12)" }}>
          {i < n && (
            <motion.span className="absolute inset-0 origin-left rounded-full" style={{ background: t.text }}
              initial={i === n - 1 && !reduce ? { scaleX: 0 } : false} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT }} />
          )}
        </span>
      ))}
    </div>
  );
}

/** The one bold line a screen may have: a decision. */
function Headline({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <h1 style={{ fontSize: 28, lineHeight: "34px", fontWeight: 700, letterSpacing: "-0.025em", maxWidth: 330, textWrap: "balance", ...style }}>{children}</h1>;
}

function Section({ children, right, style }: { children: ReactNode; right?: ReactNode; style?: CSSProperties }) {
  return (
    <div className="flex items-center justify-between" style={{ padding: "0 4px", marginBottom: 10, ...style }}>
      <h2 style={{ fontSize: 20, lineHeight: "26px", fontWeight: 700, letterSpacing: "-0.015em" }}>{children}</h2>
      {right}
    </div>
  );
}

function Muted({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const t = useT();
  return <p style={{ fontSize: 15, lineHeight: "21px", color: t.muted, ...style }}>{children}</p>;
}

/** Money in bold; the pence step back so the pounds read first. Digits roll when the value changes. */
function Amount({ value, size = 44, color }: { value: number; size?: number; color?: string }) {
  const reduce = useReducedMotion();
  const s = gbp(value);
  const chars = s.split("");
  return (
    <span role="text" aria-label={s} className="inline-flex" style={{ ...TAB, fontSize: size, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1, color, whiteSpace: "nowrap" }}>
      {chars.map((ch, i) => {
        const k = `${chars.length - i}`;
        const soft = size >= 28 && i >= chars.length - 3 ? 0.62 : 1;
        if (!/\d/.test(ch)) return <span key={k + ch} aria-hidden style={{ opacity: soft }}>{ch}</span>;
        const d = Number(ch);
        return (
          <span key={k} aria-hidden className="relative inline-block overflow-hidden" style={{ height: "1.06em", width: "0.6em", textAlign: "center", opacity: soft }}>
            <motion.span className="absolute inset-x-0 top-0 flex flex-col" initial={false} animate={{ y: `${-d * 1.06}em` }} transition={{ duration: reduce ? 0 : 0.6, ease: EASE_OUT }}>
              {"0123456789".split("").map((n) => <span key={n} style={{ height: "1.06em", lineHeight: "1.06em" }}>{n}</span>)}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/** A 40pt round mark: company initials, an icon, or a tick when done. */
function Avatar({ name, icon, size = 40, done, hue }: { name?: string; icon?: ReactNode; size?: number; done?: boolean; hue?: Hue }) {
  const t = useT();
  if (name && !done && hasMark(name)) return <Company name={name} size={size} />;
  if (name === "Bola Adeyemi" && !done) return <Face who={RELATIVES.bola} size={size} />;
  const letters = name ? name.replace(/&/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() : "";
  return (
    <span aria-hidden className="flex shrink-0 items-center justify-center rounded-full"
      style={{ width: size, height: size, background: done ? t.in : hue ? hue.ink : t.text, color: hue && !done ? "#fff" : t.page, fontSize: size * 0.36, fontWeight: 600 }}>
      {done ? <Check size={size * 0.5} strokeWidth={2.4} /> : icon ?? letters.slice(0, name && name.length > 3 ? 2 : 1)}
    </span>
  );
}

/** Rows with dividers and no box around them. */
function Group({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const kids = Children.toArray(children).filter(isValidElement) as ReactElement<{ first?: boolean }>[];
  return (
    <div style={{ margin: "0 -12px", ...style }}>
      {kids.map((k, i) => cloneElement(k, { first: i === 0 }))}
    </div>
  );
}

/** A details row: small line icon and muted label on the left, the value on the right. */
function Row({ icon, label, value, valueColor, onClick, first, copy }: { icon?: ReactNode; label: ReactNode; value?: ReactNode; valueColor?: string; onClick?: () => void; first?: boolean; copy?: boolean }) {
  const t = useT();
  const Tag = onClick ? "button" : "div";
  return (
    <Tag onClick={onClick} className={`block w-full text-left ${onClick ? PRESS : ""}`} style={{ padding: "0 16px" }}>
      <span className="flex items-center" style={{ minHeight: 52, gap: 10, borderTop: first ? "none" : `1px solid ${t.line}`, padding: "13px 0" }}>
        {icon && <span className="flex shrink-0" style={{ color: t.muted }}>{icon}</span>}
        <span className="shrink-0" style={{ fontSize: 16, lineHeight: "21px", color: t.muted }}>{label}</span>
        <span className="flex min-w-0 flex-1 items-center justify-end text-right" style={{ gap: 6, fontSize: 16, lineHeight: "21px", color: valueColor ?? t.text, ...TAB }}>
          {copy && <Copy size={15} strokeWidth={1.9} color={t.muted} aria-hidden className="shrink-0" />}
          <span className="min-w-0 truncate">{value}</span>
        </span>
      </span>
    </Tag>
  );
}

/** A row that is a sentence: muted line icon and text. Used for notes and for errors. */
function Note({ icon, children, first }: { icon: ReactNode; children: ReactNode; first?: boolean }) {
  const t = useT();
  return (
    <div style={{ padding: "0 16px" }}>
      <div className="flex items-start" style={{ gap: 10, padding: "14px 0", borderTop: first ? "none" : `1px solid ${t.line}`, color: t.muted }}>
        <span className="shrink-0" style={{ paddingTop: 2 }}>{icon}</span>
        <span style={{ fontSize: 16, lineHeight: "22px" }}>{children}</span>
      </div>
    </div>
  );
}

/** One amount in an amount group: avatar, the figure, what it is underneath. */
function Money({ avatar, top, sub }: { avatar: ReactNode; top: ReactNode; sub: ReactNode }) {
  const t = useT();
  return (
    <div className="flex items-center" style={{ gap: 14 }}>
      {avatar}
      <div className="min-w-0">
        <p style={{ fontSize: 19, lineHeight: "24px", fontWeight: 700, letterSpacing: "-0.02em", ...TAB }}>{top}</p>
        <p style={{ fontSize: 14, lineHeight: "19px", color: t.muted, marginTop: 1 }}>{sub}</p>
      </div>
    </div>
  );
}

/** "You are …" over from → to. The connector is the small double chevron. */
function AmountGroup(props: { lead?: ReactNode; from: ReactNode; to?: ReactNode }) {
  const t = useT();
  return <ThemeCtx.Provider value={t.dark ? STAGE_ON_DARK : STAGE}><AmountCard {...props} /></ThemeCtx.Provider>;
}
function AmountCard({ lead, from, to }: { lead?: ReactNode; from: ReactNode; to?: ReactNode }) {
  const t = useT();
  return (
    <div style={{ background: t.page, color: t.text, borderRadius: 28, padding: "20px 20px 22px" }}>
      {lead && <p style={{ fontSize: 15, color: t.muted, marginBottom: 16 }}>{lead}</p>}
      {from}
      {to && (
        <>
          <div style={{ width: 40, display: "flex", justifyContent: "center", padding: "9px 0", color: t.muted }}><ChevronsDown size={15} strokeWidth={2} aria-hidden /></div>
          {to}
        </>
      )}
    </div>
  );
}

/** Sheet-style header: avatar, title, meta line with a small status icon. */
function Head({ avatar, title, meta, metaIcon }: { avatar: ReactNode; title: ReactNode; meta: ReactNode; metaIcon?: ReactNode }) {
  const t = useT();
  return (
    <div className="flex items-center" style={{ gap: 14 }}>
      {avatar}
      <div className="min-w-0">
        <p style={{ fontSize: 22, lineHeight: "27px", fontWeight: 700, letterSpacing: "-0.02em" }}>{title}</p>
        <p className="flex items-center" style={{ gap: 5, fontSize: 14, lineHeight: "19px", color: t.muted, marginTop: 2, ...TAB }}>{metaIcon}{meta}</p>
      </div>
    </div>
  );
}

function Btn({ children, onClick, kind = "fill", icon }: { children: ReactNode; onClick?: () => void; kind?: "fill" | "line"; icon?: ReactNode }) {
  const t = useT();
  const fill = kind === "fill";
  return (
    <motion.button whileTap={{ scale: 0.97 }} transition={{ duration: 0.12, ease: EASE_OUT }} onClick={onClick}
      className="flex min-w-0 flex-1 items-center justify-center rounded-full [-webkit-tap-highlight-color:transparent]"
      style={{ height: 52, gap: 7, background: fill ? t.btnBg : t.page, color: fill ? t.btnFg : t.text, boxShadow: fill ? "none" : `inset 0 0 0 1px ${t.outline}`, fontSize: 16, fontWeight: 600 }}>
      {icon}{children}
    </motion.button>
  );
}

/** Bottom actions: one button full width, or a Cancel / Confirm pair at equal widths. */
function Actions({ children }: { children: ReactNode }) {
  return <div className="flex" style={{ padding: "12px 16px 8px", gap: 10 }}>{children}</div>;
}

function Chip({ children, onClick, on }: { children: ReactNode; onClick?: () => void; on?: boolean }) {
  const t = useT();
  return (
    <button onClick={onClick} role={on === undefined ? undefined : "radio"} aria-checked={on} className={`shrink-0 rounded-full ${PRESS}`}
      style={{ height: 38, padding: "0 16px", ...(on ? { background: t.btnBg } : surf(t)), color: on ? t.btnFg : t.text, fontSize: 15, fontWeight: 600 }}>
      {children}
    </button>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick?: () => void; label: string }) {
  const t = useT();
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="relative shrink-0 rounded-full after:absolute after:-inset-[7px] after:content-['']" style={{ width: 51, height: 31, background: on ? t.in : t.dark ? "#3A3B41" : "#DCDCDF", transition: "background .2s" }}>
      <span className="absolute left-[2px] top-[2px] rounded-full bg-white" style={{ width: 27, height: 27, transform: `translateX(${on ? 20 : 0}px)`, boxShadow: "0 2px 4px rgba(0,0,0,.18)", transition: "transform .2s cubic-bezier(0.23, 1, 0.32, 1)" }} />
    </button>
  );
}

type GlyphKind = "done" | "now" | "next" | "waiting" | "needs" | "stopped";
function Glyph({ kind, size = 18 }: { kind: GlyphKind; size?: number }) {
  const t = useT();
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="shrink-0">
      {kind === "done" && (<><circle cx={r} cy={r} r={r} fill={t.in} /><path d={`M${r - 3.6} ${r + 0.2} l2.5 2.5 l4.8 -5`} stroke={t.page} strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>)}
      {kind === "stopped" && (<><circle cx={r} cy={r} r={r - 0.75} fill="none" stroke={t.text} strokeWidth="1.5" /><path d={`M${r - 4} ${r} h8`} stroke={t.text} strokeWidth="1.8" strokeLinecap="round" /></>)}
      {kind === "now" && (<><circle cx={r} cy={r} r={r - 1} fill="none" stroke={t.text} strokeWidth="1.8" /><circle cx={r} cy={r} r={r * 0.34} fill={t.text} /></>)}
      {kind === "next" && <circle cx={r} cy={r} r={r - 1} fill="none" stroke={t.muted} strokeWidth="1.8" />}
      {kind === "waiting" && <circle cx={r} cy={r} r={r - 1} fill="none" stroke={t.muted} strokeWidth="1.8" strokeDasharray="2.2 2.6" />}
      {kind === "needs" && (<><circle cx={r} cy={r} r={r - 1} fill="none" stroke={t.needs} strokeWidth="1.8" /><path d={`M${r} 2 A${r - 2} ${r - 2} 0 0 1 ${r} ${size - 2} Z`} fill={t.needs} /></>)}
    </svg>
  );
}

/** The quiet, permanent way to a person (literature review theme 4, study principle 34). */
function Human() {
  const go = useGo();
  const t = useT();
  return (
    <button onClick={() => go("chat")} className={`flex w-full items-center text-left ${PRESS}`} style={{ gap: 12, padding: "14px 4px" }}>
      <Avatar icon={<AiMark size={18} />} size={36} />
      <span className="min-w-0 flex-1" style={{ fontSize: 15, lineHeight: "20px", color: t.muted }}>Ask about <Nm />&rsquo;s money in your own words. Answers straight away, or a person if you&rsquo;d rather.</span>
      <ChevronRight size={18} strokeWidth={2} color={t.muted} />
    </button>
  );
}

/** Tab bar: three icons, no labels; the active one sits in a group pill. */
function Tabs({ on }: { on: "home" | "payments" | "probate" }) {
  const go = useGo();
  const t = useT();
  const tabs = [
    { k: "home" as const, I: Landmark, label: "Accounts" },
    { k: "payments" as const, I: Repeat, label: "Payments" },
    { k: "probate" as const, I: Clock, label: "Probate" },
  ];
  return (
    <nav aria-label="Sections" className="absolute inset-x-0 flex items-center justify-around" style={{ bottom: 0, height: 50 + SAFE_BOTTOM, paddingBottom: SAFE_BOTTOM - 4, zIndex: 15, background: t.page, borderTop: `1px solid ${t.line}` }}>
      {tabs.map(({ k, I, label }) => (
        <button key={k} onClick={() => go(k)} aria-label={label} aria-current={on === k ? "page" : undefined} className="flex items-center justify-center rounded-full transition-colors duration-150"
          style={{ width: 88, height: 44, color: on === k ? t.text : t.muted, opacity: on === k ? 1 : 0.75 }}>
          <I size={23} strokeWidth={on === k ? 2.3 : 1.8} />
        </button>
      ))}
    </nav>
  );
}

/** Hold to confirm a large payment: linear fill while held, quick ease-out release. Keyboard and screen readers confirm on activate. */
function HoldBtn({ children, onDone, ms = 1200 }: { children: ReactNode; onDone: () => void; ms?: number }) {
  const t = useT();
  const reduce = useReducedMotion();
  const [held, setHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const start = () => { setHeld(true); timer.current = setTimeout(() => { setHeld(false); onDone(); }, reduce ? 300 : ms); };
  const cancel = () => { setHeld(false); if (timer.current) clearTimeout(timer.current); };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <button
      onPointerDown={start} onPointerUp={cancel} onPointerLeave={cancel} onPointerCancel={cancel}
      onClick={(e) => { if (e.detail === 0) onDone(); }} onContextMenu={(e) => e.preventDefault()}
      className="relative min-w-0 flex-1 overflow-hidden rounded-full select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
      style={{ height: 52, background: t.btnBg, color: t.btnFg, fontSize: 16, fontWeight: 600, transform: held ? "scale(0.97)" : "scale(1)", transition: "transform 160ms cubic-bezier(.23,1,.32,1)" }}>
      <span aria-hidden className="absolute inset-0" style={{ background: t.in, clipPath: held ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)", transition: held ? `clip-path ${reduce ? 300 : ms}ms linear` : "clip-path 200ms cubic-bezier(.23,1,.32,1)" }} />
      <span className="relative flex items-center justify-center" style={{ gap: 7 }}><ScanFace size={18} strokeWidth={2} />{children}</span>
    </button>
  );
}

const scroll = "flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

/* ══════════════════════════════════════════════════════════
   01 Tell us about a death: everything you'll need, up front (theme 3, learning costs)
   ══════════════════════════════════════════════════════════ */

function Welcome() {
  return <Screen><WelcomeBody /></Screen>;
}
const JOBS: Job[] = [
  { id: "pay", label: "Stop payments", icon: <Repeat size={36} strokeWidth={2.4} />, hue: JOB.pay },
  { id: "funeral", label: "Pay the funeral", icon: <Flower2 size={36} strokeWidth={2.2} />, hue: JOB.funeral },
  { id: "cert", label: "Send one certificate", icon: <FileText size={36} strokeWidth={2.2} />, hue: JOB.cert },
  { id: "probate", label: "Apply for probate", icon: <Scale size={36} strokeWidth={2.2} />, hue: JOB.probate },
];
function WelcomeBody() {
  const go = useGo();
  const t = useT();
  const [at, setAt] = useState(0);
  return (
    <>
      <Field hue={JOBS[at].hue} from="bottom" h={500} />
      <Top close step={1} />
      <div className={`${scroll} flex flex-col`} style={{ padding: `${TOP}px 24px 0` }}>
        <div className="flex flex-1 items-center"><JobReel jobs={JOBS} at={at} onStep={() => setAt((a) => (a + 1) % JOBS.length)} ink={t.text} /></div>
        {/* Where this lives: inside the bank's own app, under Help. */}
        <p className="flex items-center" style={{ gap: 6, fontSize: 15, color: t.muted, marginBottom: 10 }}>
          <Landmark size={15} strokeWidth={1.9} aria-hidden />Help<ChevronRight size={14} strokeWidth={2} aria-hidden /><span style={{ color: t.text, fontWeight: 600 }}>Someone has died</span>
        </p>
        <h1 style={{ fontSize: 36, lineHeight: "40px", fontWeight: 700, letterSpacing: "-0.035em" }}>Tell us<br />about a death</h1>
        <p style={{ fontSize: 17, lineHeight: "24px", marginTop: 10, color: t.text, opacity: 0.82 }}>
          You&rsquo;ll need their name, birthday and address. The certificate and the will can come later. It all saves as you go.
        </p>
      </div>
      <Actions>
        <Btn kind="line" onClick={() => go("chat")}>Talk to someone</Btn>
        <Btn onClick={() => go("relation")}>Start</Btn>
      </Actions>
    </>
  );
}

/* 02 Who died. Never assumed to be a parent: the answer sets the words, the names offered and who can apply without a will. */

function Relation() {
  return <Screen><RelationBody /></Screen>;
}
function RelationBody() {
  const go = useGo();
  const t = useT();
  const live = useContext(LiveContext);
  const start = usePerson().rel;
  const [rel, setRel] = useState<Rel>(start === "other" ? "friend" : start);
  const pick = (r: Rel) => { live?.setRel(r); go("role"); };
  return (
    <>
      <Field hue={ownHue(PEOPLE[rel].tint)} h={330} />
      <Top onBack={() => go("welcome")} step={2} />
      <div className={`${scroll} flex flex-col`} style={{ padding: `${TOP}px 16px 0` }}>
        <p style={{ fontSize: 28, lineHeight: "33px", fontWeight: 700, letterSpacing: "-0.025em", padding: "0 4px" }}>Who are you here for?</p>
        <Muted style={{ marginTop: 8, padding: "0 4px" }}>We ask so we use the right words, and so we know who can apply if there&rsquo;s no will.</Muted>
        <div className="flex flex-1 flex-col justify-center" style={{ padding: "0 4px" }}>
          <RelationWheel items={WHEEL} value={rel} onChange={(v) => setRel(v as Rel)} ink={t.text} demo={live ? [] : ["sister", "husband", start]} />
        </div>
        <Muted style={{ fontSize: 14, textAlign: "center", paddingBottom: 8 }}>Turn the word to change it</Muted>
      </div>
      <Actions>
        <Btn kind="line" onClick={() => pick("other")}>Someone else</Btn>
        <Btn onClick={() => pick(rel)}>Continue</Btn>
      </Actions>
    </>
  );
}

/* 03 Your role decides what you can do (theme 1, stewardship with a defined role) */

function Role() {
  return <Screen><RoleBody /></Screen>;
}
function RoleBody() {
  const go = useGo();
  const t = useT();
  const live = useContext(LiveContext);
  const person = usePerson();
  const say = useNamed();
  const [pick, setPick] = useState(useNoWill() ? 1 : 0);
  const roles = [
    { id: "exec", icon: <ScrollText size={22} strokeWidth={2.1} />, title: "I'm the executor in the will", s: "You can stop payments, pay bills from their account and, after probate, close it." },
    { id: "nowill", icon: <Scale size={22} strokeWidth={2.1} />, title: "There's no will", s: say(person.order) },
    { id: "joint", icon: <Users size={22} strokeWidth={2.1} />, title: "We had a joint account", s: "The joint account becomes yours. Nothing stops." },
    { id: "help", icon: <UserPlus size={22} strokeWidth={2.1} />, title: "I'm helping someone else", s: "You can see progress and talk to us. The executor decides." },
  ];
  const hue = useOwnHue();
  return (
    <>
      <Field hue={hue} h={380} />
      <Top onBack={() => go("relation")} step={3} />
      <div className={`${scroll} flex flex-col`} style={{ padding: `${TOP}px 20px 0` }}>
        <p style={{ fontSize: 34, lineHeight: "38px", fontWeight: 700, letterSpacing: "-0.035em" }}>What&rsquo;s your<br />part in this?</p>
        <p style={{ fontSize: 16, lineHeight: "22px", marginTop: 8, color: t.muted, maxWidth: 270 }}>This decides what you can do here. You can change it later.</p>
        <div className="flex-1" />
        <div style={{ paddingBottom: 10 }}>
          <Steps radio at={pick} onPick={setPick} hue={hue} ink={t.text} muted={t.muted} items={roles.map((x) => ({ id: x.id, icon: x.icon, title: x.title, body: x.s, aria: `${x.title}. ${x.s}` }))} />
        </div>
      </div>
      <Actions>
        <Btn kind="line" onClick={() => go("chat")}>Not sure</Btn>
        <Btn onClick={() => { live?.setNoWill(pick === 1); go("naming"); }}>Continue</Btn>
      </Actions>
    </>
  );
}

/* 03 The user types how the person is named; the screen types it first, so the empty field isn't the first thing they meet (theme 2) */

function Naming() {
  return <Screen><NamingBody /></Screen>;
}
function NamingBody() {
  const go = useGo();
  const t = useT();
  const reduce = useReducedMotion();
  const live = useContext(LiveContext);
  const person = usePerson();
  const say = useNamed();
  const names = [...(person.callsign ? [person.callsign] : []), person.name, person.short];
  const [val, setValState] = useState("");
  const valRef = useRef("");
  const setVal = (v: string) => { valRef.current = v; setValState(v); };
  // The name being typed for them: the saved one first, then any suggestion they tap. null once they type themselves.
  const [target, setTarget] = useState<string | null>(live?.name ?? person.name);
  const [focus, setFocus] = useState(false);
  const [show, setShow] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const mirror = useRef<HTMLSpanElement>(null);
  const [caretX, setCaretX] = useState(0);
  const first = useRef(true);
  useEffect(() => {
    if (target === null) return;
    if (reduce) { const id = setTimeout(() => setVal(target), 0); return () => clearTimeout(id); }
    const from = valRef.current;
    let keep = 0;
    while (keep < from.length && keep < target.length && from[keep] === target[keep]) keep++;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let at = first.current ? 650 : 60;
    first.current = false;
    for (let k = from.length - 1; k >= keep; k--) { at += 38; const v = from.slice(0, k); timers.push(setTimeout(() => setVal(v), at)); }
    for (let k = keep + 1; k <= target.length; k++) { at += 90 + ((k * 37) % 60); const v = target.slice(0, k); timers.push(setTimeout(() => setVal(v), at)); }
    return () => timers.forEach(clearTimeout);
  }, [target, reduce]);
  useEffect(() => { if (mirror.current) setCaretX(mirror.current.offsetWidth); }, [val]);
  const shown = val.trim() || "them";
  const typingForThem = target !== null && val !== target;
  return (
    <>
      <Field hue={useOwnHue()} h={330} />
      <Top onBack={() => go("role")} step={4} />
      <div className={scroll} style={{ padding: `${TOP}px 16px 0` }}>
        <p style={{ fontSize: 28, lineHeight: "33px", fontWeight: 700, letterSpacing: "-0.025em", padding: "0 4px" }}>{say("What do you call {him}?")}</p>
        <Muted style={{ marginTop: 8, padding: "0 4px" }}>{say("We'll use this on every screen. Letters to companies always use {his} full legal name.")}</Muted>
        <label className="relative flex items-center" style={{ marginTop: 20, height: 56, borderRadius: 14, padding: "0 16px", ...surf(t), boxShadow: `inset 0 0 0 ${focus ? 1.5 : 1}px ${focus ? t.text : t.edge}` }}>
          <span ref={mirror} aria-hidden className="invisible absolute whitespace-pre" style={{ fontSize: 20 }}>{val}</span>
          <input ref={input} value={val} aria-label={say("What you call {him}")} autoComplete="off" autoCapitalize="words" enterKeyHint="done"
            onFocus={() => { setFocus(true); setTarget(null); }} onBlur={() => setFocus(false)} onChange={(e) => { setTarget(null); setVal(e.target.value); }}
            className="min-w-0 flex-1 bg-transparent outline-none" style={{ fontSize: 20, color: t.text, caretColor: focus ? t.text : "transparent" }} />
          {!focus && (
            <motion.span aria-hidden className="absolute" style={{ left: 16 + caretX + 1, top: 16, width: 2, height: 24, borderRadius: 1, background: t.text }}
              animate={typingForThem || reduce ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }} transition={typingForThem || reduce ? { duration: 0 } : { duration: 1.05, repeat: Infinity, times: [0, 0.5, 0.55, 1] }} />
          )}
        </label>
        <div role="radiogroup" aria-label="Suggestions" className="flex flex-wrap" style={{ marginTop: 12, gap: 8 }}>
          {names.map((n) => <Chip key={n} on={val === n} onClick={() => { input.current?.blur(); setTarget(n); }}>{n}</Chip>)}
        </div>
        <Section style={{ marginTop: 28 }}>Where you&rsquo;ll see it</Section>
        <div style={{ margin: "0 -12px" }}>
          <div style={{ padding: "4px 16px 14px" }} className="flex items-center">
            <Mark size={44} quiet />
            <span className="min-w-0 flex-1" style={{ marginLeft: 12 }}>
              <span className="block truncate" style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{shown}&rsquo;s accounts</span>
              <span className="block" style={{ fontSize: 14, color: t.muted }}>Frozen on 2 Dec</span>
            </span>
            <span style={{ ...TAB, fontSize: 17, fontWeight: 600 }}>{P.total}</span>
          </div>
          <div style={{ padding: "0 16px" }}>
            <div style={{ borderTop: `1px solid ${t.line}`, padding: "14px 0" }}>
              <div className="flex items-center justify-between" style={{ gap: 14 }}>
                <p style={{ fontSize: 16 }}>Use the name in notifications</p>
                <Toggle on={show} onClick={() => setShow(!show)} label="Use the name in notifications" />
              </div>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p key={show ? "on" : "off"} initial={{ opacity: 0, filter: "blur(2px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}
                  style={{ fontSize: 14, lineHeight: "19px", color: t.muted, marginTop: 6 }}>
                  Your lock screen will say &ldquo;{show ? `Sky has stopped taking ${shown}'s payments` : "An update from the bereavement team"}&rdquo;.
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <Actions>
        <Btn kind="line" onClick={() => go("verify")}>Skip</Btn>
        <Btn onClick={() => { live?.setName?.(val.trim() || person.name); go("verify"); }}>Save</Btn>
      </Actions>
    </>
  );
}

/* 04 What you can do now, what each check unlocks, and a person if it's too much (theme 4, theme 5) */

function Verify() {
  return <Screen><VerifyBody /></Screen>;
}
function VerifyBody() {
  const go = useGo();
  const t = useT();
  const say = useNamed();
  const own = useOwnHue();
  const noWill = useNoWill();
  const reduce = useReducedMotion();
  const live = useContext(LiveContext);
  const [at, setAt] = useState(0);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.5 });
  useEffect(() => {
    if (live || reduce || !seen) return;
    const id = setInterval(() => { if (!touched.current) setAt((a) => (a + 1) % 3); }, 3000);
    return () => clearInterval(id);
  }, [live, reduce, seen]);
  const tiers = [
    { id: "now", hue: own, icon: <Check size={22} strokeWidth={2.6} />, title: "Now", need: "With what you've told us", can: ["Freeze {his} cards", "See {his} accounts with us", "Stop post in {his} name"] },
    { id: "next", hue: JOB.cert, icon: <FileText size={22} strokeWidth={2.1} />, title: "With the certificate", need: "And your ID", can: ["Stop payments and tell companies", "Pay the funeral director", "Get a probate valuation"] },
    { id: "later", hue: JOB.probate, icon: <Scale size={22} strokeWidth={2.1} />, title: say("After {grant}"), need: `About ${noWill ? "10" : "5"} weeks from when you apply`, can: ["Pay out what's left", "Close {his} accounts"] },
  ];
  const talk = [
    { I: MessageCircle, t: "Message", s: "Within a day", go: true },
    { I: PhoneIcon, t: "Call free", s: "8am to 8pm" },
    { I: CalendarDays, t: "Video call", s: "Book a time", go: true },
  ];
  return (
    <>
      <Field hue={tiers[at].hue} h={360} />
      <Top onBack={() => go("naming")} step={5} />
      <div ref={box} className={`${scroll} flex flex-col`} style={{ padding: `${TOP}px 20px 0` }}>
        <p style={{ fontSize: 34, lineHeight: "38px", fontWeight: 700, letterSpacing: "-0.035em" }}>What you can<br />do, and when</p>
        <p style={{ fontSize: 16, lineHeight: "22px", marginTop: 8, color: t.muted, maxWidth: 300 }}>{say("We ask for more only when money can move. It protects {his} estate, and you.")}</p>
        <div className="flex-1" style={{ minHeight: 14 }} />
        <Steps at={at} onPick={(i) => { touched.current = true; setAt(i); }} hue={tiers[at].hue} ink={t.text} muted={t.muted} items={tiers.map((x) => ({
          id: x.id, icon: x.icon, title: x.title,
          body: <><p>{x.need}</p><ul style={{ marginTop: 6, color: t.text }}>{x.can.map((c) => <li key={c} style={{ fontSize: 17, lineHeight: "28px", fontWeight: 600, letterSpacing: "-0.01em" }}>{say(c)}</li>)}</ul></>,
        }))} />
        <p style={{ fontSize: 15, color: t.muted, marginTop: 10 }}>Rather talk it through?</p>
        <div className="flex justify-between" style={{ padding: "6px 0 4px" }}>
          {talk.map((x) => (
            <button key={x.t} onClick={x.go ? () => go("chat") : undefined} className={`text-left ${PRESS}`} style={{ minHeight: 48 }}>
              <span className="flex items-center" style={{ gap: 6, fontSize: 16, fontWeight: 600 }}><x.I size={17} strokeWidth={2.1} />{x.t}</span>
              <span className="block" style={{ fontSize: 14, color: t.muted, marginTop: 2 }}>{x.s}</span>
            </button>
          ))}
        </div>
      </div>
      <Actions>
        <Btn kind="line" onClick={() => go("home")}>Not yet</Btn>
        <Btn onClick={() => go("cert")}>Add certificate</Btn>
      </Actions>
    </>
  );
}

/* 05 Home: the balance inside their year mark, four things you can do, then where things are */

function HomeView({ dark = false, certDone = false, later = false }: { dark?: boolean; certDone?: boolean; later?: boolean }) {
  return <Screen dark={dark}><HomeBody certProp={certDone} later={later} /></Screen>;
}

type Card = { hue: Hue; id: string; title: ReactNode; sub: ReactNode; cta: string; to: Step; I: typeof FileText };

/** Next up: one job per card, in its own colour. Waiting cards are blank colour; the words arrive when a card reaches the middle. */
const CW = 290, CGAP = 10, CSTEP = CW + CGAP;
function JobCard({ c, k, n, x, on, onGo }: { c: Card; k: number; n: number; x: ReturnType<typeof useMotionValue<number>>; on: boolean; onGo: () => void }) {
  const reduce = useReducedMotion();
  const scale = useTransform(x, [-(k + 1) * CSTEP, -k * CSTEP, -(k - 1) * CSTEP], [0.86, 1, 0.86]);
  const T = (delay: number) => (reduce ? { duration: 0 } : { duration: on ? 0.45 : 0.18, delay: on ? delay : 0, ease: EASE_OUT });
  return (
    <motion.div aria-hidden={!on} className="relative flex flex-col overflow-hidden" style={{ width: CW, height: 208, borderRadius: 34, padding: "18px 20px 16px", scale, color: "#171717", background: `radial-gradient(130% 120% at 50% 0%, ${c.hue.top} 0%, ${c.hue.top} 12%, ${c.hue.mid} 100%)` }}>
      <motion.span className="flex items-center justify-between" initial={false} animate={{ y: on ? 0 : 62 }} transition={T(0.08)} style={{ height: 34 }}>
        <span aria-label={`${k + 1} of ${n}`} style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1, ...TAB }}>{k + 1}</span>
        <c.I size={26} strokeWidth={2.1} aria-hidden />
      </motion.span>
      <motion.span className="block" initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 8 }} transition={T(0.16)} style={{ fontSize: 22, lineHeight: "26px", fontWeight: 700, letterSpacing: "-0.03em", marginTop: 8 }}>{c.title}</motion.span>
      <motion.span className="block" initial={false} animate={{ opacity: on ? 0.78 : 0, y: on ? 0 : 8 }} transition={T(0.24)} style={{ fontSize: 15, lineHeight: "20px", marginTop: 4 }}>{c.sub}</motion.span>
      <motion.button whileTap={{ scale: 0.97 }} initial={false} animate={{ opacity: on ? 1 : 0 }} transition={T(0.3)} tabIndex={on ? 0 : -1} onClick={onGo}
        className="mt-auto flex shrink-0 items-center justify-center rounded-full [-webkit-tap-highlight-color:transparent]" style={{ height: 44, background: "#171717", color: "#fff", fontSize: 16, fontWeight: 600 }}>{c.cta}</motion.button>
    </motion.div>
  );
}
function NextUp({ cards }: { cards: Card[] }) {
  const go = useGo();
  const reduce = useReducedMotion();
  const live = useContext(LiveContext);
  const x = useMotionValue(0);
  const [i, setI] = useState(0);
  const dragged = useRef(false);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.6 });
  const to = (n: number, velocity = 0) => {
    const k = Math.max(0, Math.min(cards.length - 1, n));
    setI(k);
    animate(x, -k * CSTEP, reduce ? { duration: 0 } : { type: "spring", duration: 0.55, bounce: velocity ? 0.16 : 0, velocity });
  };
  const turn = useRef(to);
  useEffect(() => { turn.current = to; });
  // On the case study page the cards turn over slowly; a touch hands them to you.
  useEffect(() => {
    if (live || reduce || !seen) return;
    let k = 0;
    const id = setInterval(() => { if (!touched.current) { k = (k + 1) % cards.length; turn.current(k); } }, 2900);
    return () => clearInterval(id);
  }, [live, reduce, seen, cards.length]);
  if (!cards.length) return null;
  return (
    <div ref={box} onPointerDown={() => { touched.current = true; }}>
      <div className="overflow-hidden" style={{ margin: "0 -16px" }}>
        <motion.div className="flex" style={{ x, gap: CGAP, width: "max-content", paddingLeft: (390 - CW) / 2 }}
          drag={reduce ? false : "x"} dragConstraints={{ left: -(cards.length - 1) * CSTEP, right: 0 }} dragElastic={0.18} dragMomentum={false}
          onDragStart={() => { dragged.current = true; }}
          onDragEnd={(_, info) => {
            const dir = info.offset.x < -50 || info.velocity.x < -400 ? 1 : info.offset.x > 50 || info.velocity.x > 400 ? -1 : 0;
            to(i + dir, info.velocity.x);
            setTimeout(() => { dragged.current = false; }, 0);
          }}>
          {cards.map((c, k) => <JobCard key={c.id} c={c} k={k} n={cards.length} x={x} on={k === i} onGo={() => { if (!dragged.current) go(c.to); }} />)}
        </motion.div>
      </div>
      <div className="flex items-center justify-center" style={{ gap: 2, marginTop: 4 }}>
        {cards.map((c, k) => (
          <button key={c.id} onClick={() => to(k)} aria-label={`Card ${k + 1} of ${cards.length}`} aria-current={k === i ? "true" : undefined} className="flex items-center justify-center" style={{ width: 24, height: 44, margin: "-11px 0" }}>
            <motion.span className="block rounded-full" initial={false} animate={{ width: k === i ? 16 : 6, background: k === i ? c.hue.top : "rgba(138,139,144,.35)" }} transition={{ duration: 0.25, ease: EASE_OUT }} style={{ height: 6 }} />
          </button>
        ))}
      </div>
    </div>
  );
}

function HomeBody({ certProp, later }: { certProp: boolean; later: boolean }) {
  const go = useGo();
  const t = useT();
  const named = useNamed();
  const live = useContext(LiveContext);
  const stopped = live?.stopped ?? (later ? ["sky", "gym", "spotify"] : []);
  const paid = later || !!live?.paid;
  const certDone = certProp || !!live?.cert;
  const person = usePerson();
  const noWill = useNoWill();
  const [year, setYear] = useState<number | null>(null);
  const out = monthlyOut(stopped);
  const stoppable = PAYMENTS.filter((p) => p.group === "stop");
  const left = stoppable.filter((p) => !stopped.includes(p.id)).length;
  const own = useOwnHue();
  const cards: Card[] = [
    ...(!certDone ? [{ id: "cert", hue: JOB.cert, I: Camera, title: "Add the death certificate", sub: named("A photo is fine. Then you can stop {his} payments."), cta: "Add a photo", to: "cert" as Step }] : []),
    ...(!paid ? [{ id: "fun", hue: JOB.funeral, I: Flower2, title: `Pay ${P.funeralHome}`, sub: certDone ? named("£4,180.00 by Friday, straight from {his} account. No probate needed.") : "£4,180.00 by Friday. We need the certificate first, not probate.", cta: certDone ? "Review payment" : "Add certificate", to: (certDone ? "funeral" : "cert") as Step }] : []),
    ...(left ? [{ id: "pay", hue: JOB.pay, I: Repeat, title: left === 1 ? "1 payment to stop" : `${left} payments to stop`, sub: `${gbp(out)} a month was still set to leave. ${certDone ? "Pull off the ones to stop." : "Add the certificate to stop them."}`, cta: "See payments", to: "payments" as Step }] : []),
    { id: "prob", hue: JOB.probate, I: Scale, title: "Apply for probate", sub: `${noWill ? "With no will, you apply for letters of administration." : certDone ? "Your valuation is ready." : "Add the certificate and we'll value the accounts."} About ${noWill ? "10" : "5"} weeks on average.`, cta: "See the steps", to: "probate" },
    { id: "help", hue: own, I: UserPlus, title: `Let ${person.helper} help`, sub: "A separate sign-in, so you don't share passwords.", cta: "Invite", to: "helper" },
  ];
  const chev = <ChevronRight size={18} strokeWidth={2} color={t.muted} />;
  return (
    <>
      <Field hue={own} h={460} strength={t.dark ? 0.34 : 0.72} />
      <Bar left={<Round onClick={() => go("welcome")} label="Close and go back to your accounts"><X size={19} strokeWidth={2} /></Round>}
        right={<>
          <Round onClick={() => go("who")} label="Who does what"><Users size={18} strokeWidth={1.9} /></Round>
          <Round onClick={() => go("chat")} label="Ask the assistant"><AiMark size={18} /></Round>
        </>} />
      <div className={scroll} style={{ padding: "0 16px 90px" }}>
        <div className="flex flex-col items-center text-center">
          <Mark size={336} onYear={setYear}>
            <p className="flex items-center" style={{ gap: 6, fontSize: 16, fontWeight: 600 }}><Nm />&rsquo;s accounts <Lock size={14} strokeWidth={2} color={t.muted} aria-label="Frozen" /></p>
            <div style={{ marginTop: 10 }}><Amount value={paid ? 55032.8 : 59212.8} size={39} color={t.text} /></div>
            <p style={{ fontSize: 14, lineHeight: "19px", color: t.muted, marginTop: 8, ...TAB }}>{year === null ? `${person.born} to 2026` : year === person.born ? `${year}, born` : `${year}, age ${year - person.born}`}</p>
          </Mark>
          <p style={{ fontSize: 14, color: t.muted, marginTop: -2 }}>Frozen on 2 Dec. Nothing leaves without you.</p>
        </div>
        <Section style={{ marginTop: 18 }} right={<button onClick={() => go("who")} className={PRESS} style={{ fontSize: 14, color: t.muted, minHeight: 44, margin: "-9px 0" }}>Who does what</button>}>Next up</Section>
        <div><NextUp key={cards.map((c) => c.id).join()} cards={cards} /></div>
        <Section style={{ marginTop: 22 }}>Where things are</Section>
        <div className="flex flex-col">
          <HomeRow onClick={() => go("cert")} avatar={<Avatar hue={JOB.cert} done={certDone} icon={<FileText size={18} strokeWidth={1.8} />} />} title="Death certificate"
            sub={certDone ? "Added 12 Dec" : "Then you can stop payments"} right={certDone ? chev : <span style={{ fontSize: 14, color: t.muted }}>Not added</span>} />
          <HomeRow onClick={() => go("payments")} avatar={<Avatar hue={JOB.pay} icon={<Repeat size={18} strokeWidth={1.8} />} />} title="Regular payments"
            sub={`${outgoing.length - stopped.length} still going out`} right={<span className="text-right"><Amount value={out} size={17} color={t.text} /><span className="block" style={{ fontSize: 13, color: t.muted, marginTop: 3 }}>a month</span></span>} />
          <HomeRow onClick={() => go(certDone || paid ? "funeral" : "cert")} avatar={<Avatar hue={JOB.funeral} done={paid} icon={<Flower2 size={18} strokeWidth={1.8} />} />} title="Funeral"
            sub={paid ? `Paid ${P.funeralHome}, 14 Dec` : named(`Pay ${P.funeralHome} from {his} account`)}
            right={<span className="text-right" style={TAB}><span className="block" style={{ fontSize: 17, color: paid ? t.out : t.text }}>{paid ? "−£4,180.00" : "£4,180.00"}</span><span className="block" style={{ fontSize: 13, color: t.muted, marginTop: 3 }}>{paid ? "Sent" : "Due Friday"}</span></span>} />
          <HomeRow onClick={() => go("probate")} avatar={<Avatar hue={JOB.probate} icon={<Scale size={18} strokeWidth={1.8} />} />} title="Probate" sub={`About ${noWill ? "10" : "5"} weeks once you apply`} right={chev} />
        </div>
        <div style={{ marginTop: 10 }}><Human /></div>
      </div>
      <Tabs on="home" />
    </>
  );
}
function HomeRow({ avatar, title, sub, right, onClick }: { avatar: ReactNode; title: ReactNode; sub: ReactNode; right: ReactNode; onClick?: () => void }) {
  const t = useT();
  return (
    <button onClick={onClick} className={`flex w-full items-center text-left ${PRESS}`} style={{ minHeight: 64, gap: 12, padding: "0 4px" }}>
      {avatar}
      <span className="min-w-0 flex-1">
        <span className="block" style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{title}</span>
        <span className="block" style={{ fontSize: 14, lineHeight: "19px", color: t.muted, marginTop: 1 }}>{sub}</span>
      </span>
      {right}
    </button>
  );
}
const asPerson = (rel: Rel, C: ScreenDef["Component"]) => function ForPerson() { return <PersonCtx.Provider value={PEOPLE[rel]}><C /></PersonCtx.Provider>; };
const Home = () => <HomeView />;
const HomeAfter = () => <HomeView certDone later />;
const HomeNight = () => <HomeView dark certDone later />;

/* 06 The signature screen: payments found in their last 12 months, grouped by what the bank can do */

function PaymentRow({ p, stopped, onTap }: { p: Pay; stopped: boolean; onTap?: () => void }) {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <button onClick={onTap} className={`flex w-full items-center text-left ${PRESS}`} style={{ minHeight: 64, padding: "0 20px", gap: 12 }}>
      <span className="relative">
        <Avatar name={p.name} />
        {stopped && (
          <motion.span initial={reduce ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25, ease: EASE_OUT }}
            className="absolute -bottom-0.5 -right-0.5 rounded-full" style={{ padding: 1.5, background: t.page }}><Glyph kind="done" size={15} /></motion.span>
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600, color: stopped ? t.muted : t.text }}>{p.name}</p>
        <p className="truncate" style={{ fontSize: 14, lineHeight: "19px", color: stopped ? t.in : t.muted, marginTop: 1 }}>{stopped ? `Stopped. Not taken ${p.next}` : p.how}</p>
      </div>
      <div className="text-right">
        <p className="relative inline-block" style={{ ...TAB, fontSize: 17, lineHeight: "22px", fontWeight: 600, letterSpacing: "-0.01em", color: p.credit ? t.in : stopped ? t.muted : t.text }}>
          {p.credit ? "+" : ""}{gbp(p.amt)}
          {stopped && <motion.span initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.22, delay: 0.06, ease: EASE_OUT }} className="absolute left-0 right-0 origin-left" style={{ top: 11, height: 1.5, background: t.muted }} />}
        </p>
        {!stopped && <p style={{ fontSize: 13, lineHeight: "18px", color: t.muted, marginTop: 1, ...TAB }}>{p.next}</p>}
      </div>
    </button>
  );
}

/** Swipe a row left to reveal Stop, as in Mail. Tapping the row still opens the sheet; the reveal is a shortcut, never the only way. */
function SwipeRow({ children, onAction, hint }: { children: (tap: (fn: () => void) => () => void) => ReactNode; onAction: () => void; hint?: boolean }) {
  const t = useT();
  const reduce = useReducedMotion();
  const OPEN = 88;
  const x = useMotionValue(0);
  const reveal = useTransform(x, [-6, -1], [1, 0]);
  const moved = useRef(false);
  const isOpen = useRef(false);
  const settle = (open: boolean, velocity = 0) => { isOpen.current = open; animate(x, open ? -OPEN : 0, { type: "spring", duration: 0.4, bounce: 0.1, velocity }); };
  // A one-time peek so people find the gesture: slides 36px and back, once, after the list settles.
  useEffect(() => {
    if (!hint || reduce) return;
    const id = setTimeout(() => { animate(x, [0, -36, 0], { duration: 0.9, times: [0, 0.4, 1], ease: EASE_IN_OUT }); }, 1100);
    return () => clearTimeout(id);
  }, [hint, reduce, x]);
  const tap = (fn: () => void) => () => {
    if (moved.current) return;
    if (isOpen.current) { settle(false); return; }
    fn();
  };
  return (
    <div className="relative overflow-hidden">
      {/* Hidden until the row moves, so its edges never fringe around a scaled-down row */}
      <motion.button aria-hidden tabIndex={-1} onClick={() => { settle(false); onAction(); }} className="absolute inset-y-0 right-0 flex items-center justify-center"
        style={{ opacity: reveal, width: OPEN, background: t.btnBg, color: t.btnFg, fontSize: 15, fontWeight: 600 }}>Stop</motion.button>
      <motion.div style={{ x, background: t.page, position: "relative" }}
        drag={reduce ? false : "x"} dragConstraints={{ left: -OPEN, right: 0 }} dragElastic={0.12} dragMomentum={false}
        onDragStart={() => { moved.current = true; }}
        onDragEnd={(_, info) => { settle(info.offset.x < -40 || info.velocity.x < -300 ? true : isOpen.current && info.offset.x < 20, info.velocity.x); setTimeout(() => { moved.current = false; }, 0); }}>
        {children(tap)}
      </motion.div>
    </div>
  );
}

function PaymentsView(props: { stopped?: string[]; sheet?: string | null; sheetDone?: boolean; pull?: boolean }) {
  return <Screen><PaymentsBody {...props} /></Screen>;
}
function PaymentsBody({ stopped: initial = [], sheet: initialSheet = null, sheetDone = false, pull = false }: { stopped?: string[]; sheet?: string | null; sheetDone?: boolean; pull?: boolean }) {
  const t = useT();
  const reduce = useReducedMotion();
  const live = useContext(LiveContext);
  const stopped = live?.stopped ?? initial;
  const sheet = live ? live.sheet : initialSheet;
  const groups: { g: Pay["group"]; title: string; note?: string }[] = [
    { g: "stop", title: "We can stop these" },
    { g: "tell", title: "We'll tell these companies", note: "We'll send each one a notice of death, so you don't have to. They'll write to you." },
    { g: "tuo", title: "Tell Us Once covers these", note: "Tell Us Once is the free government service the registrar told you about. One call tells the council, HMRC and the pension and benefits offices." },
    { g: "family", title: "Check with family first" },
  ];
  const go = useGo();
  const needsCert = !!live && !live.cert; // stopping needs the certificate, so without it every way in leads there
  const tap = (p: Pay) => { if (needsCert && !stopped.includes(p.id)) { go("cert"); return; } if (p.group === "stop" || p.group === "family") live?.setSheet(p.id); };
  const payments = usePayments();
  const [pulling, setPulling] = useState(pull);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(null), 2600); return () => clearTimeout(id); }, [toast]);
  const canPull = payments.filter((p) => p.group === "stop" && !stopped.includes(p.id));
  // Search for someone with 40 payments; the two groups the user can't act on start folded.
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string[]>([]);
  const match = (p: Pay) => !q || p.name.toLowerCase().includes(q.trim().toLowerCase());
  const shown = payments.filter(match).length;
  return (
    <>
      <Field hue={JOB.pay} h={400} />
      <TabTop title="Regular payments" />
      <div className={scroll} style={{ paddingBottom: 90 }}>
        <div className="flex flex-col items-center text-center" style={{ padding: `${TOP}px 24px 0` }}>
          <Amount value={monthlyOut(stopped)} size={56} />
          <p style={{ fontSize: 15, lineHeight: "21px", color: t.muted, marginTop: 10, maxWidth: 300 }}>a month was set to leave <Nm />&rsquo;s account. It&rsquo;s frozen, so nothing does. Choose what should stop for good.</p>
          {canPull.length > 0 && (
            <motion.button whileTap={{ scale: 0.97 }} transition={{ duration: 0.12, ease: EASE_OUT }} onClick={() => (needsCert ? go("cert") : setPulling(true))} className="flex items-center rounded-full" style={{ marginTop: 16, height: 44, padding: "0 18px 0 8px", gap: 10, background: t.btnBg, color: t.btnFg, fontSize: 15, fontWeight: 600 }}>
              <span className="flex">{canPull.slice(0, 3).map((p, k) => <span key={p.id} className="rounded-full" style={{ marginLeft: k ? -9 : 0, boxShadow: `0 0 0 2px ${t.btnBg}` }}><Company name={p.name} size={28} /></span>)}</span>
              {needsCert ? "Add certificate to stop these" : "Stop payments"}
            </motion.button>
          )}
        </div>
        <div style={{ padding: "20px 16px 0" }}>
          <label className="flex items-center rounded-full" style={{ height: 44, ...surf(t), padding: "0 14px", gap: 8 }}>
            <Search size={17} strokeWidth={2} color={t.muted} aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${payments.length} payments`} aria-label="Search payments" enterKeyHint="search"
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#6E6F76]" style={{ fontSize: 16, color: t.text }} />
            {q && <button onClick={() => setQ("")} aria-label="Clear search" className="flex items-center justify-center" style={{ width: 44, height: 44, marginRight: -10 }}><X size={16} strokeWidth={2.2} color={t.muted} /></button>}
          </label>
        </div>
        {shown === 0 && <p style={{ padding: "16px 20px", fontSize: 15, color: t.muted }}>No payments match &ldquo;{q}&rdquo;.</p>}
        {groups.map((g) => {
          const items = payments.filter((p) => p.group === g.g && match(p));
          if (!items.length) return null;
          const live2 = items.filter((p) => !stopped.includes(p.id));
          const done = items.filter((p) => stopped.includes(p.id));
          const folds = g.g === "tell" || g.g === "tuo";
          const expanded = !folds || !!q || open.includes(g.g);
          return (
            <section key={g.g} style={{ marginTop: 24 }}>
              <div style={{ padding: "0 16px" }}>
                <Section style={{ marginBottom: g.note ? 2 : 4 }}>{g.title}</Section>
                {g.note && <p style={{ fontSize: 14, lineHeight: "19px", color: t.muted, padding: "0 4px 6px" }}>{g.note}</p>}
              </div>
              {!expanded && (
                <div style={{ padding: "4px 16px 0" }}>
                  <button onClick={() => setOpen((o) => [...o, g.g])} aria-expanded={false} className={`flex items-center rounded-full ${PRESS}`} style={{ height: 44, padding: "0 14px 0 16px", gap: 4, ...surf(t), fontSize: 14, fontWeight: 600 }}>
                    Show all {items.length} <ChevronDown size={15} strokeWidth={2} />
                  </button>
                </div>
              )}
              {expanded && [...live2, ...done].map((p, k) => {
                const canSwipe = (p.group === "stop" || p.group === "family") && !stopped.includes(p.id);
                return (
                  <motion.div key={p.id} layout={reduce ? false : "position"} transition={{ duration: 0.3, ease: EASE_IN_OUT }}>
                    {canSwipe ? (
                      <SwipeRow onAction={() => tap(p)} hint={g.g === "stop" && k === 0 && !stopped.length}>
                        {(guard) => <PaymentRow p={p} stopped={false} onTap={guard(() => tap(p))} />}
                      </SwipeRow>
                    ) : <PaymentRow p={p} stopped={stopped.includes(p.id)} onTap={() => tap(p)} />}
                  </motion.div>
                );
              })}
            </section>
          );
        })}
      </div>
      <Tabs on="payments" />
      <AnimatePresence>
        {toast && (
          <motion.div key="toast" role="status" initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, transition: { duration: 0.18 } }} transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="absolute inset-x-0 z-20 mx-auto flex w-max items-center rounded-full" style={{ bottom: 50 + SAFE_BOTTOM + 14, height: 48, padding: "0 20px 0 12px", gap: 10, background: "#111214", color: "#fff", fontSize: 16, fontWeight: 600 }}>
            <Glyph kind="done" size={24} />{toast}
          </motion.div>
        )}
      </AnimatePresence>
      <ThemeCtx.Provider value={t.dark ? STAGE_ON_DARK : STAGE}>
        <AnimatePresence>{sheet && <StopSheet key="s" id={sheet} done={sheetDone || stopped.includes(sheet)} />}</AnimatePresence>
        <AnimatePresence>
          {pulling && <PullSheet key="p" list={canPull} total={monthlyOut(stopped)} demo={!live} onClose={() => setPulling(false)}
            onStop={(ids) => { ids.forEach((id) => live?.stop(id)); setPulling(false); setToast(ids.length === 1 ? "1 payment stopped" : `${ids.length} payments stopped`); }} />}
        </AnimatePresence>
      </ThemeCtx.Provider>
    </>
  );
}

/* 07 Everything still leaving the account is one body. Pull off what should stop. */

function PullSheet({ list, total, demo, onClose, onStop }: { list: Pay[]; total: number; demo: boolean; onClose: () => void; onStop: (ids: string[]) => void }) {
  const t = useT();
  const reduce = useReducedMotion();
  const [drops] = useState(() => list.map((p) => ({ id: p.id, name: p.name, amt: p.amt, mark: (size: number) => <Company name={p.name} size={size} /> })));
  const [off, setOff] = useState<string[]>([]);
  const saved = drops.filter((d) => off.includes(d.id)).reduce((a, d) => a + d.amt, 0);
  const some = off.length > 0;
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, pointerEvents: "none" }} transition={{ duration: 0.3, ease: EASE_OUT }} onClick={onClose} className="absolute inset-0 z-20" style={{ background: "rgba(0,0,0,.28)", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)" }} />
      <motion.div role="dialog" aria-label="Stop payments" initial={reduce ? { opacity: 0 } : { y: "104%" }} animate={reduce ? { opacity: 1 } : { y: 0 }} exit={reduce ? { opacity: 0 } : { y: "104%", transition: { duration: 0.3, ease: EASE_DRAWER } }} transition={{ duration: 0.5, ease: EASE_DRAWER }}
        className="absolute z-30" style={{ left: 8, right: 8, bottom: 8, borderRadius: 46, background: t.page, color: t.text, paddingBottom: 18 }}>
        <div className="flex items-start justify-between" style={{ padding: "24px 18px 0 26px" }}>
          <div>
            <p style={{ fontSize: 24, lineHeight: "29px", fontWeight: 700, letterSpacing: "-0.025em" }}>Stop payments</p>
            <p style={{ fontSize: 15, lineHeight: "20px", color: t.muted, marginTop: 3 }}>Pull off anything that should stop</p>
          </div>
          <button onClick={onClose} aria-label="Close" className={`flex items-center justify-center rounded-full ${PRESS}`} style={{ width: 44, height: 44, marginTop: -4, background: t.group }}><X size={18} strokeWidth={2.4} /></button>
        </div>
        <PullApart drops={drops} off={off} setOff={setOff} demo={demo} center={
          <div className="flex flex-col items-center" style={{ width: 130 }}>
            <p style={{ fontSize: 13, color: "#6B6B6B", marginBottom: 5 }}>Going out</p>
            <Amount value={total - saved} size={30} color="#111214" />
            <p style={{ fontSize: 13, color: "#6B6B6B", marginTop: 5 }}>a month</p>
          </div>
        } />
        <div style={{ padding: "0 18px" }}>
          <motion.button whileTap={some ? { scale: 0.97 } : undefined} transition={{ duration: 0.12, ease: EASE_OUT }} onClick={() => { if (some) onStop(off); }} aria-disabled={!some}
            className="flex w-full items-center justify-center rounded-full" style={{ height: 58, gap: 8, fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em", background: some ? "#fff" : t.group, color: some ? "#111214" : t.muted, transition: "background .25s, color .25s" }}>
            {some ? <>Stop {off.length} <Amount value={saved} size={18} /></> : "Pull one off"}
          </motion.button>
          <p className="text-center" style={{ fontSize: 13, lineHeight: "18px", color: t.muted, marginTop: 10 }}>Accounts with them stay open. We&rsquo;ll send each a notice of death. Undo for 14 days.</p>
        </div>
      </motion.div>
    </>
  );
}

/* 08 The sheet says what you are doing back to you, shows the money and what won't change, then becomes its result */

function StopSheet({ id, done: initialDone = false }: { id: string; done?: boolean }) {
  const live = useContext(LiveContext);
  const t = useT();
  const reduce = useReducedMotion();
  const [done, setDone] = useState(initialDone);
  const p = PAYMENTS.find((x) => x.id === id)!;
  const close = () => live?.setSheet(null);
  const confirm = () => { setDone(true); live?.stop(p.id); };
  const say = useNamed();
  const family = p.group === "family";
  const kind = p.how.split(",")[0];
  const last = p.id === "spotify" ? "19 Nov" : p.id === "bola" ? "25 Nov" : p.id === "gym" ? "6 Nov" : p.id === "rnli" ? "1 Dec" : "3 Nov";
  // The sheet's height follows its content (ask → result), measured, so the top edge glides instead of jumping.
  const body = useRef<HTMLDivElement>(null);
  const [h, setH] = useState<number | "auto">("auto");
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const slide = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0, transition: { duration: 0.15 } } }
    : { initial: { y: "104%" }, animate: { y: 0 }, exit: { y: "104%", transition: { duration: 0.3, ease: EASE_DRAWER } } };
  const swap = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(2px)" },
    animate: { opacity: 1, filter: "blur(0px)" },
    exit: { opacity: 0, transition: { duration: 0.12 } },
    transition: { duration: 0.2, ease: EASE_OUT },
  };
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, pointerEvents: "none" }} transition={{ duration: 0.3, ease: EASE_OUT }} onClick={close} className="absolute inset-0 z-20" style={{ background: "rgba(0,0,0,.28)", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)" }} />
      <motion.div
        {...slide} transition={{ duration: 0.42, ease: EASE_DRAWER }}
        drag={reduce ? false : "y"} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.05, bottom: 1 }} dragMomentum={false}
        dragTransition={{ bounceStiffness: 500, bounceDamping: 40 }}
        onDragEnd={(_, info) => { if (info.offset.y > 120 || info.velocity.y > 500) close(); }}
        className="absolute z-30 touch-none" style={{ left: 8, right: 8, bottom: 8, background: t.page, color: t.text, borderRadius: 46, padding: "10px 20px 20px" }}
      >
        <div className="mx-auto" style={{ width: 36, height: 5, borderRadius: 3, background: t.dark ? "#3A3B41" : "#DCDCDF" }} />
        <motion.div animate={{ height: h }} transition={{ duration: reduce ? 0 : 0.3, ease: EASE_IN_OUT }} style={{ overflow: "hidden" }}>
          <div ref={body} className="relative">
            <AnimatePresence mode="popLayout" initial={false}>
              {!done ? (
                <motion.div key="ask" {...swap} style={{ paddingTop: 18 }}>
                  <Head avatar={<Avatar name={p.name} size={44} />} title={`Stop ${p.name}`} meta={`${kind}, ${gbp(p.amt)} a month`} metaIcon={<Repeat size={13} strokeWidth={2} />} />
                  <div style={{ marginTop: 16 }}>
                    <AmountGroup lead="You are stopping" from={<Money avatar={<Avatar name={p.name} />} top={`${gbp(p.amt)} a month`} sub={`Next due ${p.next}`} />} />
                  </div>
                  <Group style={{ marginTop: 10 }}>
                    <Row icon={<CalendarDays size={16} strokeWidth={1.8} />} label="Last taken" value={last} />
                    <Row icon={<Undo2 size={16} strokeWidth={1.8} />} label="Undo" value="Within 14 days" />
                    <Note icon={<Info size={16} strokeWidth={1.8} />}>
                      {family ? "It won't tell Bola. If this was rent or support, she'll want to hear it from you first." : say(`It won't close {his} ${p.name} account. We'll send ${p.name} a notice of death so they can refund anything paid after ${P.died}.`)}
                    </Note>
                  </Group>
                  <div className="flex" style={{ marginTop: 16, gap: 10 }}>
                    <Btn kind="line" onClick={close}>Not now</Btn>
                    <Btn onClick={confirm}>Stop it</Btn>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="done" {...swap} style={{ paddingTop: 18 }}>
                  <Head avatar={<Avatar done size={44} />} title={`Stopped ${p.name}`} meta={`Won't be taken on ${p.next}`} metaIcon={<CircleCheck size={13} strokeWidth={2} />} />
                  <Group style={{ marginTop: 16 }}>
                    <Row icon={<ShieldCheck size={16} strokeWidth={1.8} />} label="Status" value="Stopped" valueColor={t.in} />
                    <Row icon={<CalendarDays size={16} strokeWidth={1.8} />} label="Won't take" value={`${gbp(p.amt)} on ${p.next}`} />
                    <Row icon={<Mail size={16} strokeWidth={1.8} />} label={family ? "Bola's bank" : "Notice of death"} value={family ? "Not told" : "Sent today"} />
                  </Group>
                  {!family && <Muted style={{ fontSize: 14, marginTop: 10, padding: "0 4px" }}>{p.name} usually replies by letter within 10 working days.</Muted>}
                  <div className="flex" style={{ marginTop: 16, gap: 10 }}>
                    <Btn kind="line" onClick={() => { live?.unstop?.(p.id); close(); }}>Undo</Btn>
                    <Btn onClick={close}>Done</Btn>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}

/* 08 The death certificate: filed once, seen by every team (theme 3, FG21/1 4.60) */

function Cert() {
  return <Screen><CertBody /></Screen>;
}
function CertBody() {
  const go = useGo();
  const t = useT();
  const live = useContext(LiveContext);
  const [cause, setCause] = useState(false);
  return (
    <>
      <Field hue={JOB.cert} h={300} />
      <Top back onBack={() => go("home")} />
      <div className={scroll} style={{ padding: `${TOP}px 16px 0` }}>
        <Head avatar={<Avatar done size={44} />} title="Death certificate" meta="Added 12 Dec at 9:14am" metaIcon={<CircleCheck size={13} strokeWidth={2} />} />
        <Group style={{ marginTop: 18 }}>
          <Row icon={<User size={16} strokeWidth={1.8} />} label="Name" value={usePerson().full} />
          <Row icon={<CalendarDays size={16} strokeWidth={1.8} />} label="Died" value="28 Nov 2026" />
          <Row icon={<MapPin size={16} strokeWidth={1.8} />} label="Registered" value="Lewisham" />
          <Row icon={<FileText size={16} strokeWidth={1.8} />} label="Entry" value="214" copy />
          <Row icon={<ShieldCheck size={16} strokeWidth={1.8} />} label="Status" value="Checked" valueColor={t.in} />
        </Group>
        {/* A death certificate has to say how someone died. Nobody filing paperwork should have to walk into it. */}
        <Section style={{ marginTop: 18 }} right={<button onClick={() => setCause(!cause)} aria-expanded={cause} className={PRESS} style={{ minHeight: 44, margin: "-9px 0", fontSize: 15, fontWeight: 600 }}>{cause ? "Cover it" : "Show"}</button>}>Cause of death</Section>
        <RubReveal cover="Covered. Rub to read it" open={cause} setOpen={setCause} hue={JOB.cert} demo={!live}>
          <span style={{ fontSize: 18, fontWeight: 600 }}>Pneumonia</span>
        </RubReveal>
        <Muted style={{ fontSize: 14, lineHeight: "19px", marginTop: 12, padding: "0 4px" }}>It&rsquo;s on most certificates, so we keep it covered. Our payments, funeral and probate teams can see the rest. You won&rsquo;t need to send it again.</Muted>
      </div>
      <Actions><Btn onClick={() => go("home")}>Done</Btn></Actions>
    </>
  );
}

/* 08b When the photo can't be read: a muted row says what failed, then three ways on */

function CertError() {
  return <Screen><CertErrorBody /></Screen>;
}
function CertErrorBody() {
  const t = useT();
  const chev = <ChevronRight size={17} strokeWidth={2} color={t.muted} />;
  return (
    <>
      <Field hue={JOB.cert} h={300} />
      <Top back />
      <div className={scroll} style={{ padding: `${TOP}px 16px 0` }}>
        <Head avatar={<Avatar icon={<FileText size={19} strokeWidth={1.8} />} size={44} />} title="Death certificate" meta="Photo sent just now" metaIcon={<Camera size={13} strokeWidth={2} />} />
        <Group style={{ marginTop: 18 }}>
          <Note icon={<Info size={17} strokeWidth={1.8} />}>Unable to read the entry number. We&rsquo;ve kept everything else.</Note>
        </Group>
        <Section style={{ marginTop: 24 }}>Choose what&rsquo;s easiest</Section>
        <Group>
          <Row onClick={() => {}} icon={<Camera size={16} strokeWidth={1.8} />} label={<span style={{ color: t.text }}>Take it again</span>} value={chev} />
          <Row onClick={() => {}} icon={<Keyboard size={16} strokeWidth={1.8} />} label={<span style={{ color: t.text }}>Type the number</span>} value={chev} />
          <Row onClick={() => {}} icon={<Mail size={16} strokeWidth={1.8} />} label={<span style={{ color: t.text }}>Post it to us</span>} value={chev} />
        </Group>
        <Muted style={{ fontSize: 14, marginTop: 12, padding: "0 4px" }}>For a new photo: flat on a table, near a window, all four corners in. The number is top right, after &ldquo;Entry No.&rdquo;</Muted>
        <div style={{ marginTop: 8 }}><Human /></div>
      </div>
    </>
  );
}

/* 09 Funeral: "You are paying", from their account to the funeral director, before the button (FG21/1, Bereavement Principles) */

function FuneralView({ sent = false, stage = "details" }: { sent?: boolean; stage?: "details" | "review" }) {
  return <Screen><FuneralBody sent={sent} stage0={stage} /></Screen>;
}

const PAYEE = [
  { label: "Name on their account", v: "Hartley & Sons Funeral Directors" },
  { label: "Sort code", v: "40-11-62" },
  { label: "Account number", v: "31926819" },
  { label: "Reference", v: "HS-20418" },
];

/** The payee's details typed in one field at a time, then the name checked with their bank (Confirmation of Payee). */
function PayeeDetails({ onNext }: { onNext: () => void }) {
  const go = useGo();
  const t = useT();
  const reduce = useReducedMotion();
  const total = PAYEE.reduce((a, f) => a + f.v.length, 0);
  const [n, setN] = useState(0);
  const [check, setCheck] = useState<"idle" | "checking" | "match">("idle");
  useEffect(() => {
    if (reduce) { const id = setTimeout(() => setN(total), 0); return () => clearTimeout(id); }
    let k = 0;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => { k++; setN(k); if (k < total) id = setTimeout(tick, 40 + ((k * 31) % 40)); };
    id = setTimeout(tick, 700);
    return () => clearTimeout(id);
  }, [reduce, total]);
  useEffect(() => {
    if (n < total) return;
    const a = setTimeout(() => setCheck("checking"), 250);
    const b = setTimeout(() => setCheck("match"), reduce ? 300 : 1400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [n, total, reduce]);
  let used = 0;
  return (
    <>
      <Top back onBack={() => go("home")} title="Pay the funeral" />
      <div className={scroll} style={{ padding: `${TOP}px 16px 0` }}>
        <Head avatar={<Avatar name={P.funeralHome} size={44} />} title={P.funeralHome} meta="Invoice HS-20418, £4,180.00" metaIcon={<FileText size={13} strokeWidth={2} />} />
        <Muted style={{ marginTop: 14, padding: "0 4px" }}>Copy their bank details from the invoice. Funeral directors print them at the bottom.</Muted>
        <div className="flex flex-col" style={{ gap: 10, marginTop: 16 }}>
          {PAYEE.map((f) => {
            const start = used;
            used += f.v.length;
            const shown = f.v.slice(0, Math.max(0, Math.min(f.v.length, n - start)));
            const active = n > start && n < used || (n === start && start > 0 && n < total) || (start === 0 && n === 0);
            return (
              <div key={f.label} style={{ borderRadius: 14, padding: "9px 16px 10px", ...surf(t), boxShadow: `inset 0 0 0 ${active ? 1.5 : 1}px ${active ? t.text : t.edge}`, transition: "box-shadow .15s" }}>
                <p style={{ fontSize: 13, color: t.muted }}>{f.label}</p>
                <p className="flex items-center" style={{ fontSize: 18, lineHeight: "24px", minHeight: 24, ...TAB, letterSpacing: f.label === "Name on their account" ? 0 : "0.02em" }}>
                  {shown}
                  {active && <motion.span aria-hidden style={{ display: "inline-block", width: 2, height: 20, marginLeft: 1, background: t.text }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.55, 1] }} />}
                </p>
              </div>
            );
          })}
        </div>
        <div aria-live="polite" style={{ marginTop: 12, minHeight: 64 }}>
          <AnimatePresence mode="popLayout" initial={false}>
            {check === "checking" && (
              <motion.div key="c" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center" style={{ gap: 10, padding: "12px 4px", color: t.muted, fontSize: 15 }}>
                <motion.span className="block rounded-full" style={{ width: 16, height: 16, border: `2px solid ${t.edge}`, borderTopColor: t.text }} animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
                Checking the name with their bank
              </motion.div>
            )}
            {check === "match" && (
              <motion.div key="m" initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="flex items-start" style={{ gap: 10, padding: "12px 4px" }}>
                <Glyph kind="done" size={18} />
                <span>
                  <span className="block" style={{ fontSize: 16, color: t.in }}>Name matches</span>
                  <span className="block" style={{ fontSize: 14, lineHeight: "19px", color: t.muted, marginTop: 2 }}>Their bank confirmed the account belongs to Hartley &amp; Sons Funeral Directors Ltd, so the money can&rsquo;t go to the wrong place.</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Actions>
        <Btn kind="line" onClick={() => go("home")}>Later</Btn>
        <Btn onClick={check === "match" ? onNext : undefined}>{check === "match" ? "Continue" : "Checking…"}</Btn>
      </Actions>
    </>
  );
}

/** Drawn, not stamped: a ring then a tick, in the done green. */
function PaidMark() {
  const t = useT();
  const reduce = useReducedMotion();
  const init = reduce ? false : { pathLength: 0 };
  return (
    <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden>
      <motion.circle cx="38" cy="38" r="35" fill="none" stroke={t.text} strokeWidth="2.5" strokeLinecap="round" initial={init} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: EASE_OUT }} style={{ rotate: -90, transformOrigin: "38px 38px" }} />
      <motion.path d="M25 39 l9 9 l17 -19" fill="none" stroke={t.text} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={init} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.5, ease: EASE_OUT }} />
    </svg>
  );
}

function FuneralPaid() {
  const go = useGo();
  const t = useT();
  const reduce = useReducedMotion();
  const [amt, setAmt] = useState(reduce ? 4180 : 0);
  useEffect(() => { if (reduce) return; const id = setTimeout(() => setAmt(4180), 450); return () => clearTimeout(id); }, [reduce]);
  const say = useNamed();
  // Rose while it's the funeral, green once it's settled.
  const [settled, setSettled] = useState(!!reduce);
  useEffect(() => { const id = setTimeout(() => setSettled(true), 700); return () => clearTimeout(id); }, []);
  const legs = [
    { l: say("Left {his} account"), s: "Today, 10:02am", k: "done" as GlyphKind },
    { l: "With their bank", s: "Tomorrow", k: "now" as GlyphKind },
    { l: `${P.funeralHome} has it`, s: "By Wed 16 Dec", k: "next" as GlyphKind },
  ];
  const rise = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: EASE_OUT } });
  return (
    <>
      <Field hue={settled ? JOB.done : JOB.funeral} h={400} />
      <Top close onBack={() => go("home")} />
      <div className={scroll} style={{ padding: `${TOP}px 16px 8px` }}>
        <div className="flex flex-col items-center text-center" >
          <PaidMark />
          <div style={{ marginTop: 16 }}><Amount value={amt} size={48} color={t.text} /></div>
          <motion.p {...rise(0.7)} style={{ fontSize: 17, lineHeight: "23px", marginTop: 10, maxWidth: 290 }}>Paid to {P.funeralHome}. That&rsquo;s the funeral settled.</motion.p>
        </div>
        <motion.div {...rise(0.85)} style={{ marginTop: 26, padding: "0 4px" }}>
          {legs.map((g, i) => (
            <div key={g.l} className="relative flex" style={{ gap: 14, paddingBottom: 14 }}>
              {i < legs.length - 1 && (
                <span className="absolute" style={{ left: 8, top: 22, bottom: 2, width: 2, borderRadius: 1, background: t.edge, overflow: "hidden" }}>
                  {i === 0 && <motion.span className="absolute inset-x-0 top-0 origin-top" style={{ height: "100%", background: t.in }} initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.6, delay: 1.1, ease: EASE_IN_OUT }} />}
                </span>
              )}
              <span className="relative flex" style={{ paddingTop: 2 }}>
                <Glyph kind={g.k} size={18} />
                {g.k === "now" && !reduce && <motion.span className="absolute rounded-full" style={{ inset: -4, border: `1.5px solid ${t.text}` }} animate={{ opacity: [0.5, 0], scale: [0.8, 1.35] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block" style={{ fontSize: 16, color: g.k === "next" ? t.muted : t.text }}>{g.l}</span>
                <span className="block" style={{ fontSize: 14, color: t.muted, marginTop: 1 }}>{g.s}</span>
              </span>
            </div>
          ))}
        </motion.div>
        {/* The receipt as a ticket stub: two notches and a perforation, because it's the paper you'd keep. */}
        <motion.div {...rise(1)} className="relative" style={{ marginTop: 10, borderRadius: 16, ...surf(t) }}>
          <div style={{ padding: "14px 18px 12px" }}>
            <p style={{ fontSize: 13, color: t.muted }}>Receipt</p>
            <p className="flex items-center justify-between" style={{ fontSize: 16, marginTop: 4 }}>Reference <span className="inline-flex items-center" style={{ gap: 6, ...TAB }}><Copy size={14} strokeWidth={1.9} color={t.muted} />LT-0418-HS</span></p>
          </div>
          <div className="relative" style={{ height: 1, margin: "0 18px", backgroundImage: `linear-gradient(90deg, ${t.edge} 50%, transparent 50%)`, backgroundSize: "8px 1px" }}>
            {[-26, null].map((l, k) => <span key={k} className="absolute rounded-full" style={{ width: 16, height: 16, top: -8, ...(k ? { right: -26 } : { left: -26 }), background: t.page, boxShadow: `inset 0 0 0 1px ${t.edge}`, clipPath: k ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)" }} />)}
          </div>
          <div style={{ padding: "12px 18px 14px", fontSize: 14, lineHeight: "20px", color: t.muted }}>
            {say("Saved in {his} documents for probate. It counts as a cost of the estate, so it comes out before anything is shared.")}
          </div>
        </motion.div>
      </div>
      <Actions>
        <Btn kind="line">Share receipt</Btn>
        <Btn onClick={() => go("home")}>Done</Btn>
      </Actions>
    </>
  );
}

function FuneralBody({ sent, stage0 }: { sent: boolean; stage0: "details" | "review" }) {
  const go = useGo();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(stage0);
  if (sent) return <FuneralPaid />;
  return (
    <>
    <Field hue={JOB.funeral} h={330} />
    <AnimatePresence mode="wait" initial={false}>
      {stage === "details" ? (
        <motion.div key="details" className="flex flex-1 flex-col" exit={reduce ? undefined : { opacity: 0, x: -16 }} transition={{ duration: 0.15 }}>
          <PayeeDetails onNext={() => setStage("review")} />
        </motion.div>
      ) : (
        <motion.div key="ask" className="flex flex-1 flex-col" initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
          <Top back onBack={() => setStage("details")} title="Check and pay" />
          <div className={scroll} style={{ padding: `${TOP}px 16px 0` }}>
            <AmountGroup lead="You are paying"
              from={<Money avatar={<Avatar icon={<Landmark size={18} strokeWidth={1.8} />} />} top="£4,180.00" sub={<>From <Nm />&rsquo;s current account</>} />}
              to={<Money avatar={<Avatar name={P.funeralHome} />} top={P.funeralHome} sub="40-11-62, 31926819. Name checked" />} />
            <Group style={{ marginTop: 10 }}>
              <Row icon={<Landmark size={16} strokeWidth={1.8} />} label="Left after" value="£1,032.80" />
              <Row icon={<Clock size={16} strokeWidth={1.8} />} label="Arrives" value="In 2 working days" />
              <Row icon={<Scale size={16} strokeWidth={1.8} />} label="Probate" value="Not needed" />
            </Group>
            <Group style={{ marginTop: 10 }}>
              <Note icon={<Info size={16} strokeWidth={1.8} />}>Banks let funeral bills come straight from the account of the person who died, before probate, because the funeral can&rsquo;t wait.</Note>
            </Group>
          </div>
          <Actions>
            <Btn kind="line" onClick={() => go("home")}>Later</Btn>
            <HoldBtn onDone={() => go("funeralSent")}>Hold to pay</HoldBtn>
          </Actions>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
const Funeral = () => <FuneralView />;
const FuneralReview = () => <FuneralView stage="review" />;
const FuneralSent = () => <FuneralView sent />;

/* 10 Probate: status, the document you need, then the dates in one group (theme 7) */

function Probate() {
  return <Screen><ProbateBody /></Screen>;
}

/** A word you'll meet, opened in place: the definition, then what it means for this case. */
function Term({ word, def, here, first }: { word: string; def: string; here: string; first?: boolean }) {
  const t = useT();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ borderTop: first ? "none" : `1px solid ${t.line}` }}>
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={`flex w-full items-center text-left ${PRESS}`} style={{ minHeight: 52, gap: 10 }}>
          <span className="flex-1" style={{ fontSize: 16 }}>{word}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="flex" style={{ color: t.muted }}><ChevronDown size={17} strokeWidth={2} /></motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: EASE_OUT }} style={{ overflow: "hidden" }}>
              <p style={{ fontSize: 15, lineHeight: "21px", paddingBottom: 6 }}>{def}</p>
              <p style={{ fontSize: 14, lineHeight: "20px", color: t.muted, paddingBottom: 14 }}>{here}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ProbateBody() {
  const t = useT();
  const named = useNamed();
  const person = usePerson();
  const noWill = useNoWill();
  const live = useContext(LiveContext);
  const [open, setOpen] = useState(false);
  const steps: { k: GlyphKind; date: string; what: string }[] = [
    { k: "done", date: "2 Dec", what: named("Told us about {name}") },
    { k: "done", date: "12 Dec", what: "Certificate added" },
    { k: "done", date: "14 Dec", what: "Valuation sent" },
    { k: "now", date: "Now", what: "You apply" },
    { k: "next", date: noWill ? "~10 weeks" : "~5 weeks", what: "Grant arrives" },
    { k: "next", date: "Then", what: "We pay out" },
  ];
  // One list, not two: what changes is when each thing is possible.
  const can = [
    { what: "Pay the funeral", now: true },
    { what: "Stop {his} payments", now: true },
    { what: "Pay the £526 probate fee", now: true },
    { what: "Pay out what's left, {will}", now: false },
    { what: "Close {his} accounts", now: false },
  ];
  return (
    <>
      <Field hue={JOB.probate} h={360} />
      <TabTop title="Probate" />
      <div className={scroll} style={{ padding: `${TOP}px 16px 90px` }}>
        <p style={{ fontSize: 28, lineHeight: "33px", fontWeight: 700, letterSpacing: "-0.025em", padding: "0 4px" }}>Probate, in plain words</p>
        <Muted style={{ fontSize: 16, lineHeight: "23px", marginTop: 8, padding: "0 4px" }}>
          {named(noWill
            ? "It's the legal permission to deal with {name}'s money now {hes} died. With no will, the court gives you a letter called letters of administration. Most people still just say “the grant”."
            : "It's the legal permission to deal with {name}'s money now {hes} died. The court gives it to you as a letter called a grant. You're the executor, so you're the one who applies.")}
        </Muted>
        {/* What the grant changes: drag the weeks forward and the rest of the money opens */}
        <div style={{ marginTop: 26, padding: "0 4px" }}>
          <p style={{ fontSize: 15, color: t.muted }}>You can use</p>
          <div style={{ marginTop: 8 }}><Amount value={open ? 59212.8 : 4706} size={40} color={t.text} /></div>
          <p style={{ fontSize: 15, lineHeight: "21px", color: t.muted, marginTop: 8, minHeight: 42 }}>
            {open ? "The grant is here, so you can use all of it." : "For the funeral and the probate fee. The other £54,506.80 waits for the grant."}
          </p>
        </div>
        <div style={{ marginTop: 4 }}><GrantRuler long={noWill} demo={!live} onOpen={setOpen} tint={person.tint[0]} ink={t.text} muted={t.muted} edge={t.dark ? "rgba(255,255,255,.2)" : "#D9D9D9"} page={t.page} /></div>
        <ul style={{ marginTop: 14, padding: "0 4px" }}>
          {can.map((c, i) => {
            const ok = c.now || open;
            return (
              <li key={c.what} className="flex items-center" style={{ gap: 12, minHeight: 46, borderTop: i ? `1px solid ${t.line}` : "none", fontSize: 16, lineHeight: "21px", color: ok ? t.text : t.muted, transition: "color .2s" }}>
                <span className="relative flex shrink-0" style={{ width: 18, height: 18 }}>
                  <AnimatePresence initial={false}>
                    <motion.span key={ok ? "ok" : "wait"} className="absolute inset-0 flex items-center justify-center" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.2, delay: !c.now && open ? (i - 3) * 0.08 : 0, ease: EASE_OUT }}>
                      {ok ? <Glyph kind="done" size={18} /> : <Lock size={16} strokeWidth={2} />}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="min-w-0 flex-1 py-2">{named(c.what)}</span>
                <span className="shrink-0" style={{ fontSize: 14, color: t.muted }}>{ok ? "Now" : `From ${grantDate(noWill)}`}</span>
              </li>
            );
          })}
        </ul>
        <Section style={{ marginTop: 26 }}>What you&rsquo;ll need</Section>
        <Group>
          <Row icon={<FileText size={16} strokeWidth={1.8} />} label="Our valuation" value={<span className="inline-flex items-center" style={{ gap: 6 }}>{P.total} <Glyph kind="done" size={15} /></span>} />
          <Row icon={<ScrollText size={16} strokeWidth={1.8} />} label={noWill ? "Family details" : "The original will"} value={noWill ? "Who is in the family" : "You have it"} />
          <Row icon={<FileText size={16} strokeWidth={1.8} />} label="Death certificate" value={<span className="inline-flex items-center" style={{ gap: 6 }}>Added <Glyph kind="done" size={15} /></span>} />
          <Row icon={<Landmark size={16} strokeWidth={1.8} />} label="Fee" value={named("£526, from {his} account")} />
        </Group>
        <Section style={{ marginTop: 26 }}>Where you are</Section>
        <Group>
          {steps.map((s) => (
            <Row key={s.what} icon={<Glyph kind={s.k} size={16} />} label={<span style={{ color: s.k === "next" ? t.muted : t.text }}>{s.what}</span>} value={<span style={{ color: t.muted }}>{s.date}</span>} />
          ))}
        </Group>
        <Section style={{ marginTop: 26 }}>Words you&rsquo;ll see</Section>
        <Group>
          <Term word="Estate" def="Everything someone owned when they died, minus what they owed." here={named("{name}'s estate with us is £59,212.80, before the funeral is paid.")} />
          {noWill
            ? <Term word="Administrator" def="The person the court puts in charge of the estate when there's no will." here={named("That would be you. {name} didn't leave a will, so the law sets who can apply and who inherits.")} />
            : <Term word="Executor" def="The person a will names to sort out the estate." here={named("{name}'s will names you, so you apply and decide with the will.")} />}
          {noWill
            ? <Term word="Letters of administration" def="The same thing as a grant of probate, for when there's no will." here="You send it to us, and to anyone else who asks. A photo is fine for us." />
            : <Term word="Grant of probate" def="The letter that proves you're allowed to deal with the estate." here="You send it to us, and to anyone else who asks. A photo is fine for us." />}
          <Term word="Probate Registry" def="The court office that checks applications and sends grants." here="It's part of HM Courts & Tribunals. You apply to it online on GOV.UK." />
          <Term word="Valuation" def="A letter from each bank saying how much was held on the day they died." here="We've sent ours. The form asks for the total, so keep it to hand." />
        </Group>
        <Muted style={{ fontSize: 13, lineHeight: "18px", marginTop: 12, padding: "0 4px" }}>{noWill ? "" : "If your application is stopped, say for a query or a dispute, it takes about 14 weeks. "}Averages for April to June 2026, England and Wales, Ministry of Justice.</Muted>
        <div className="flex" style={{ marginTop: 16 }}><Btn icon={<ArrowUpRight size={17} strokeWidth={2} />}>Apply on GOV.UK</Btn></div>
      </div>
      <Tabs on="probate" />
    </>
  );
}

/* 11 An assistant that already knows the case and hands over to a person (FG21/1: "should not have to repeat information") */

/** The assistant's mark: four soft petals around a point. It turns slowly only while it's thinking. */
function AiMark({ size = 20, spinning = false, color }: { size?: number; spinning?: boolean; color?: string }) {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <motion.svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0"
      animate={spinning && !reduce ? { rotate: 360 } : { rotate: 0 }} transition={spinning && !reduce ? { duration: 2.4, repeat: Infinity, ease: "linear" } : { duration: 0.3 }}>
      <g fill={color ?? t.text}>
        {[0, 90, 180, 270].map((r) => <ellipse key={r} cx="12" cy="6.2" rx="2.9" ry="5.2" transform={`rotate(${r} 12 12)`} opacity={r % 180 ? 0.55 : 1} />)}
        <circle cx="12" cy="12" r="1.6" fill={t.page} />
      </g>
    </motion.svg>
  );
}

/** Thinking: the mark turns, a line of shimmering text says what it's reading, and a long thin bar runs underneath. */
function Thinking({ label }: { label: string }) {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <div className="self-stretch" style={{ marginTop: 10 }} role="status" aria-label={label}>
      <div className="flex items-center" style={{ gap: 8 }}>
        <AiMark size={18} spinning />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={label} className={reduce ? undefined : "lt-shimmer"} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2, ease: EASE_OUT }}
            style={{
              fontSize: 15, color: "transparent", WebkitBackgroundClip: "text", backgroundClip: "text",
              backgroundImage: `linear-gradient(90deg, ${t.muted} 0%, ${t.muted} 35%, ${t.text} 50%, ${t.muted} 65%, ${t.muted} 100%)`, backgroundSize: "250% 100%",
            }}>
            {label}
          </motion.span>
        </AnimatePresence>
        <style>{`@keyframes lt-shimmer{from{background-position:100% 0}to{background-position:-150% 0}}.lt-shimmer{animation:lt-shimmer 1.6s linear infinite}`}</style>
      </div>
      <div className="relative overflow-hidden rounded-full" style={{ height: 2, marginTop: 10, marginLeft: 26, background: t.edge }}>
        {!reduce && <motion.span className="absolute inset-y-0 rounded-full" style={{ width: "35%", background: `linear-gradient(90deg, transparent, ${t.text}, transparent)` }} animate={{ left: ["-35%", "100%"] }} transition={{ duration: 1.3, repeat: Infinity, ease: EASE_IN_OUT }} />}
      </div>
    </div>
  );
}

function Chat() {
  return <Screen><ChatBody /></Screen>;
}
type Msg = { me?: boolean; t: ReactNode; action?: { label: string; to: Step } };
function ChatBody() {
  const go = useGo();
  const t = useT();
  const reduce = useReducedMotion();
  const named = useNamed();
  const noWill = useNoWill();
  const debits = usePayments().filter((p) => p.how.startsWith("Direct Debit")).length;
  const answers: Record<string, Msg[]> = {
    "What's probate?": [
      { t: "Probate is the legal permission to deal with someone's money after they die. A court office called the Probate Registry gives it, as a document called a grant of probate." },
      { t: named(`For {name}: you're the {role}, so you apply. It costs £526 and takes about ${noWill ? "10" : "5"} weeks on average. Until then we can pay the funeral and stop payments, but we can't pay out or close {his} accounts.`), action: { label: "See the probate steps", to: "probate" } },
    ],
    "What's a Direct Debit?": [
      { t: named(`A Direct Debit lets a company take money from an account when a bill is due. {name} had ${debits}. Stopping one stops the payment, but it doesn't close {his} account with that company.`) },
      { t: "That's why we also send each company a notice of death.", action: { label: named("See {his} payments"), to: "payments" } },
    ],
    "Talk to a person": [
      { t: "Of course. Someone from our bereavement team will see everything we've talked about, so you won't need to repeat yourself. They reply within a working day, or you can call free, 8am to 8pm." },
    ],
  };
  const [msgs, setMsgs] = useState<Msg[]>([
    { t: named("{sorry}. I can see {name}'s accounts with us and what you've done so far. Ask me anything, in your own words.") },
    { me: true, t: "The funeral home wants paying by Friday. Is that possible before probate?" },
    { t: named("Yes. Funeral bills can come straight from {name}'s account before probate. You'd pay Hartley & Sons £4,180.00, and it arrives in 2 working days, so Friday is fine."), action: { label: "Pay Hartley & Sons", to: "funeral" } },
  ]);
  const [asked, setAsked] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const [phase, setPhase] = useState("");
  const [draft, setDraft] = useState("");
  const box = useRef<HTMLDivElement>(null);
  // Scroll only the conversation, never the page around the phone.
  useEffect(() => { const el = box.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" }); }, [msgs, typing, reduce]);
  const ask = (q: string) => {
    if (typing) return;
    setMsgs((m) => [...m, { me: true, t: q }]);
    setAsked((a) => [...a, q]);
    setTyping(true);
    setPhase(named("Reading {name}'s accounts"));
    const reply = answers[q] ?? [{ t: named("In the real service I'd answer that from {his} accounts. In this prototype, try one of the questions below.") }];
    const second = q === "Talk to a person" ? "Finding someone on the team" : q.includes("probate") ? "Checking the probate rules" : named("Checking {his} payments");
    setTimeout(() => setPhase(second), reduce ? 100 : 1100);
    setTimeout(() => { setTyping(false); setMsgs((m) => [...m, ...reply]); }, reduce ? 200 : 2300);
  };
  const suggestions = Object.keys(answers).filter((q) => !asked.includes(q));
  return (
    <>
      <Field hue={JOB.ask} h={260} />
      <Top back onBack={() => go("home")} title="Assistant" right={<Round onClick={() => ask("Talk to a person")} label="Talk to a person"><PhoneIcon size={17} strokeWidth={1.9} /></Round>} />
      <div ref={box} className={scroll} style={{ padding: `${TOP}px 16px 0` }}>
        <div className="flex items-start" style={{ gap: 8, padding: "0 4px 4px", fontSize: 13, lineHeight: "18px", color: t.muted }}>
          <ShieldCheck size={15} strokeWidth={1.9} className="shrink-0" style={{ marginTop: 1 }} />
          <span><span style={{ color: t.text }}>This is an AI, not a person.</span> It can&rsquo;t move money and never asks for passwords. Tap the phone to reach someone.</span>
        </div>
        <div className="flex flex-col" style={{ gap: 6, marginTop: 14 }}>
          <AnimatePresence initial={false}>
            {msgs.map((m, i) => (
              <motion.div key={i} layout={reduce ? false : "position"} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }}
                className={m.me ? "self-end" : "self-start"} style={{ maxWidth: "84%", marginTop: i && !!msgs[i - 1].me !== !!m.me ? 8 : 0 }}>
                {!m.me && (i === 0 || msgs[i - 1].me) && <span className="flex items-center" style={{ gap: 6, fontSize: 13, color: t.muted, marginBottom: 6 }}><AiMark size={15} />Assistant</span>}
                <div style={{ fontSize: 16, lineHeight: "22px", ...(m.me ? { background: t.btnBg, padding: "10px 16px", borderRadius: 22 } : { padding: "0 4px" }), color: m.me ? t.btnFg : t.text }}>{m.t}</div>
                {m.action && (
                  <button onClick={() => go(m.action!.to)} className={`flex items-center rounded-full ${PRESS}`} style={{ marginTop: 6, height: 36, padding: "0 12px 0 14px", gap: 4, ...surf(t), fontSize: 14, fontWeight: 600 }}>
                    {m.action.label}<ChevronRight size={15} strokeWidth={2} />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {typing && <Thinking label={phase} />}
          <div style={{ height: 8 }} />
        </div>
      </div>
      <div style={{ padding: "6px 16px 6px" }}>
        {suggestions.length > 0 && (
          <div className="flex overflow-x-auto [scrollbar-width:none]" style={{ gap: 8, marginBottom: 8, marginRight: -16 }}>
            {suggestions.map((q) => <Chip key={q} onClick={() => ask(q)}>{q}</Chip>)}
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); if (draft.trim()) { ask(draft.trim()); setDraft(""); } }} className="flex items-center rounded-full" style={{ height: 46, padding: "0 6px 0 18px", ...surf(t) }}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask anything" aria-label="Ask anything" enterKeyHint="send" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#6B6B6B]" style={{ fontSize: 16, color: t.text }} />
          <button type="submit" aria-label="Send" className="flex items-center justify-center rounded-full" style={{ width: 34, height: 34, background: draft.trim() ? t.btnBg : t.edge, color: t.btnFg, transition: "background .15s" }}><ArrowUp size={17} strokeWidth={2.2} /></button>
        </form>
      </div>
    </>
  );
}

/* 12 A helper role, so families stop sharing passwords (theme 5, Latulipe et al. 2022; Barber et al. 2025) */

function Helper() {
  return <Screen><HelperBody /></Screen>;
}
function HelperBody() {
  const go = useGo();
  const t = useT();
  const reduce = useReducedMotion();
  const person = usePerson();
  const live = useContext(LiveContext);
  const named = useNamed();
  const uid = useId();
  // Whoever died is never offered as a helper.
  const pool = [RELATIVES.kunle, RELATIVES.bisi, RELATIVES.ade].filter((r) => !(person.rel === "brother" && r.id === "kunle") && !(person.rel === "sister" && r.id === "bisi"));
  const [inn, setInn] = useState<Relative[]>([]);
  const [open, setOpen] = useState(false);
  const [money, setMoney] = useState<Record<string, boolean>>({});
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.5 });
  const touched = useRef(false);
  const add = (r: Relative) => { setInn((x) => (x.some((y) => y.id === r.id) ? x : [...x, r])); setTimeout(() => setOpen(false), reduce ? 0 : 120); };
  // On the case study page it adds someone once, so the movement is seen.
  const firstId = pool[0].id;
  useEffect(() => {
    if (!seen || live) return;
    const play = (ms: number, f: () => void) => setTimeout(() => { if (!touched.current) f(); }, reduce ? 0 : ms);
    const who = Object.values(RELATIVES).find((r) => r.id === firstId)!;
    const ids = [play(900, () => setOpen(true)), play(2400, () => { setInn([who]); }), play(2560, () => setOpen(false))];
    return () => ids.forEach(clearTimeout);
  }, [seen, live, firstId, reduce]);
  const fly = { type: "spring" as const, duration: reduce ? 0 : 0.6, bounce: 0.18 };
  const left = pool.filter((r) => !inn.some((x) => x.id === r.id));
  return (
    <LayoutGroup id={uid}>
      <Field hue={useOwnHue()} h={330} />
      <Top back onBack={() => go("home")} />
      <div ref={box} onPointerDown={() => { touched.current = true; }} className={`${scroll} relative`} style={{ padding: `${TOP}px 16px 0` }}>
        <p style={{ fontSize: 28, lineHeight: "33px", fontWeight: 700, letterSpacing: "-0.025em", padding: "0 4px" }}>You don&rsquo;t have to do this alone</p>
        <Muted style={{ marginTop: 8, padding: "0 4px" }}>Everyone gets their own sign-in, so nobody shares a password.</Muted>
        <div className="relative" style={{ marginTop: 22, zIndex: 5 }}>
          <div className="flex items-center" style={{ height: 68 }}>
            <span className="relative rounded-full" style={{ zIndex: 1 }}><Face who={RELATIVES.tolu} size={64} ring={t.page} /></span>
            {inn.map((r, i) => (
              <motion.span key={r.id} layoutId={`face-${r.id}`} transition={fly} className="relative rounded-full" style={{ marginLeft: -14, zIndex: 2 + i }}><Face who={r} size={64} ring={t.page} /></motion.span>
            ))}
            <motion.button layout transition={fly} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close" : "Add someone"} whileTap={{ scale: 0.94 }}
              className="relative flex items-center justify-center rounded-full" style={{ width: 64, height: 64, marginLeft: -14, zIndex: 9, background: t.btnBg, color: t.btnFg, boxShadow: `0 0 0 2.5px ${t.page}` }}>
              <motion.span className="flex" animate={{ rotate: open ? 45 : 0 }} transition={{ type: "spring", duration: 0.4, bounce: 0.25 }}><Plus size={26} strokeWidth={2.2} /></motion.span>
            </motion.button>
          </div>
          {/* Grows out of the button, as glass over what's behind it */}
          <AnimatePresence>
            {open && (
              <motion.div role="dialog" aria-label="Add someone" className="absolute overflow-hidden"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, borderRadius: 60, filter: "blur(6px)" }} animate={{ opacity: 1, scale: 1, borderRadius: 30, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, filter: "blur(6px)", transition: { duration: 0.24, ease: EASE_OUT } }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.18 }}
                style={{ left: 0, right: 0, top: 80, originX: `${(64 + inn.length * 50 + 18) / 358}`, originY: 0, padding: "18px 18px 10px", background: t.dark ? "rgba(40,41,45,.72)" : "rgba(255,255,255,.72)", backdropFilter: "blur(18px) saturate(1.6)", WebkitBackdropFilter: "blur(18px) saturate(1.6)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.9), inset 0 0 0 1px rgba(255,255,255,.5), 0 18px 50px rgba(0,0,0,.2), 0 2px 8px rgba(0,0,0,.08)" }}>
                <p style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.015em", padding: "0 2px 6px" }}>Add someone</p>
                {left.map((r) => (
                  <button key={r.id} onClick={() => add(r)} className={`flex w-full items-center text-left ${PRESS}`} style={{ minHeight: 62, gap: 12 }}>
                    <motion.span layoutId={`face-${r.id}`} transition={fly} className="rounded-full"><Face who={r} size={44} /></motion.span>
                    <span className="min-w-0 flex-1">
                      <span className="block" style={{ fontSize: 17, lineHeight: "21px", fontWeight: 600 }}>{r.name}</span>
                      <span className="block" style={{ fontSize: 14, lineHeight: "18px", color: t.muted }}>{r.is}</span>
                    </span>
                    <span className="rounded-full" style={{ padding: "7px 14px", background: t.btnBg, color: t.btnFg, fontSize: 14, fontWeight: 600 }}>Add</span>
                  </button>
                ))}
                {left.length === 0 && <Muted style={{ padding: "6px 2px 14px" }}>Everyone is here.</Muted>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <Section style={{ marginTop: 26, marginBottom: 2 }}>What they can do</Section>
        <motion.div layout transition={fly} className="flex items-center" style={{ minHeight: 72, gap: 12, padding: "0 4px" }}>
          <Face who={RELATIVES.tolu} size={44} />
          <span className="min-w-0 flex-1"><span className="block" style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>You</span><span className="block" style={{ fontSize: 14, color: t.muted }}>Everything. Only you can move money</span></span>
        </motion.div>
        <AnimatePresence initial={false}>
          {inn.map((r) => (
            <motion.div key={r.id} layout initial={reduce ? false : { opacity: 0, y: -14, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.35, delay: 0.16, ease: EASE_OUT }} className="flex items-center" style={{ minHeight: 72, gap: 12, padding: "0 4px", borderTop: `1px solid ${t.line}` }}>
              <Face who={r} size={44} />
              <span className="min-w-0 flex-1"><span className="block" style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{r.name}</span>
                <span className="block" style={{ fontSize: 14, color: t.muted }}>{money[r.id] ? "Can look and stop payments" : named("Can look at {his} accounts")}</span></span>
              <Toggle on={!!money[r.id]} label={`${r.name} can stop payments`} onClick={() => setMoney((m) => ({ ...m, [r.id]: !m[r.id] }))} />
            </motion.div>
          ))}
        </AnimatePresence>
        {inn.length === 0 && <Muted style={{ padding: "12px 4px", borderTop: `1px solid ${t.line}` }}>Nobody else yet. Tap the plus to add family.</Muted>}
      </div>
      <Actions>
        <Btn kind="line" onClick={() => go("home")}>Not now</Btn>
        <Btn onClick={() => go("home")}>{inn.length > 1 ? `Invite ${inn.length} people` : inn.length ? `Invite ${inn[0].name}` : "Done"}</Btn>
      </Actions>
    </LayoutGroup>
  );
}

/* 13 Stop for today: saved, where you'll pick up, reminders the user schedules (theme 2 Dual Process, theme 6 calm) */

function Pause() {
  return <Screen><PauseBody /></Screen>;
}
function PauseBody() {
  const go = useGo();
  const t = useT();
  const [pick, setPick] = useState(1);
  const opts = ["Never", "Monday, 9am", "In a week"];
  const named = useNamed();
  const done = [named("Told us about {name}"), "Added the certificate", "Stopped 3 payments", "Paid Hartley & Sons"];
  return (
    <>
      <Field hue={JOB.rest} h={440} />
      <Top close onBack={() => go("home")} />
      <div className={scroll} style={{ padding: `${TOP}px 16px 0` }}>
        <Headline style={{ padding: "0 4px" }}>That&rsquo;s enough for today.</Headline>
        <Muted style={{ fontSize: 17, lineHeight: "24px", marginTop: 8, padding: "0 4px" }}>Everything is saved. Nothing will change while you&rsquo;re away.</Muted>
        <Group style={{ marginTop: 20 }}>
          {done.map((d) => <Row key={d} icon={<Glyph kind="done" size={16} />} label={<span style={{ color: t.text }}>{d}</span>} />)}
        </Group>
        <Group style={{ marginTop: 10 }}>
          <Row icon={<Glyph kind="now" size={16} />} label="Next time" value="Apply for probate" />
        </Group>
        <Section style={{ marginTop: 24 }}>Remind me</Section>
        <div role="radiogroup" className="flex flex-wrap" style={{ gap: 8 }}>
          {opts.map((o, i) => <Chip key={o} on={pick === i} onClick={() => setPick(i)}>{o}</Chip>)}
        </div>
      </div>
      <Actions><Btn onClick={() => go("home")}>Close</Btn></Actions>
    </>
  );
}

/* 14 Who does what: the whole service, not just the bank's part (theme 7, service blueprint) */

function Who() {
  return <Screen><WhoBody /></Screen>;
}
function WhoBody() {
  const go = useGo();
  const t = useT();
  const noWill = useNoWill();
  const lanes: { who: string; items: { k: GlyphKind; t: string; s: string }[] }[] = [
    { who: "You", items: [{ k: "now", t: "Apply for probate", s: "GOV.UK" }, { k: "now", t: "Call Tell Us Once", s: "Within 28 days" }] },
    { who: "Us", items: [{ k: "done", t: "Freeze and value", s: "14 Dec" }, { k: "done", t: "Tell Aviva, EE, TV", s: "12 Dec" }, { k: "next", t: "Pay out the estate", s: "After grant" }] },
    { who: "Others", items: [{ k: "waiting", t: "Probate Registry", s: noWill ? "~10 weeks" : "~5 weeks" }, { k: "waiting", t: "Aviva, EE, TV", s: "Letters, ~10 days" }] },
  ];
  return (
    <>
      <Field hue={useOwnHue()} h={280} />
      <Top back onBack={() => go("home")} title="Who does what" />
      <div className={scroll} style={{ padding: `${TOP}px 16px 0` }}>
        {lanes.map((l, i) => (
          <div key={l.who} style={{ marginTop: i ? 22 : 8 }}>
            <Section>{l.who}</Section>
            <Group>
              {l.items.map((it) => <Row key={it.t} icon={<Glyph kind={it.k} size={16} />} label={<span style={{ color: it.k === "done" ? t.muted : t.text }}>{it.t}</span>} value={<span style={{ color: t.muted }}>{it.s}</span>} />)}
            </Group>
          </div>
        ))}
        <div className="flex flex-wrap" style={{ padding: "16px 4px 12px", gap: "6px 16px" }}>
          {([["done", "Done"], ["now", "Now"], ["next", "Later"], ["waiting", "Waiting on others"]] as [GlyphKind, string][]).map(([k, label]) => (
            <span key={k} className="flex items-center" style={{ gap: 6, fontSize: 13, color: t.muted }}><Glyph kind={k} size={12} />{label}</span>
          ))}
        </div>
      </div>
    </>
  );
}

/* ── registry ───────────────────────────────────────────── */

const w = (id: string, title: string, Component: ScreenDef["Component"], dark = false): ScreenDef => ({ id, title, tone: dark ? "light" : "dark", bg: dark ? C.night : C.paper, Component });

export const allScreens: ScreenDef[] = [
  w("lt-welcome", "01 Tell us about a death", Welcome),
  w("lt-relation", "02 Who are you here for?", Relation),
  w("lt-role", "03 What's your part in this?", Role),
  w("lt-naming", "04 What do you call him?", Naming),
  w("lt-verify", "05 What you can do, and when", Verify),
  w("lt-home", "06 Peter's accounts", Home),
  w("lt-payments", "07 Payments still going out", () => <PaymentsView />),
  w("lt-pull", "08 Pull off what should stop", () => <PaymentsView pull />),
  w("lt-stop", "09 Stop this payment?", () => <PaymentsView sheet="sky" />),
  w("lt-stop-done", "10 The sheet becomes its result", () => <PaymentsView stopped={["sky"]} sheet="sky" sheetDone />),
  w("lt-payments-after", "11 Three stopped", () => <PaymentsView stopped={["sky", "gym", "spotify"]} />),
  w("lt-cert", "12 Filed once", Cert),
  w("lt-cert-error", "13 Couldn't read it", CertError),
  w("lt-funeral", "14 Their bank details, typed in", Funeral),
  w("lt-funeral-review", "15 Check and pay", FuneralReview),
  w("lt-funeral-sent", "16 Sent", FuneralSent),
  w("lt-probate", "17 Probate", Probate),
  w("lt-who", "18 Who does what", Who),
  w("lt-chat", "19 Ask the assistant", Chat),
  w("lt-helper", "20 Let Kunle help", Helper),
  w("lt-pause", "21 Enough for today", Pause),
  w("lt-home-after", "22 Home, two weeks on", HomeAfter),
  w("lt-home-night", "23 Home at night", HomeNight, true),
];
/** The same screens for other people: nothing is redrawn, only who died changes. */
export const peopleScreens: ScreenDef[] = [
  w("lt-home-sister", "Home, for a sister", asPerson("sister", Home)),
  w("lt-role-son", "What's your part in this? For a son", asPerson("son", Role)),
  w("lt-probate-son", "Probate with no will, for a son", asPerson("son", Probate)),
  w("lt-chat-husband", "The assistant, for a husband", asPerson("husband", Chat)),
  w("lt-home-nan", "Home, for a nan", asPerson("nan", Home)),
];
export const byId = (id: string) => allScreens.find((s) => s.id === id) ?? peopleScreens.find((s) => s.id === id);

/* Live versions used by the prototype (payments read and write the shared state). */
export const stepScreen: Record<Step, ScreenDef["Component"]> = {
  welcome: Welcome, relation: Relation, role: Role, naming: Naming, verify: Verify, home: Home, payments: () => <PaymentsView />, cert: Cert,
  funeral: Funeral, funeralSent: FuneralSent, probate: Probate, chat: Chat, helper: Helper, pause: Pause, who: Who,
};
