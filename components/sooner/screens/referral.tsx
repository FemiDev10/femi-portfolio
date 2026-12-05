import type { ScreenDef } from "@/components/cs/types";
import { sooner } from "../tokens";
import type { ReactNode } from "react";
import { Building2, ShieldCheck, Stethoscope, FileText, CalendarDays, Check, Clock, MapPin, Hospital, Hourglass, UserRound, Bell, Timer } from "lucide-react";
import { Screen, FunnelBar, Body, Title, Lead, BottomBar, PrimaryButton, SecondaryButton, Notice, OptionRow } from "../ui";

/* Owned by the referral-screens agent. See docs/case-studies/sooner-SPEC.md.
   "How are you today" below is the reference exemplar for quality and structure: keep it, refine if you like. */

const C = sooner.color;

/** 0–10 scale as tappable numbered cells, with anchor labels at both ends. */
function Scale({ label, value, from, to }: { label: string; value: number; from: string; to: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between" style={{ marginBottom: 10 }}>
        <p style={{ fontSize: 17, fontWeight: 600 }}>{label}</p>
        <p style={{ fontSize: 15, fontWeight: 600, color: C.accent }}>{value} out of 10</p>
      </div>
      <div className="grid gap-[4px]" style={{ gridTemplateColumns: "repeat(11, 1fr)" }}>
        {Array.from({ length: 11 }).map((_, i) => (
          <span
            key={i}
            className="flex items-center justify-center"
            style={{
              height: 44, borderRadius: 10, fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums",
              background: i === value ? C.accent : C.card, color: i === value ? "#fff" : C.ink,
              border: `1px solid ${i === value ? C.accent : C.line}`,
            }}
          >
            {i}
          </span>
        ))}
      </div>
      <div className="flex justify-between" style={{ ...sooner.type.small, color: C.muted, marginTop: 6 }}>
        <span>{from}</span><span>{to}</span>
      </div>
    </div>
  );
}

function HowAreYou() {
  return (
    <Screen>
      <FunnelBar step={2} total={11} section="About your knee" />
      <Body>
        <Title>How is your knee today?</Title>
        <Lead>This is your starting point. We&rsquo;ll ask again every two weeks so the team can see if things change.</Lead>
        <div className="flex flex-col gap-[22px]" style={{ marginTop: 26 }}>
          <Scale label="Pain when resting" value={4} from="No pain" to="Worst pain" />
          <Scale label="Pain when walking" value={6} from="No pain" to="Worst pain" />
        </div>
        <div style={{ marginTop: 24 }}>
          <Notice tone="safety" title="Not for emergencies">
            If you have severe pain, swelling, a fever or you can&rsquo;t put weight on your leg, call 111. In an emergency call 999.
          </Notice>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 01 Is this your referral ─────────────────────────── */

function DetailRow({ icon, label, value, last = false }: { icon: ReactNode; label: string; value: ReactNode; last?: boolean }) {
  return (
    <div className="flex gap-[14px]" style={{ padding: "10px 0", borderBottom: last ? undefined : `1px solid ${C.line}` }}>
      <span className="shrink-0" style={{ color: C.muted, marginTop: 1 }}>{icon}</span>
      <div className="min-w-0">
        <p style={{ ...sooner.type.small, color: C.muted }}>{label}</p>
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600, marginTop: 1 }}>{value}</p>
      </div>
    </div>
  );
}

function IsThisYours() {
  const ic = { size: 20, strokeWidth: 1.75 } as const;
  return (
    <Screen>
      <FunnelBar step={1} total={11} section="Your referral" />
      <Body>
        <Title>Is this your referral?</Title>
        <Lead>We found this at your hospital. Please check it&rsquo;s right.</Lead>
        <div style={{ marginTop: 20, background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, overflow: "hidden", boxShadow: "0 1px 2px rgba(19,32,30,.04), 0 8px 24px -12px rgba(19,32,30,.12)" }}>
          <div className="flex items-center gap-[8px]" style={{ padding: "10px 16px", background: C.accentTint, color: C.accent }}>
            <Building2 size={16} strokeWidth={1.75} />
            <span style={{ fontSize: 14, lineHeight: "18px", fontWeight: 600 }}>From Northgate General Hospital</span>
            <span className="ml-auto" style={{ fontSize: 13, fontWeight: 500, color: C.muted }}>Today</span>
          </div>
          <div style={{ padding: "14px 16px 2px" }}>
            <p style={{ ...sooner.type.micro, color: C.muted, textTransform: "uppercase" }}>What for</p>
            <p style={{ fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 50, "opsz" 72', fontSize: 23, lineHeight: "28px", fontWeight: 560, letterSpacing: "-0.01em", marginTop: 4 }}>
              Right knee replacement
            </p>
            <p style={{ ...sooner.type.small, color: C.muted, marginTop: 2 }}>Trauma and orthopaedics (bones and joints)</p>
            <div style={{ marginTop: 8 }}>
              <DetailRow icon={<Stethoscope {...ic} />} label="Consultant" value="Mr A. Okafor" />
              <DetailRow icon={<FileText {...ic} />} label="Referred by your GP" value="14 March 2026" />
              <DetailRow icon={<CalendarDays {...ic} />} label="On the surgical list since" value="2 September 2026" last />
            </div>
          </div>
        </div>
        <p style={{ ...sooner.type.small, color: C.muted, marginTop: 12 }}>
          If something&rsquo;s wrong, we&rsquo;ll tell the hospital team. It won&rsquo;t change your place on the list.
        </p>
      </Body>
      <BottomBar>
        <PrimaryButton icon={<Check size={20} strokeWidth={2.25} />}>Yes, this is me</PrimaryButton>
        <SecondaryButton>Something&rsquo;s wrong</SecondaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 03 What matters most ─────────────────────────────── */

function PriorityCard({ icon, label, sub, tradeoff, tradeIcon, selected = false }: { icon: ReactNode; label: string; sub: string; tradeoff: ReactNode; tradeIcon: ReactNode; selected?: boolean }) {
  return (
    <div
      style={{
        borderRadius: sooner.radius.card, background: selected ? C.accentTint : C.card,
        border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, margin: selected ? 0 : 1,
      }}
    >
      <div className="flex items-center gap-[14px]" style={{ padding: "12px 16px 10px" }}>
        <span className="inline-flex items-center justify-center shrink-0" style={{ width: 44, height: 44, borderRadius: 12, background: selected ? C.card : C.surface, color: selected ? C.accent : C.ink }}>{icon}</span>
        <div className="flex-1 min-w-0">
          <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{label}</p>
          <p style={{ ...sooner.type.small, color: C.muted, marginTop: 2 }}>{sub}</p>
        </div>
        <span
          className="inline-flex items-center justify-center shrink-0"
          style={{ width: 26, height: 26, borderRadius: 999, background: selected ? C.accent : C.card, border: selected ? "none" : `2px solid ${C.faint}` }}
        >
          {selected && <Check size={16} strokeWidth={3} color="#fff" />}
        </span>
      </div>
      <div
        className="flex items-start gap-[8px]"
        style={{ margin: "0 16px", padding: "9px 0 11px", borderTop: `1px solid ${selected ? "rgba(30,107,91,.22)" : C.line}`, ...sooner.type.small, color: selected ? C.ink : C.muted }}
      >
        <span className="shrink-0" style={{ marginTop: 1, color: selected ? C.accent : C.muted }}>{tradeIcon}</span>
        <span>{tradeoff}</span>
      </div>
    </div>
  );
}

function WhatMatters() {
  const ic = { size: 22, strokeWidth: 1.75 } as const;
  const sm = { size: 16, strokeWidth: 1.75 } as const;
  return (
    <Screen>
      <FunnelBar step={3} total={11} section="Your choices" />
      <Body>
        <Title>What matters most to you?</Title>
        <Lead>Pick one. It helps us offer you the right appointments.</Lead>
        <div className="flex flex-col gap-[10px]" style={{ marginTop: 20 }}>
          <PriorityCard
            selected
            icon={<Clock {...ic} />}
            label="The soonest date"
            sub="Any hospital or consultant"
            tradeIcon={<MapPin {...sm} />}
            tradeoff={<>You may be offered <b style={{ fontWeight: 600 }}>Westfield Treatment Centre</b></>}
          />
          <PriorityCard
            icon={<Hospital {...ic} />}
            label="A hospital I know"
            sub="Only Northgate General Hospital"
            tradeIcon={<Hourglass {...sm} />}
            tradeoff="Fewer offers, so you may wait longer"
          />
          <PriorityCard
            icon={<UserRound {...ic} />}
            label="My consultant"
            sub="Only Mr A. Okafor’s team"
            tradeIcon={<Hourglass {...sm} />}
            tradeoff="Fewer offers, so you may wait longer"
          />
        </div>
        <p style={{ ...sooner.type.small, color: C.muted, marginTop: 14 }}>
          Your hospital team still decides who is seen first, based on medical need.
        </p>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 04 Could you come at short notice ────────────────── */

/** A miniature of the real offer card, so people can see exactly what they're opting in to. */
function OfferPreview() {
  return (
    <div className="relative" style={{ padding: "14px 16px 24px", borderRadius: 22, background: C.night, overflow: "hidden" }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
        <span style={{ ...sooner.type.micro, color: C.dawn, textTransform: "uppercase" }}>What an offer looks like</span>
        <Bell size={16} strokeWidth={1.75} color="rgba(255,255,255,.7)" />
      </div>
      {/* a second card peeking out behind: offers arrive like notifications */}
      <div aria-hidden style={{ position: "absolute", left: 30, right: 30, bottom: 12, height: 24, borderRadius: 14, background: "rgba(255,255,255,.22)" }} />
      <div className="relative" style={{ background: C.card, borderRadius: 16, padding: "12px 14px", boxShadow: "0 12px 24px -10px rgba(0,0,0,.5)" }}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-[6px]" style={{ fontSize: 13, lineHeight: "18px", fontWeight: 600, color: C.accent }}>
            <CalendarDays size={15} strokeWidth={2} /> Earlier appointment
          </span>
          <span className="inline-flex items-center gap-[4px]" style={{ fontSize: 13, lineHeight: "18px", fontWeight: 600, color: C.amber }}>
            <Timer size={15} strokeWidth={2} /> 2 hours to reply
          </span>
        </div>
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 700, marginTop: 8 }}>Thursday 10 December, 9:20am</p>
        <p className="flex items-center gap-[5px]" style={{ ...sooner.type.small, color: C.muted, marginTop: 2 }}>
          <MapPin size={14} strokeWidth={1.75} /> Westfield Treatment Centre · 6.2 miles
        </p>
        <div className="grid grid-cols-2 gap-[8px]" style={{ marginTop: 10 }}>
          <span className="flex items-center justify-center" style={{ height: 38, borderRadius: 11, background: C.accent, color: "#fff", fontSize: 15, fontWeight: 600 }}>I can come</span>
          <span className="flex items-center justify-center" style={{ height: 38, borderRadius: 11, border: `1px solid ${C.line}`, fontSize: 15, fontWeight: 600 }}>No thanks</span>
        </div>
      </div>
    </div>
  );
}

function ShortNotice() {
  return (
    <Screen>
      <FunnelBar step={4} total={11} section="Earlier appointments" />
      <Body>
        <Title>Could you come at short notice?</Title>
        <Lead style={{ marginTop: 8 }}>When someone cancels, we can offer you their slot. You choose each time.</Lead>
        <div style={{ marginTop: 16 }}>
          <OfferPreview />
        </div>
        <div className="flex flex-col gap-[10px]" style={{ marginTop: 14 }}>
          <OptionRow selected label="Yes, offer me earlier slots" />
          <OptionRow label="Not right now" />
        </div>
        <div className="flex items-center gap-[10px]" style={{ marginTop: 16, ...sooner.type.small, color: C.ink }}>
          <ShieldCheck size={20} strokeWidth={1.75} color={C.accent} className="shrink-0" />
          <span>Saying no never moves you back in the list.</span>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "referral-confirm", title: "01 Is this your referral", tone: "dark", bg: C.surface, Component: IsThisYours },
  { id: "referral-today", title: "02 How are you today", tone: "dark", bg: C.surface, Component: HowAreYou },
  { id: "referral-matters", title: "03 What matters most", tone: "dark", bg: C.surface, Component: WhatMatters },
  { id: "referral-short", title: "04 Could you come at short notice", tone: "dark", bg: C.surface, Component: ShortNotice },
];
