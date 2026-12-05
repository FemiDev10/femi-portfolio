import type { ReactNode } from "react";
import {
  Bell, MessageSquare, Mail, Mailbox, Moon, ChevronRight, House, ClipboardCheck, Footprints, MessagesSquare,
  Zap, CalendarClock, Clock, CircleCheck, Check, ShieldCheck, Hospital, HeartPulse,
} from "lucide-react";
import type { ScreenDef } from "@/components/cs/types";
import { SAFE_BOTTOM } from "@/components/cs/Phone";
import { sooner } from "../tokens";
import { Screen, FunnelBar, NavBar, Body, Title, Lead, BottomBar, PrimaryButton, Toggle, Card, Tag, Notice } from "../ui";
import { PathwayGlyph } from "../Brand";

/* Owned by the plan-screens agent. See docs/case-studies/sooner-SPEC.md and sooner-copy.md (plan.tsx). */

const C = sooner.color;
const T = sooner.type;
const G = sooner.space.gutter;
const RANGE = "Most people at this hospital wait 18 to 30 weeks from here.";

/* ── Local pieces ─────────────────────────────────────── */

const ic = { size: 22, strokeWidth: 1.75 } as const;

/** Rounded icon well used in grouped lists (smaller than IconTile so rows stay 64pt). */
function Well({ children, on = true }: { children: ReactNode; on?: boolean }) {
  return (
    <span className="inline-flex items-center justify-center shrink-0" style={{ width: 40, height: 40, borderRadius: 11, background: on ? C.accentTint : C.surface, color: on ? C.accent : C.muted }}>
      {children}
    </span>
  );
}

/** One row of an iOS-style grouped list. */
function ListRow({ icon, label, sub, trailing, divider = true, on }: { icon: ReactNode; label: ReactNode; sub?: ReactNode; trailing?: ReactNode; divider?: boolean; on?: boolean }) {
  return (
    <div className="flex items-center gap-[14px]" style={{ minHeight: 64, padding: "10px 16px", borderTop: divider ? `1px solid ${C.line}` : undefined }}>
      <Well on={on}>{icon}</Well>
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{label}</p>
        {sub && <p style={{ ...T.small, color: C.muted, marginTop: 2 }}>{sub}</p>}
      </div>
      {trailing}
    </div>
  );
}

/** Toggle with its state also written out, so state never depends on colour or knob position alone. */
function LabelledToggle({ on }: { on: boolean }) {
  return (
    <span className="inline-flex items-center gap-[8px]">
      <span style={{ fontSize: 15, fontWeight: 600, color: on ? C.accent : C.muted, width: 26, textAlign: "right" }}>{on ? "On" : "Off"}</span>
      <Toggle on={on} />
    </span>
  );
}

/* ── 10 How should we contact you ─────────────────────── */

function Contact() {
  return (
    <Screen>
      <FunnelBar step={10} total={11} />
      <Body>
        <Title>How should we contact you?</Title>
        <Lead>Choose what works for you. You can change this at any time.</Lead>

        <div style={{ marginTop: 24, background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, overflow: "hidden" }}>
          <ListRow divider={false} on icon={<Bell {...ic} />} label="App notifications" sub="Offers and reminders" trailing={<LabelledToggle on />} />
          <ListRow on icon={<MessageSquare {...ic} />} label="Text messages" sub="07••• ••• 482" trailing={<LabelledToggle on />} />
          <ListRow on={false} icon={<Mail {...ic} />} label="Email" sub="No email added yet" trailing={<LabelledToggle on={false} />} />
          <ListRow on={false} icon={<Mailbox {...ic} />} label="Letters" sub="By post to your home" trailing={<LabelledToggle on={false} />} />
        </div>

        <div className="flex items-center gap-[14px]" style={{ marginTop: 16, minHeight: 64, padding: "10px 16px", background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card }}>
          <Well><Moon {...ic} /></Well>
          <div className="flex-1 min-w-0">
            <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>Quiet hours</p>
            <p style={{ ...T.small, color: C.muted, marginTop: 2 }}>No calls or texts before 9am</p>
          </div>
          <ChevronRight size={22} strokeWidth={1.75} color={C.muted} />
        </div>

        <div style={{ marginTop: 16 }}>
          <Notice>
            Urgent things, like a short-notice offer, always come by text too.
          </Notice>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 11 Your waiting plan ─────────────────────────────── */

function PlanRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-[14px]" style={{ padding: "12px 16px", borderTop: `1px solid ${C.line}` }}>
      <span style={{ color: C.accent, marginTop: 1 }}>{icon}</span>
      <div className="flex-1 min-w-0">
        <p style={{ ...T.small, color: C.muted }}>{label}</p>
        <p style={{ ...T.body, marginTop: 2 }}>{children}</p>
      </div>
    </div>
  );
}

function Summary() {
  return (
    <Screen>
      <FunnelBar step={11} total={11} />
      <Body>
        <Title>Your waiting plan</Title>
        <Lead>Where you are and what happens next.</Lead>

        <div style={{ marginTop: 20, background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, overflow: "hidden" }}>
          <div style={{ padding: "16px 16px 14px" }}>
            <PathwayGlyph stage={5} total={7} width={316} />
            <div className="flex items-baseline justify-between" style={{ marginTop: 12 }}>
              <p style={{ ...T.heading }}>Waiting for surgery</p>
              <p style={{ ...T.small, color: C.muted }}>Stage 5 of 7</p>
            </div>
            <p style={{ ...T.small, color: C.muted, marginTop: 2 }}>Since 2 September · Northgate</p>
          </div>
          <PlanRow icon={<Clock {...ic} />} label="How long">{RANGE}</PlanRow>
          <PlanRow icon={<Zap {...ic} />} label="Short-notice offers">
            <strong style={{ fontWeight: 600 }}>On.</strong>{" "}Weekdays, 24 hours&rsquo; notice, up to 25 miles.
          </PlanRow>
          <PlanRow icon={<CalendarClock {...ic} />} label="Check-ins">Every 2 weeks. Next one Monday 14 December.</PlanRow>
        </div>

        <div className="flex items-center gap-[14px]" style={{ marginTop: 12, minHeight: 64, padding: "12px 16px", background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card }}>
          <span className="shrink-0" style={{ width: 26, height: 26, borderRadius: 7, border: `2px solid ${C.faint}` }} />
          <div className="flex-1 min-w-0">
            <p style={{ ...T.small, color: C.muted }}>Your first step · 6 minutes</p>
            <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600, marginTop: 2 }}>Watch 3 knee exercises</p>
          </div>
          <ChevronRight size={22} strokeWidth={1.75} color={C.muted} />
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Finish</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── Home: your pathway ───────────────────────────────── */

type Stage = { label: string; date?: string; sub?: string };
const DONE: Stage[] = [
  { label: "Referral received", date: "14 Mar" },
  { label: "First appointment", date: "22 Apr" },
  { label: "Tests and scans", date: "3 Jun" },
  { label: "Decision about treatment", date: "2 Sep" },
];
const NEXT: Stage[] = [
  { label: "Pre-op assessment", sub: "A check-up before surgery" },
  { label: "Surgery" },
  { label: "Recovery" },
];

const RAIL = 28; // width of the timeline column
const DOT_DONE = 24;

/** The vertical connector between two timeline nodes. */
function Rail({ solid, top, bottom }: { solid: boolean; top?: boolean; bottom?: boolean }) {
  return (
    <span
      className="absolute"
      style={{
        left: RAIL / 2 - 1, width: 2, top: top ? "50%" : 0, bottom: bottom ? "50%" : 0,
        background: solid ? C.accent : `repeating-linear-gradient(to bottom, ${C.faint} 0 3px, transparent 3px 7px)`,
      }}
    />
  );
}

function DoneRow({ s, first }: { s: Stage; first?: boolean }) {
  return (
    <div className="relative flex items-center gap-[12px]" style={{ height: 34 }}>
      <Rail solid top={first} />
      <span className="relative inline-flex items-center justify-center shrink-0" style={{ width: RAIL }}>
        <span className="inline-flex items-center justify-center" style={{ width: DOT_DONE, height: DOT_DONE, borderRadius: 999, background: C.accent }}>
          <Check size={14} strokeWidth={3} color="#fff" aria-label="Done" />
        </span>
      </span>
      <p className="flex-1" style={{ fontSize: 17, lineHeight: "22px", color: C.ink }}>{s.label}</p>
      <p style={{ ...T.small, color: C.muted, fontVariantNumeric: "tabular-nums" }}>{s.date}</p>
    </div>
  );
}

function NextRow({ s, last }: { s: Stage; last?: boolean }) {
  return (
    <div className="relative flex gap-[12px]" style={{ minHeight: 36, alignItems: s.sub ? "flex-start" : "center", paddingTop: s.sub ? 6 : 0, paddingBottom: s.sub ? 8 : 0 }}>
      <Rail solid={false} bottom={last} />
      <span className="relative inline-flex items-center justify-center shrink-0" style={{ width: RAIL, height: 24 }}>
        <span style={{ width: 14, height: 14, borderRadius: 999, background: C.surface, border: `2px solid ${C.faint}` }} />
      </span>
      <div className="flex-1">
        <p style={{ fontSize: 17, lineHeight: "24px", color: C.ink }}>{s.label}</p>
        {s.sub && <p style={{ ...T.small, color: C.muted }}>{s.sub}</p>}
      </div>
      {s.sub && <span style={{ ...T.small, fontWeight: 600, color: C.ink, height: 26, lineHeight: "24px", padding: "0 10px", borderRadius: 999, border: `1px solid ${C.line}`, background: C.card }}>Next</span>}
    </div>
  );
}

function NowRow() {
  return (
    <div className="relative flex gap-[12px]" style={{ padding: "6px 0" }}>
      <span className="absolute" style={{ left: RAIL / 2 - 1, width: 2, top: 0, height: 32, background: C.accent }} />
      <span className="absolute" style={{ left: RAIL / 2 - 1, width: 2, top: 32, bottom: 0, background: `repeating-linear-gradient(to bottom, ${C.faint} 0 3px, transparent 3px 7px)` }} />
      <span className="relative inline-flex justify-center shrink-0" style={{ width: RAIL, paddingTop: 18 }}>
        <span className="inline-flex items-center justify-center" style={{ width: 28, height: 28, borderRadius: 999, background: C.accentTint }}>
          <span style={{ width: 16, height: 16, borderRadius: 999, background: "#fff", border: `3px solid ${C.accent}` }} />
        </span>
      </span>
      <div className="flex-1" style={{ background: C.card, border: `2px solid ${C.accent}`, borderRadius: sooner.radius.card, padding: "14px 16px 0", boxShadow: "0 8px 24px -12px rgba(19,32,30,.25)" }}>
        <div className="flex items-center justify-between">
          <p style={{ ...T.heading }}>Waiting for surgery</p>
          <Tag tone="accent"><span style={{ width: 7, height: 7, borderRadius: 9, background: C.accent }} />Now</Tag>
        </div>
        <p style={{ ...T.body, color: C.ink, marginTop: 4 }}>{RANGE}</p>
        <div className="flex items-center justify-between" style={{ marginTop: 8, height: 44 }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: C.accent, textDecoration: "underline", textUnderlineOffset: 3 }}>Why a range?</span>
          <ChevronRight size={20} strokeWidth={1.75} color={C.accent} />
        </div>
        <div className="flex items-center gap-[8px]" style={{ borderTop: `1px solid ${C.line}`, margin: "0 -16px", padding: "11px 16px 12px" }}>
          <ShieldCheck size={18} strokeWidth={1.75} color={C.accent} />
          <span style={{ ...T.small, color: C.ink }}>Still on the list · confirmed 1 Dec</span>
        </div>
      </div>
    </div>
  );
}

function TabBar({ active }: { active: string }) {
  const tabs = [
    { label: "Home", Icon: House },
    { label: "Check-in", Icon: ClipboardCheck },
    { label: "Getting ready", Icon: Footprints },
    { label: "Messages", Icon: MessagesSquare },
  ];
  return (
    <div
      className="absolute inset-x-0 bottom-0 flex"
      style={{ height: 52 + SAFE_BOTTOM, paddingBottom: SAFE_BOTTOM, background: "rgba(246,245,241,.92)", backdropFilter: "blur(20px)", borderTop: `1px solid ${C.line}` }}
    >
      {tabs.map(({ label, Icon }) => {
        const on = label === active;
        return (
          <div key={label} className="flex-1 flex flex-col items-center justify-center gap-[2px]" style={{ paddingTop: 4 }}>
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

function Pathway() {
  return (
    <Screen style={{ paddingBottom: 0 }}>
      <div className="flex items-center justify-between" style={{ height: 44, padding: `0 ${G}px`, marginTop: 6 }}>
        <span style={{ ...T.small, fontSize: 15, color: C.muted }}>Good morning, Margaret</span>
        <span className="inline-flex items-center justify-center" style={{ width: 36, height: 36, borderRadius: 999, background: C.night, color: "#fff", fontSize: 15, fontWeight: 600 }}>M</span>
      </div>
      <Body>
        <Title>Your pathway</Title>
        <p style={{ ...T.small, fontSize: 15, color: C.muted, marginTop: 4 }}>Right knee replacement · Mr A. Okafor</p>

        <div style={{ marginTop: 16 }}>
          {DONE.map((s, i) => <DoneRow key={s.label} s={s} first={i === 0} />)}
          <NowRow />
          {NEXT.map((s, i) => <NextRow key={s.label} s={s} last={i === NEXT.length - 1} />)}
        </div>

        <div className="flex items-center gap-[14px]" style={{ marginTop: 14, minHeight: 64, padding: "10px 14px", background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card }}>
          <Well><Zap {...ic} /></Well>
          <div className="flex-1 min-w-0">
            <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>Short-notice offers: On</p>
            <p style={{ ...T.small, color: C.muted, marginTop: 1 }}>Weekdays, with 24 hours&rsquo; notice</p>
          </div>
          <ChevronRight size={22} strokeWidth={1.75} color={C.muted} />
        </div>
      </Body>
      <div style={{ height: 52 + SAFE_BOTTOM }} />
      <TabBar active="Home" />
    </Screen>
  );
}

/* ── Your estimated wait, explained ───────────────────── */

/* Share of people by weeks waited from this stage, in 2-week bins from 8 to 40 weeks. Illustrative shape. */
const BINS = [1, 2, 3, 5, 8, 11, 13, 13, 12, 10, 8, 5, 3, 2, 1, 1];
const BIN0 = 8;
const inRange = (w: number) => w >= 18 && w < 30;

function Distribution() {
  const W = 316, H = 72, gap = 3;
  const bw = (W - gap * (BINS.length - 1)) / BINS.length;
  const max = Math.max(...BINS);
  const x = (weeks: number) => ((weeks - BIN0) / (BINS.length * 2)) * W;
  return (
    <div>
      {/* bracket naming the range, so it's never shown by colour alone */}
      <div className="relative" style={{ height: 30 }}>
        <div className="absolute" style={{ left: x(18), width: x(30) - x(18), top: 0, textAlign: "center" }}>
          <span style={{ ...T.small, fontWeight: 600, color: C.accent }}>Most people</span>
        </div>
        <div className="absolute" style={{ left: x(18), width: x(30) - x(18) - gap, top: 22, height: 8, borderTop: `2px solid ${C.accent}`, borderLeft: `2px solid ${C.accent}`, borderRight: `2px solid ${C.accent}`, borderRadius: "4px 4px 0 0" }} />
      </div>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Most people wait between 18 and 30 weeks" style={{ display: "block", marginTop: 4 }}>
        <defs>
          <pattern id="plan-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="5" height="5" fill={C.surface} />
            <line x1="0" y1="0" x2="0" y2="5" stroke={C.line} strokeWidth="2.5" />
          </pattern>
        </defs>
        {BINS.map((v, i) => {
          const h = Math.max(4, (v / max) * (H - 4));
          const on = inRange(BIN0 + i * 2);
          return <rect key={i} x={i * (bw + gap)} y={H - h} width={bw} height={h} rx={3} fill={on ? C.accent : "url(#plan-hatch)"} />;
        })}
      </svg>
      <div className="relative" style={{ height: 20, marginTop: 6, ...T.small, color: C.muted, fontVariantNumeric: "tabular-nums" }}>
        {[10, 20, 30, 40].map((w) => (
          <span key={w} className="absolute" style={{ whiteSpace: "nowrap", left: x(w), transform: w === 40 ? "translateX(-100%)" : "translateX(-50%)" }}>{w}{w === 40 ? " wks" : ""}</span>
        ))}
      </div>
    </div>
  );
}

function Reason({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-[12px]">
      <span style={{ color: C.muted, marginTop: 1 }}>{icon}</span>
      <p style={{ ...T.body, flex: 1 }}>{children}</p>
    </div>
  );
}

function Estimate() {
  return (
    <Screen>
      <NavBar title="Your estimated wait" />
      <Body>
        <Title>Why we show a range</Title>
        <Lead style={{ color: C.ink }}>
          Hospitals don&rsquo;t see people strictly in the order they joined the list.
        </Lead>

        <Card style={{ marginTop: 18, padding: "16px 16px 12px" }}>
          <p style={{ fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 50, "opsz" 72', ...T.title, fontSize: 26, lineHeight: "30px" }}>18 to 30 weeks</p>
          <p style={{ ...T.small, color: C.muted, marginTop: 2, marginBottom: 10 }}>from here, for most people at Northgate</p>
          <Distribution />
        </Card>

        <p style={{ ...T.micro, color: C.accent, textTransform: "uppercase", marginTop: 20, marginBottom: 10 }}>Why waits vary</p>
        <div className="flex flex-col gap-[6px]">
          <Reason icon={<HeartPulse size={20} strokeWidth={1.75} />}>More urgent cases are seen first</Reason>
          <Reason icon={<CalendarClock size={20} strokeWidth={1.75} />}>Other people cancel or move</Reason>
          <Reason icon={<Clock size={20} strokeWidth={1.75} />}>Operating theatre time changes</Reason>
        </div>

        <p style={{ ...T.micro, color: C.accent, textTransform: "uppercase", marginTop: 20, marginBottom: 10 }}>What could make it sooner</p>
        <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, overflow: "hidden" }}>
          <div className="flex items-center gap-[12px]" style={{ minHeight: 52, padding: "8px 16px" }}>
            <CircleCheck size={22} strokeWidth={1.75} color={C.accent} />
            <p className="flex-1" style={{ fontSize: 17, fontWeight: 600 }}>Short-notice offers</p>
            <span style={{ ...T.small, fontWeight: 600, color: C.accent }}>On</span>
          </div>
          <div className="flex items-center gap-[12px]" style={{ minHeight: 52, padding: "8px 16px", borderTop: `1px solid ${C.line}` }}>
            <Hospital size={22} strokeWidth={1.75} color={C.muted} />
            <p className="flex-1" style={{ fontSize: 17, fontWeight: 600 }}>Be open to Westfield too</p>
            <ChevronRight size={20} strokeWidth={1.75} color={C.muted} />
          </div>
        </div>

        <p style={{ ...T.small, fontWeight: 400, color: C.muted, marginTop: 14 }}>
          An estimate, not a promise. Based on the last 6 months at this hospital. Updated 1 December.
        </p>
      </Body>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "plan-contact", title: "10 How should we contact you", tone: "dark", bg: C.surface, Component: Contact },
  { id: "plan-summary", title: "11 Your waiting plan", tone: "dark", bg: C.surface, Component: Summary },
  { id: "plan-pathway", title: "Home: your pathway", tone: "dark", bg: C.surface, Component: Pathway },
  { id: "plan-estimate", title: "Your estimated wait, explained", tone: "dark", bg: C.surface, Component: Estimate },
];
