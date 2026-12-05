import type { ReactNode } from "react";
import type { ScreenDef } from "@/components/cs/types";
import { oja } from "../tokens";
import { Screen, FunnelBar, Body, Title, Lead, OptionRow, BottomBar, PrimaryButton, Chip, Tag, Toggle, photo } from "../ui";
import { Check, Clock, Info } from "lucide-react";

/* Owned by the kitchen-screens agent. Steps 05–09 of the new funnel (see docs/case-studies/oja-copy.md).
   07, 08 and 09 are the "after" halves of before/after pairs in content.ts. */

const C = oja.color;
const TOTAL = 11;

/* ── Shared bits ──────────────────────────────────────── */

/** Micro group label above a cluster of options. */
function GroupLabel({ children }: { children: ReactNode }) {
  return <p style={{ ...oja.type.micro, textTransform: "uppercase", color: C.muted, marginBottom: 10 }}>{children}</p>;
}

/** A quiet note card: icon + one or two lines of small text. */
function Note({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-[10px]" style={{ padding: "12px 14px", borderRadius: 12, background: "rgba(30,22,17,.04)" }}>
      <span className="shrink-0" style={{ color: C.muted, marginTop: 1 }}>{icon}</span>
      <p style={{ ...oja.type.small, color: C.muted }}>{children}</p>
    </div>
  );
}

/** Compact multi-select card for a 2-column grid. */
function MiniOption({ label, sub, selected = false }: { label: string; sub: string; selected?: boolean }) {
  return (
    <div
      className="relative"
      style={{
        minHeight: 72, padding: "12px 36px 12px 14px", borderRadius: oja.radius.card,
        background: selected ? C.accentTint : C.card, border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, margin: selected ? 0 : 1,
      }}
    >
      <p style={{ fontSize: 16, lineHeight: "20px", fontWeight: 600 }}>{label}</p>
      <p style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>{sub}</p>
      <span className="absolute inline-flex items-center justify-center rounded-full" style={{ top: 12, right: 12, width: 22, height: 22, background: selected ? C.accent : "transparent", border: selected ? "none" : `1.5px solid ${C.line}` }}>
        {selected && <Check size={14} strokeWidth={3} color="#fff" />}
      </span>
    </div>
  );
}

/* ── 05 Ingredients to skip ───────────────────────────── */

function SkipChip({ label, on = false }: { label: string; on?: boolean }) {
  return (
    <Chip selected={on} icon={on ? <Check size={15} strokeWidth={2.5} /> : undefined}>
      {label}
    </Chip>
  );
}

function IngredientsToSkip() {
  return (
    <Screen>
      <FunnelBar step={5} total={TOTAL} />
      <Body>
        <Title>Anything you&rsquo;d rather skip?</Title>
        <Lead>We&rsquo;ll swap it out and keep the dish tasting right.</Lead>

        <div style={{ marginTop: 28 }}>
          <GroupLabel>Meat and fish</GroupLabel>
          <div className="flex flex-wrap gap-[8px]">
            <SkipChip label="Offal" on />
            <SkipChip label="Stockfish" />
            <SkipChip label="Crayfish" />
            <SkipChip label="Shellfish" />
            <SkipChip label="Pork" />
            <SkipChip label="Beef" />
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <GroupLabel>Other</GroupLabel>
          <div className="flex flex-wrap gap-[8px]">
            <SkipChip label="Palm oil" />
            <SkipChip label="Nuts" />
          </div>
        </div>

        <div style={{ marginTop: 32 }}>
          <Note icon={<Info size={16} strokeWidth={1.75} />}>
            <span style={{ color: C.ink, fontWeight: 600 }}>No offal.</span> Efo riro and pepper soup come with beef and chicken instead of shaki and liver.
          </Note>
        </div>
      </Body>
      <BottomBar note="1 skipped. You can change this any week.">
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 06 Swallow & staples ─────────────────────────────── */

function SwallowStaples() {
  return (
    <Screen>
      <FunnelBar step={6} total={TOTAL} />
      <Body>
        <Title>What do you eat it with?</Title>
        <Lead>Choose your swallow and staples. Pick as many as you like.</Lead>

        <div className="relative overflow-hidden" style={{ marginTop: 24, height: 128, borderRadius: oja.radius.card }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo("efo-riro-with-fufu.jpg")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%", display: "block" }} />
          <span className="absolute" style={{ left: 10, bottom: 10 }}>
            <Tag tone="dark">Comes as flour, ready in 5 minutes</Tag>
          </span>
        </div>

        <div className="grid grid-cols-2 gap-[10px]" style={{ marginTop: 16 }}>
          <MiniOption selected label="Pounded yam" sub="With egusi, always" />
          <MiniOption label="Eba" sub="Yellow garri" />
          <MiniOption label="Amala" sub="Elubo, earthy" />
          <MiniOption label="Fufu" sub="Cassava, mild" />
          <MiniOption selected label="Rice" sub="White or ofada" />
          <MiniOption label="None for me" sub="Just the soup" />
        </div>
      </Body>
      <BottomBar note="2 picked. We’ll pair them with your soups and stews.">
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 07 Dietary needs (after) ─────────────────────────── */

function DietaryNeeds() {
  return (
    <Screen>
      <FunnelBar step={7} total={TOTAL} />
      <Body>
        <Title>Any dietary needs?</Title>
        <Lead>We&rsquo;ll only show recipes that fit.</Lead>

        <div className="flex flex-col gap-[8px]" style={{ marginTop: 24 }}>
          <OptionRow label="No restrictions" sub="Anything on the menu" />
          <OptionRow selected label="Halal" sub="Halal-certified meat, no pork" />
          <OptionRow label="No pork" sub="Other meat isn&rsquo;t halal-certified" />
          <OptionRow label="Pescatarian" sub="Fish and seafood, no meat" />
          <OptionRow label="Vegetarian" sub="No meat or fish. Eggs are fine." />
        </div>

        <div style={{ marginTop: 16 }}>
          <Note icon={<Check size={16} strokeWidth={1.75} />}>
            Ingredient skips are handled in step 05. You&rsquo;re skipping <span style={{ color: C.ink, fontWeight: 600 }}>offal</span>.
          </Note>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 08 How often do you cook (after) ─────────────────── */

function Count({ n, on }: { n: number; on: boolean }) {
  return (
    <span
      className="inline-flex flex-col items-center justify-center shrink-0"
      style={{ width: 48, height: 48, borderRadius: 12, background: on ? C.accent : C.surface, color: on ? "#fff" : C.ink }}
    >
      <span style={{ fontFamily: oja.font.display, fontSize: 20, lineHeight: "20px", fontWeight: 700 }}>{n}</span>
      <span style={{ fontSize: 10, lineHeight: "12px", fontWeight: 600, opacity: 0.85 }}>a week</span>
    </span>
  );
}

function TimeLine({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-[4px]" style={{ marginTop: 4, color: C.ink, fontWeight: 600 }}>
      <Clock size={13} strokeWidth={1.75} />
      {children}
    </span>
  );
}

function HowOften() {
  return (
    <Screen>
      <FunnelBar step={8} total={TOTAL} />
      <Body>
        <Title>How often do you cook?</Title>
        <Lead>Be honest. Most of our recipes take 35 to 50 minutes.</Lead>

        <div className="flex flex-col gap-[10px]" style={{ marginTop: 24 }}>
          <OptionRow
            leading={<Count n={2} on={false} />}
            label="Twice a week"
            sub={<>Weeknights only. Quicker dishes first.<TimeLine>35–45 min each</TimeLine></>}
          />
          <OptionRow
            selected
            leading={<Count n={3} on />}
            label="Three times a week"
            sub={<>Two weeknights and a Sunday.<TimeLine>35–50 min each</TimeLine></>}
          />
          <OptionRow
            leading={<Count n={4} on={false} />}
            label="Most nights"
            sub={<>Includes one slow weekend cook.<TimeLine>35 min to 1 hr 15</TimeLine></>}
          />
        </div>

        <div style={{ marginTop: 16 }}>
          <Note icon={<Clock size={16} strokeWidth={1.75} />}>
            Slow dishes like ofada stew take over an hour. We label them <span style={{ color: C.ink, fontWeight: 600 }}>Weekend cook</span> and never put one on a weeknight.
          </Note>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 09 Who's at the table (after) ────────────────────── */

function TableCard({ src, count, hands, selected = false, position }: { src: string; count: string; hands: string; selected?: boolean; position: string }) {
  return (
    <div
      className="relative overflow-hidden"
      style={{ borderRadius: oja.radius.card, background: selected ? C.accentTint : C.card, border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, margin: selected ? 0 : 1 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo(src)} alt="" style={{ width: "100%", height: 224, objectFit: "cover", objectPosition: position, display: "block" }} />
      <div style={{ padding: "12px 14px 14px" }}>
        <p style={{ fontFamily: oja.font.display, ...oja.type.heading }}>{count}</p>
        <p style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>{hands}</p>
      </div>
      <span className="absolute" style={{ top: 10, right: 10 }}>
        {selected ? (
          <span className="inline-flex items-center justify-center rounded-full" style={{ width: 24, height: 24, background: C.accent }}>
            <Check size={15} strokeWidth={3} color="#fff" />
          </span>
        ) : (
          <span className="inline-block rounded-full" style={{ width: 24, height: 24, background: "rgba(255,255,255,.9)", border: `1.5px solid ${C.line}` }} />
        )}
      </span>
    </div>
  );
}

function WhosAtTheTable() {
  return (
    <Screen>
      <FunnelBar step={9} total={TOTAL} />
      <Body>
        <Title>Who&rsquo;s at the table?</Title>
        <Lead>So we pack the right amount. Flatmates, partners, family: it&rsquo;s the number that counts.</Lead>

        <div className="grid grid-cols-2 gap-[12px]" style={{ marginTop: 24 }}>
          <TableCard selected src="hands-holding-shared-bowl.jpg" position="40% 50%" count="2 people" hands="2 pairs of hands" />
          <TableCard src="hands-passing-plates.jpg" position="60% 45%" count="4 people" hands="4 pairs of hands" />
        </div>

        <div
          className="flex items-center gap-[12px]"
          style={{ marginTop: 16, minHeight: 72, padding: "12px 14px", borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}`, margin: "16px 1px 0" }}
        >
          <div className="flex-1 min-w-0">
            <p style={{ fontSize: 16, lineHeight: "20px", fontWeight: 600 }}>Children eat with us</p>
            <p style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>We&rsquo;ll tell you when to set a mild portion aside, before the pepper goes in.</p>
          </div>
          <Toggle />
        </div>
      </Body>
      <BottomBar note="2 people · 6 servings a week">
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "kitchen-skip", title: "05 Ingredients to skip", tone: "dark", bg: C.surface, Component: IngredientsToSkip },
  { id: "kitchen-staples", title: "06 Swallow & staples", tone: "dark", bg: C.surface, Component: SwallowStaples },
  { id: "kitchen-dietary", title: "07 Dietary needs", tone: "dark", bg: C.surface, Component: DietaryNeeds },
  { id: "kitchen-frequency", title: "08 How often do you cook", tone: "dark", bg: C.surface, Component: HowOften },
  { id: "kitchen-table", title: "09 Who's at the table", tone: "dark", bg: C.surface, Component: WhosAtTheTable },
];
