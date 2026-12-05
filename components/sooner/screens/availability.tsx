import type { CSSProperties, ReactNode } from "react";
import {
  Check, Minus, Plus, Hospital, Car, KeyRound, TrainFront, Ambulance, SquareParking,
  Type, Accessibility, Languages, Hand, Ear, Armchair, ShieldCheck,
} from "lucide-react";
import type { ScreenDef } from "@/components/cs/types";
import { sooner } from "../tokens";
import { Screen, FunnelBar, Body, Title, Lead, BottomBar, PrimaryButton, OptionRow, IconTile, Card, Toggle, Notice } from "../ui";
import { MapPreview } from "../Brand";

/* Owned by the availability, access & helper screens agent. Steps 05–09 of the onboarding funnel.
   Example user: Margaret, 67, Leeds. Weekdays, 24 hours' notice, up to 25 miles, Dennis drives. */

const C = sooner.color;
const T = sooner.type;
const ICON = { size: 22, strokeWidth: 1.75 } as const;

/* ── Local pieces ─────────────────────────────────────── */

/** Text-only secondary action, full 44pt tap target. */
function Skip() {
  return (
    <div className="flex items-center justify-center" style={{ height: 44, fontSize: 17, fontWeight: 600, color: C.accent }}>
      Skip for now
    </div>
  );
}

/** Question label inside a screen (second question on a step). */
function Question({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between" style={{ marginBottom: 12 }}>
      <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{children}</p>
      {aside && <p style={{ ...T.small, color: C.muted }}>{aside}</p>}
    </div>
  );
}

/** Check badge: filled accent with a tick when on, an empty ring when off. Shape says single vs multi. */
function Badge({ on, square = false, size = 24 }: { on: boolean; square?: boolean; size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size, borderRadius: square ? 7 : 999, background: on ? C.accent : C.card, border: on ? "none" : `2px solid ${C.faint}` }}
    >
      {on && <Check size={size * 0.62} strokeWidth={3} color="#fff" />}
    </span>
  );
}

/** Selectable tile following the charter: selected = 2pt accent border + tint + check badge. */
function Tile({ selected, children, style }: { selected: boolean; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        borderRadius: 16, background: selected ? C.accentTint : C.card,
        border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, padding: selected ? 0 : 1, ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ── 05 When could you come ───────────────────────────── */

const DAYS = [
  { d: "Mon", on: true }, { d: "Tue", on: true }, { d: "Wed", on: true }, { d: "Thu", on: true },
  { d: "Fri", on: true }, { d: "Sat", on: false }, { d: "Sun", on: false },
];
const NOTICE = [
  { label: "Same day", sub: "On the day", on: false },
  { label: "24 hours", sub: "The day before", on: true },
  { label: "48 hours", sub: "2 days before", on: false },
  { label: "A week", sub: "7 days before", on: false },
];

function When() {
  return (
    <Screen>
      <FunnelBar step={5} total={11} section="Earlier appointments" />
      <Body>
        <Title>When could you come?</Title>
        <Lead>Pick the days you&rsquo;re usually free.</Lead>

        <div className="grid gap-[6px]" style={{ gridTemplateColumns: "repeat(7, 1fr)", marginTop: 24 }}>
          {DAYS.map(({ d, on }) => (
            <Tile key={d} selected={on} style={{ height: 70 }}>
              <div className="flex flex-col items-center justify-between h-full" style={{ padding: "10px 0 10px" }}>
                <span style={{ fontSize: 16, lineHeight: "20px", fontWeight: 600, color: on ? C.ink : C.muted }}>{d}</span>
                <Badge on={on} size={22} />
              </div>
            </Tile>
          ))}
        </div>
        <p style={{ ...T.small, color: C.muted, marginTop: 10 }}>5 days chosen: Monday to Friday</p>

        <div style={{ marginTop: 24 }}>
          <Question>How much notice do you need?</Question>
          <div className="grid gap-[10px]" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {NOTICE.map(({ label, sub, on }) => (
              <Tile key={label} selected={on} style={{ height: 68 }}>
                <div className="flex items-center justify-between h-full" style={{ padding: "0 14px 0 16px" }}>
                  <div>
                    <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{label}</p>
                    <p style={{ ...T.small, color: C.muted, marginTop: 2 }}>{sub}</p>
                  </div>
                  <Badge on={on} />
                </div>
              </Tile>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 20 }}>
          <Notice>Saying no to an offer won&rsquo;t change your place on the list.</Notice>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
        <Skip />
      </BottomBar>
    </Screen>
  );
}

/* ── 06 How far can you travel ────────────────────────── */

const SITES = [
  { name: "Northgate General Hospital", miles: "3.1 mi" },
  { name: "Westfield Treatment Centre", miles: "6.2 mi" },
];

function StepButton({ children, label }: { children: ReactNode; label: string }) {
  return (
    <span aria-label={label} className="inline-flex items-center justify-center shrink-0" style={{ width: 48, height: 48, borderRadius: 999, background: C.card, border: `1px solid ${C.line}`, color: C.ink }}>
      {children}
    </span>
  );
}

function Distance() {
  return (
    <Screen>
      <FunnelBar step={6} total={11} section="Earlier appointments" />
      <Body>
        <Title>How far can you travel?</Title>
        <Lead>We&rsquo;ll only offer places you can get to.</Lead>

        <div style={{ marginTop: 20, borderRadius: sooner.radius.card, overflow: "hidden", border: `1px solid ${C.line}` }}>
          <MapPreview width={348} height={196} radiusMiles={25} />
          <div className="flex items-center justify-between" style={{ height: 64, background: C.card, padding: "0 10px 0 16px", borderTop: `1px solid ${C.line}` }}>
            <p style={{ fontSize: 17, lineHeight: "24px", fontWeight: 600 }}>
              Up to <span style={{ fontVariantNumeric: "tabular-nums" }}>25</span> miles <span style={{ fontWeight: 400, color: C.muted }}>from home</span>
            </p>
            <div className="flex items-center gap-[8px]">
              <StepButton label="Fewer miles"><Minus size={22} strokeWidth={1.75} /></StepButton>
              <StepButton label="More miles"><Plus size={22} strokeWidth={1.75} /></StepButton>
            </div>
          </div>
        </div>

        <Card style={{ padding: 0, marginTop: 16 }}>
          {SITES.map((s, i) => (
            <div key={s.name} className="flex items-center gap-[12px]" style={{ height: 52, padding: "0 16px", borderTop: i ? `1px solid ${C.line}` : undefined }}>
              <Hospital size={22} strokeWidth={1.75} color={C.accent} />
              <p className="flex-1 min-w-0" style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{s.name}</p>
              <span style={{ ...T.small, color: C.muted, fontVariantNumeric: "tabular-nums" }}>{s.miles}</span>
            </div>
          ))}
        </Card>
        <p style={{ ...T.small, color: C.muted, marginTop: 10 }}>Both places are in range and run by the same team.</p>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
        <Skip />
      </BottomBar>
    </Screen>
  );
}

/* ── 07 Getting there ─────────────────────────────────── */

function Travel() {
  return (
    <Screen>
      <FunnelBar step={7} total={11} section="Earlier appointments" />
      <Body>
        <Title>How will you get there?</Title>
        <Lead>Choose any that apply.</Lead>

        <div className="flex flex-col gap-[10px]" style={{ marginTop: 24 }}>
          <OptionRow multi selected label="Someone drives me" sub="Dennis, my husband" leading={<IconTile tone="accent"><Car {...ICON} /></IconTile>} />
          <OptionRow multi label="I drive myself" leading={<IconTile><KeyRound {...ICON} /></IconTile>} />
          <OptionRow multi label="Bus or train" leading={<IconTile><TrainFront {...ICON} /></IconTile>} />
          <OptionRow multi label="I need hospital transport" sub="We’ll check if you qualify" leading={<IconTile><Ambulance {...ICON} /></IconTile>} />
        </div>

        <Card style={{ marginTop: 20, padding: "14px 16px" }}>
          <div className="flex items-center gap-[14px]">
            <IconTile><SquareParking {...ICON} /></IconTile>
            <div className="flex-1">
              <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>I have a Blue Badge</p>
              <p style={{ ...T.small, color: C.muted, marginTop: 2 }}>We&rsquo;ll tell you where to park</p>
            </div>
            <Toggle on />
          </div>
        </Card>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 08 Anything we should know ───────────────────────── */

const NEEDS = [
  { label: "Larger text in letters", Icon: Type, on: true },
  { label: "Wheelchair access", Icon: Accessibility, on: false },
  { label: "An interpreter", Icon: Languages, on: false },
  { label: "BSL interpreter", Icon: Hand, on: false },
  { label: "Hearing loop", Icon: Ear, on: false },
  { label: "Somewhere quiet to wait", Icon: Armchair, on: false },
];

function Needs() {
  return (
    <Screen>
      <FunnelBar step={8} total={11} section="Your appointments" />
      <Body>
        <Title>Anything we should know?</Title>
        <Lead>Tell us what would make appointments easier. Choose any that apply.</Lead>

        <div className="grid gap-[10px]" style={{ gridTemplateColumns: "1fr 1fr", marginTop: 24 }}>
          {NEEDS.map(({ label, Icon, on }) => (
            <Tile key={label} selected={on} style={{ height: 96 }}>
              <div className="flex flex-col justify-between h-full" style={{ padding: "12px 12px 12px 14px" }}>
                <div className="flex items-start justify-between">
                  <Icon size={24} strokeWidth={1.75} color={on ? C.accent : C.ink} />
                  <Badge on={on} square />
                </div>
                <p style={{ fontSize: 16, lineHeight: "20px", fontWeight: 600 }}>{label}</p>
              </div>
            </Tile>
          ))}
        </div>

        <div style={{ marginTop: 24 }}>
          <Question aside="Optional">Anything else?</Question>
          <div style={{ height: 76, borderRadius: sooner.radius.field, background: C.card, border: `1px solid ${C.line}`, padding: "13px 16px" }}>
            <p style={{ fontSize: 17, lineHeight: "24px", color: C.faint }}>For example, I can&rsquo;t manage stairs</p>
          </div>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 09 Someone helping you ───────────────────────────── */

const CAN_DO = [
  { label: "See your appointments", on: true },
  { label: "Accept offers for you", on: true },
  { label: "Fill in check-ins for you", on: false },
];

function Helper() {
  return (
    <Screen>
      <FunnelBar step={9} total={11} section="Family and friends" />
      <Body>
        <Title>Someone helping you?</Title>
        <Lead>A family member or friend can help. They use their own NHS login.</Lead>

        <Card style={{ marginTop: 16, padding: 0 }}>
          <div className="flex items-center gap-[14px]" style={{ padding: "14px 16px" }}>
            <span className="inline-flex items-center justify-center shrink-0" style={{ width: 48, height: 48, borderRadius: 999, background: C.night, color: "#fff", fontFamily: sooner.font.display, fontSize: 21, fontWeight: 600 }}>F</span>
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>Funmi</p>
              <p style={{ ...T.small, color: C.muted, marginTop: 2 }}>Your daughter</p>
            </div>
            <span style={{ fontSize: 15, fontWeight: 600, color: C.accent }}>Change</span>
          </div>
          <p style={{ ...T.micro, textTransform: "uppercase", color: C.muted, padding: "12px 16px 4px", borderTop: `1px solid ${C.line}` }}>What Funmi can do</p>
          {CAN_DO.map(({ label, on }, i) => (
            <div key={label} className="flex items-center gap-[12px]" style={{ minHeight: 52, padding: "6px 16px", borderTop: i ? `1px solid ${C.line}` : undefined }}>
              <p className="flex-1" style={{ fontSize: 17, lineHeight: "22px", fontWeight: 500 }}>{label}</p>
              <span style={{ ...T.small, color: on ? C.ink : C.muted, minWidth: 24, textAlign: "right" }}>{on ? "On" : "Off"}</span>
              <Toggle on={on} />
            </div>
          ))}
        </Card>

        <Tile selected style={{ marginTop: 12 }}>
          <div className="flex items-start gap-[14px]" style={{ padding: "14px 16px" }}>
            <Badge on square size={26} />
            <div>
              <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>I&rsquo;m happy for Funmi to do these things for me</p>
              <p className="flex items-center gap-[6px]" style={{ ...T.small, color: C.muted, marginTop: 4 }}>
                <ShieldCheck size={16} strokeWidth={1.75} color={C.accent} /> You can remove Funmi at any time
              </p>
            </div>
          </div>
        </Tile>
      </Body>
      <BottomBar>
        <PrimaryButton>Send invite</PrimaryButton>
        <Skip />
      </BottomBar>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "avail-when", title: "05 When could you come", tone: "dark", bg: C.surface, Component: When },
  { id: "avail-distance", title: "06 How far can you travel", tone: "dark", bg: C.surface, Component: Distance },
  { id: "avail-travel", title: "07 Getting there", tone: "dark", bg: C.surface, Component: Travel },
  { id: "avail-needs", title: "08 Anything we should know", tone: "dark", bg: C.surface, Component: Needs },
  { id: "avail-helper", title: "09 Someone helping you", tone: "dark", bg: C.surface, Component: Helper },
];

