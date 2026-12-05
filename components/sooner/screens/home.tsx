import type { ScreenDef } from "@/components/cs/types";
import type { ReactNode } from "react";
import {
  X, Stethoscope, MapPin, Car, Pill, Clock, CalendarPlus, Navigation, Check, Shirt, Utensils,
  House, ClipboardCheck, Footprints, MessagesSquare, Phone as PhoneIcon, ShieldCheck, Play, Armchair, MoveHorizontal, ArrowUpFromLine,
} from "lucide-react";
import { sooner } from "../tokens";
import { Screen, Body, Title, Lead, BottomBar, PrimaryButton, SecondaryButton, Notice, photo } from "../ui";

/* Owned by the "while you wait" screens agent. See docs/case-studies/sooner-SPEC.md (home.tsx). */

const C = sooner.color;
const G = sooner.space.gutter;
const ic = { size: 20, strokeWidth: 1.75 } as const;
const shadow = "0 1px 2px rgba(19,32,30,.04), 0 8px 24px -12px rgba(19,32,30,.12)";
const serif = { fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 50, "opsz" 72' } as const;

/* ── Shared bits ─────────────────────────────────────── */

/** Modal header: a 44pt close target on the left, an optional label centred, an optional trailing item. */
function ModalBar({ label, right }: { label?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between" style={{ height: 44, padding: `0 ${G - 10}px`, margin: "6px 0 10px" }}>
      <span className="inline-flex items-center justify-center" style={{ width: 44, height: 44, color: C.ink }} aria-label="Close">
        <X size={24} strokeWidth={1.75} />
      </span>
      {label && <span style={{ fontSize: 17, fontWeight: 600 }}>{label}</span>}
      <span className="inline-flex items-center justify-end" style={{ minWidth: 44, paddingRight: 10 }}>{right}</span>
    </div>
  );
}

function Row({ icon, title, sub, last = false, trailing }: { icon: ReactNode; title: ReactNode; sub?: ReactNode; last?: boolean; trailing?: ReactNode }) {
  return (
    <div className="flex items-start gap-[14px]" style={{ padding: "12px 0", borderBottom: last ? undefined : `1px solid ${C.line}` }}>
      <span className="shrink-0" style={{ color: C.muted, marginTop: 1 }}>{icon}</span>
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{title}</p>
        {sub && <p style={{ ...sooner.type.small, color: C.muted, marginTop: 2 }}>{sub}</p>}
      </div>
      {trailing}
    </div>
  );
}

/** iOS tab bar. Mirrors the one in plan.tsx (same tabs, icons and active pill) and carries the home-indicator safe area itself. */
function TabBar({ active }: { active: "Home" | "Check-in" | "Getting ready" | "Messages" }) {
  const tabs = [
    { label: "Home", Icon: House },
    { label: "Check-in", Icon: ClipboardCheck },
    { label: "Getting ready", Icon: Footprints },
    { label: "Messages", Icon: MessagesSquare },
  ] as const;
  return (
    <div className="flex shrink-0" style={{ height: 52 + 34, paddingBottom: 34, background: "rgba(246,245,241,.92)", backdropFilter: "blur(20px)", borderTop: `1px solid ${C.line}` }}>
      {tabs.map(({ label, Icon }) => {
        const on = label === active;
        return (
          <div key={label} className="flex-1 flex flex-col items-center justify-center gap-[2px]" style={{ paddingTop: 4 }} aria-current={on ? "page" : undefined}>
            <span className="inline-flex items-center justify-center" style={{ width: 56, height: 28, borderRadius: 999, background: on ? C.accentTint : "transparent" }}>
              <Icon size={23} strokeWidth={on ? 2.25 : 1.75} color={on ? C.accent : C.muted} />
            </span>
            <span style={{ fontSize: 11, lineHeight: "13px", fontWeight: on ? 700 : 500, color: on ? C.accent : C.muted, letterSpacing: "0.005em" }}>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

/** Calm safety-netting block: fixed wording, real call buttons, no alarm colour on the container. */
function SafetyNet() {
  return (
    <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, padding: "14px 16px 16px" }}>
      <div className="flex items-center gap-[8px]">
        <PhoneIcon size={18} strokeWidth={1.75} color={C.ink} />
        <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 700 }}>If things get worse before then</p>
      </div>
      <p style={{ ...sooner.type.small, color: C.ink, marginTop: 6 }}>
        If you have severe pain, swelling, a fever or you can&rsquo;t put weight on your leg, call 111. In an emergency call 999.
      </p>
      <div className="grid grid-cols-2 gap-[8px]" style={{ marginTop: 12 }}>
        <span className="flex items-center justify-center gap-[8px]" style={{ height: 48, borderRadius: 14, background: C.surface, border: `1px solid ${C.line}`, fontSize: 16, fontWeight: 600 }}>
          <PhoneIcon size={17} strokeWidth={1.75} /> Call 111
        </span>
        <span className="flex items-center justify-center gap-[8px]" style={{ height: 48, borderRadius: 14, background: C.surface, border: `1px solid ${C.line}`, fontSize: 16, fontWeight: 600, color: C.urgent }}>
          <PhoneIcon size={17} strokeWidth={1.75} /> Call 999
        </span>
      </div>
    </div>
  );
}

/* ── Short-notice slot offer ─────────────────────────── */

/** Countdown ring: time left as a calm, filled arc, with the exact deadline in words beside it. */
function Countdown({ left = 108, total = 120 }: { left?: number; total?: number }) {
  const r = 17, c = 2 * Math.PI * r, frac = left / total;
  return (
    <div className="flex items-center gap-[12px]" style={{ padding: "12px 14px", borderRadius: 16, background: C.amberTint }}>
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden className="shrink-0">
        <circle cx="20" cy="20" r={r} fill="none" stroke="rgba(162,82,11,.18)" strokeWidth="4" />
        <circle cx="20" cy="20" r={r} fill="none" stroke={C.amber} strokeWidth="4" strokeLinecap="round" strokeDasharray={`${c * frac} ${c}`} transform="rotate(-90 20 20)" />
        <Clock x="12" y="12" width="16" height="16" strokeWidth={2} color={C.amber} />
      </svg>
      <div className="flex-1">
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 700, color: C.ink, fontVariantNumeric: "tabular-nums" }}>Reply within 1h 48m</p>
        <p style={{ ...sooner.type.small, color: C.muted }}>Please reply by 11:20am today</p>
      </div>
    </div>
  );
}

function Offer() {
  return (
    <Screen>
      <ModalBar label="Earlier appointment" />
      <Body>
        <Title>Can you come on Thursday?</Title>
        <div style={{ marginTop: 16 }}>
          <Countdown />
        </div>
        <div style={{ marginTop: 12, background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, boxShadow: shadow, padding: "14px 16px 2px" }}>
          <p style={{ ...serif, fontSize: 23, lineHeight: "28px", fontWeight: 560, letterSpacing: "-0.01em" }}>Thursday 10 December</p>
          <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600, color: C.accent, marginTop: 2 }}>9:20am · about 2 hours</p>
          <div style={{ marginTop: 6 }}>
            <Row icon={<Stethoscope {...ic} />} title="Pre-op assessment" sub="A check-up before your surgery" />
            <Row icon={<MapPin {...ic} />} title="Westfield Treatment Centre" sub="6.2 miles from home" />
            <Row icon={<Car {...ic} />} title="Dennis drives you" sub="Free Blue Badge parking at the entrance" />
            <Row icon={<Pill {...ic} />} title="Bring your medicines" sub="A list or the boxes is fine" last />
          </div>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton icon={<Check size={20} strokeWidth={2.25} />}>Accept this slot</PrimaryButton>
        <SecondaryButton>I can&rsquo;t make it</SecondaryButton>
        <div className="flex items-center justify-center gap-[6px]" style={{ ...sooner.type.small, color: C.muted, marginTop: 2 }}>
          <ShieldCheck size={16} strokeWidth={1.75} color={C.accent} />
          <span>Saying no won&rsquo;t affect your place on the list.</span>
        </div>
      </BottomBar>
    </Screen>
  );
}

/* ── Booked + getting ready ──────────────────────────── */

function SmallAction({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="flex-1 flex items-center justify-center gap-[8px]" style={{ height: 48, borderRadius: 14, background: C.card, border: `1px solid ${C.line}`, fontSize: 16, fontWeight: 600, color: C.accent }}>
      {icon}{children}
    </span>
  );
}

function Prep({ icon, children, sub }: { icon: ReactNode; children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="flex items-start gap-[12px]" style={{ padding: "11px 0" }}>
      <span className="inline-flex items-center justify-center shrink-0" style={{ width: 32, height: 32, borderRadius: 10, background: C.accentTint, color: C.accent }}>{icon}</span>
      <div className="flex-1 min-w-0" style={{ paddingTop: 4 }}>
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 500 }}>{children}</p>
        {sub && <p style={{ ...sooner.type.small, color: C.muted, marginTop: 1 }}>{sub}</p>}
      </div>
    </div>
  );
}

function Accepted() {
  const s = { size: 18, strokeWidth: 1.75 } as const;
  return (
    <Screen>
      <ModalBar />
      <Body>
        <span className="inline-flex items-center justify-center" style={{ width: 48, height: 48, borderRadius: 999, background: C.accent, color: "#fff" }}>
          <Check size={26} strokeWidth={2.5} />
        </span>
        <Title style={{ marginTop: 14 }}>You&rsquo;re booked in</Title>
        <Lead style={{ marginTop: 8, color: C.ink }}>
          Pre-op assessment, <b style={{ fontWeight: 600 }}>Thursday 10 December at 9:20am</b>, Westfield Treatment Centre.
        </Lead>
        <div className="flex gap-[10px]" style={{ marginTop: 16 }}>
          <SmallAction icon={<CalendarPlus size={18} strokeWidth={1.75} />}>Add to calendar</SmallAction>
          <SmallAction icon={<Navigation size={18} strokeWidth={1.75} />}>Directions</SmallAction>
        </div>

        <p style={{ ...sooner.type.heading, marginTop: 22 }}>Before you go</p>
        <div style={{ marginTop: 4 }}>
          <Prep icon={<Pill {...s} />}>Bring your medicines, or a list</Prep>
          <Prep icon={<Shirt {...s} />}>Wear loose trousers you can roll up</Prep>
          <Prep icon={<Utensils {...s} />} sub="Eat and drink as normal before this check-up.">No need to fast</Prep>
        </div>

        <div className="flex items-center gap-[12px]" style={{ marginTop: 12, padding: "12px 14px", borderRadius: 16, background: C.card, border: `1px solid ${C.line}` }}>
          <span className="inline-flex items-center justify-center shrink-0" style={{ width: 40, height: 40, borderRadius: 999, background: C.night, color: C.dawn, fontSize: 16, fontWeight: 700 }}>F</span>
          <div className="flex-1 min-w-0" style={{ ...sooner.type.small }}>
            <p style={{ fontWeight: 700, color: C.ink }}>We&rsquo;ve told Funmi</p>
            <p style={{ color: C.muted }}>Dennis can drop you at the entrance.</p>
          </div>
          <Check size={20} strokeWidth={2} color={C.accent} />
        </div>
      </Body>
      <BottomBar note={<>Need to change it? <span style={{ color: C.accent, fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 }}>Call the booking team</span></>}>
        <PrimaryButton>Done</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── Fortnightly check-in ────────────────────────────── */

/** 0–10 scale with last time's answer marked above its cell in words, not colour alone. */
function ScaleCard({ value, last }: { value: number; last: number }) {
  return (
    <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 22, padding: "18px 16px 16px", boxShadow: shadow, position: "relative" }}>
      <div className="flex items-end justify-between">
        <div className="flex items-baseline gap-[6px]">
          <span style={{ ...serif, fontSize: 48, lineHeight: "48px", fontWeight: 560, color: C.accent, fontVariantNumeric: "tabular-nums" }}>{value}</span>
          <span style={{ fontSize: 17, fontWeight: 600, color: C.muted }}>out of 10</span>
        </div>
      </div>
      <div className="grid gap-[4px]" style={{ gridTemplateColumns: "repeat(11, 1fr)", marginTop: 34 }}>
        {Array.from({ length: 11 }).map((_, i) => (
          <span key={i} className="relative flex items-center justify-center" style={{
            height: 48, borderRadius: 10, fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums",
            background: i === value ? C.accent : C.card, color: i === value ? "#fff" : C.ink,
            border: `${i === last ? 2 : 1}px ${i === last ? "dashed" : "solid"} ${i === value ? C.accent : i === last ? C.muted : C.line}`,
          }}>
            {i}
            {i === last && (
              <span className="absolute flex flex-col items-center" style={{ bottom: "100%", marginBottom: 4, left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap" }}>
                <span style={{ fontSize: 12, lineHeight: "14px", fontWeight: 700, color: C.muted }}>Last time: {last}</span>
              </span>
            )}
          </span>
        ))}
      </div>
      <div className="flex justify-between" style={{ ...sooner.type.small, color: C.muted, marginTop: 8 }}>
        <span>No pain</span><span>Worst pain</span>
      </div>
    </div>
  );
}

function CheckIn() {
  return (
    <Screen>
      <ModalBar label="Check-in" right={<span style={{ ...sooner.type.small, color: C.muted, whiteSpace: "nowrap" }}>About 1 min</span>} />
      <div style={{ padding: `0 ${G}px` }}>
        <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
          <span style={{ ...sooner.type.small, color: C.ink, fontWeight: 600 }}>Question 2 of 4</span>
          <span style={{ ...sooner.type.small, color: C.muted }}>Pain resting: 5 · <span style={{ color: C.accent, fontWeight: 600 }}>Change</span></span>
        </div>
        <div className="grid grid-cols-4 gap-[6px]" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ height: 6, borderRadius: 999, background: i < 2 ? C.accent : C.line }} />
          ))}
        </div>
      </div>
      <Body style={{ paddingTop: 26 }}>
        <p style={{ ...sooner.type.micro, color: C.accent, textTransform: "uppercase" }}>The last two weeks</p>
        <Title style={{ marginTop: 8 }}>How bad is the pain when you walk?</Title>
        <div style={{ marginTop: 22, position: "relative" }}>
          {/* the next question peeks out underneath, so it reads as a short stack of cards */}
          <div aria-hidden style={{ position: "absolute", left: 12, right: 12, bottom: -10, height: 40, borderRadius: 20, background: C.card, border: `1px solid ${C.line}` }} />
          <div aria-hidden style={{ position: "absolute", left: 26, right: 26, bottom: -20, height: 40, borderRadius: 18, background: C.card, border: `1px solid ${C.line}`, opacity: 0.6 }} />
          <ScaleCard value={8} last={6} />
        </div>
        <div style={{ marginTop: 34 }}>
          <Notice tone="safety" title="Not for emergencies">
            If you have severe pain, swelling, a fever or you can&rsquo;t put weight on your leg, call 111. In an emergency call 999.
          </Notice>
        </div>
        <p style={{ ...sooner.type.small, fontSize: 13, lineHeight: "18px", color: C.muted, marginTop: 12 }}>
          Sooner doesn&rsquo;t give medical advice. Your hospital team reviews what you tell us.
        </p>
      </Body>
      <BottomBar>
        <PrimaryButton>Next question</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── Check-in result: flagged for review ─────────────── */

function Step({ n, done = false, children, last = false }: { n: number; done?: boolean; children: ReactNode; last?: boolean }) {
  return (
    <div className="flex gap-[12px]">
      <div className="flex flex-col items-center">
        <span className="inline-flex items-center justify-center shrink-0" style={{ width: 26, height: 26, borderRadius: 999, background: done ? C.accent : C.card, border: done ? "none" : `2px solid ${C.accent}`, color: done ? "#fff" : C.accent, fontSize: 13, fontWeight: 700 }}>
          {done ? <Check size={15} strokeWidth={3} /> : n}
        </span>
        {!last && <span style={{ width: 2, flex: 1, background: C.line, margin: "3px 0" }} />}
      </div>
      <p style={{ fontSize: 16, lineHeight: "22px", paddingTop: 2, paddingBottom: last ? 0 : 12 }}>{children}</p>
    </div>
  );
}

function Flagged() {
  return (
    <Screen>
      <ModalBar label="Check-in sent" />
      <Body>
        <Title>A nurse will look at this</Title>
        <Lead style={{ marginTop: 8, fontSize: 16, lineHeight: "22px" }}>
          Your pain when walking has gone up from 6 to 8. We&rsquo;ve asked a specialist nurse to look at this. They&rsquo;ll contact you within 2 working days.
        </Lead>

        <p style={{ ...sooner.type.micro, color: C.muted, textTransform: "uppercase", marginTop: 20, marginBottom: 10 }}>What happens next</p>
        <Step n={1} done>Your answers are with the nurse</Step>
        <Step n={2}>Reviewed by <b style={{ fontWeight: 600 }}>Wednesday 9 December</b></Step>
        <Step n={3}>If they need to talk, they&rsquo;ll call after 9am</Step>
        <Step n={4} last>Your place on the list won&rsquo;t go down</Step>

        <p style={{ ...sooner.type.small, color: C.muted, marginTop: 14 }}>
          In the meantime, your GP or pharmacist can help with pain relief.
        </p>
        <div style={{ marginTop: 12 }}><SafetyNet /></div>
      </Body>
      <BottomBar>
        <PrimaryButton>OK</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── Getting ready (prehab) ──────────────────────────── */

function WeekDots() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const done = [true, false, true, false, false, false, false];
  const today = 3;
  return (
    <div className="flex justify-between" style={{ marginTop: 12 }}>
      {days.map((d, i) => (
        <div key={i} className="flex flex-col items-center gap-[4px]">
          <span className="inline-flex items-center justify-center" style={{
            width: 32, height: 32, borderRadius: 999,
            background: done[i] ? C.accentTint : "transparent",
            border: i === today ? `2px solid ${C.accent}` : done[i] ? "none" : `1px solid ${C.line}`,
            color: C.accent,
          }}>
            {done[i] && <Check size={16} strokeWidth={2.5} />}
          </span>
          <span style={{ fontSize: 12, lineHeight: "14px", fontWeight: i === today ? 700 : 500, color: i === today ? C.ink : C.muted }}>{i === today ? "Today" : d}</span>
        </div>
      ))}
    </div>
  );
}

function Exercise({ icon, name, detail, done = false, last = false }: { icon: ReactNode; name: string; detail: string; done?: boolean; last?: boolean }) {
  return (
    <div className="flex items-center gap-[12px]" style={{ padding: "10px 0", borderBottom: last ? undefined : `1px solid ${C.line}` }}>
      <span className="inline-flex items-center justify-center shrink-0" style={{ width: 44, height: 44, borderRadius: 12, background: done ? C.surface : C.accentTint, color: done ? C.muted : C.accent }}>{icon}</span>
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{name}</p>
        <p style={{ ...sooner.type.small, color: C.muted }}>{detail}</p>
      </div>
      {done ? (
        <span className="inline-flex items-center gap-[4px]" style={{ ...sooner.type.small, fontWeight: 600, color: C.accent }}>
          <Check size={16} strokeWidth={2.5} /> Done
        </span>
      ) : (
        <span className="inline-flex items-center justify-center" style={{ width: 44, height: 44, borderRadius: 999, background: C.accent, color: "#fff" }} aria-label="Start">
          <Play size={18} strokeWidth={2} fill="#fff" style={{ marginLeft: 2 }} />
        </span>
      )}
    </div>
  );
}

function Prehab() {
  const e = { size: 22, strokeWidth: 1.75 } as const;
  return (
    <Screen style={{ paddingTop: 0, paddingBottom: 0 }}>
      <div className="relative shrink-0" style={{ height: 214 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo("older-women-exercise-class.jpg")} alt="" className="absolute inset-0 w-full h-full" style={{ objectFit: "cover", objectPosition: "50% 35%" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(16,32,29,.45) 0%, rgba(16,32,29,0) 35%, rgba(16,32,29,.15) 55%, rgba(16,32,29,.82) 100%)" }} />
        <div className="absolute" style={{ left: G, right: G, bottom: 16, color: "#fff" }}>
          <p style={{ ...sooner.type.micro, textTransform: "uppercase", color: C.dawn }}>Waiting well · week 3</p>
          <p style={{ ...serif, ...sooner.type.title, marginTop: 6 }}>Getting ready for surgery</p>
        </div>
      </div>

      <div className="flex-1 overflow-hidden" style={{ padding: `16px ${G}px 0` }}>
        <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, padding: "14px 16px 12px" }}>
          <div className="flex items-baseline justify-between">
            <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 700 }}>This week</p>
            <p style={{ ...sooner.type.small, color: C.muted }}>2 of 3 sessions</p>
          </div>
          <WeekDots />
          <p style={{ ...sooner.type.small, color: C.muted, marginTop: 10 }}>Rest days are part of the plan.</p>
        </div>

        <p style={{ ...sooner.type.micro, color: C.muted, textTransform: "uppercase", marginTop: 16 }}>Today&rsquo;s session · 15 min</p>
        <div style={{ marginTop: 2 }}>
          <Exercise icon={<Armchair {...e} />} name="Seated knee extension" detail="10 each leg · 5 min" done />
          <Exercise icon={<MoveHorizontal {...e} />} name="Heel slides" detail="10 each leg · 5 min" done />
          <Exercise icon={<ArrowUpFromLine {...e} />} name="Sit to stand" detail="5 times, use your hands · 5 min" last />
        </div>

        <div className="flex items-start gap-[10px]" style={{ marginTop: 6, ...sooner.type.small, color: C.muted }}>
          <ShieldCheck size={18} strokeWidth={1.75} color={C.accent} className="shrink-0" style={{ marginTop: 1 }} />
          <span><b style={{ color: C.ink, fontWeight: 600 }}>Agreed with your physio team.</b> Stop if anything causes sharp pain, and ask your physio.</span>
        </div>
      </div>

      <div style={{ padding: `12px ${G}px 12px` }}>
        <PrimaryButton icon={<Play size={18} strokeWidth={2} fill="#fff" />}>Start sit to stand</PrimaryButton>
      </div>
      <TabBar active="Getting ready" />
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "home-offer", title: "Short-notice slot offer", tone: "dark", bg: C.surface, Component: Offer },
  { id: "home-accepted", title: "Booked + getting ready", tone: "dark", bg: C.surface, Component: Accepted },
  { id: "home-checkin", title: "Fortnightly check-in", tone: "dark", bg: C.surface, Component: CheckIn },
  { id: "home-flagged", title: "Check-in result: flagged for review", tone: "dark", bg: C.surface, Component: Flagged },
  { id: "home-prep", title: "Getting ready (prehab)", tone: "light", bg: C.surface, Component: Prehab },
];
