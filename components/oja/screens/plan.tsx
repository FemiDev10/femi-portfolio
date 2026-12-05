import type { ReactNode } from "react";
import type { ScreenDef } from "@/components/cs/types";
import { Apple, Check, ChevronLeft, Clock, DoorOpen, Lock, Mail, MapPin } from "lucide-react";
import { oja } from "../tokens";
import { Mark, Pattern } from "../Brand";
import { Screen, FunnelBar, Body, Title, Lead, BottomBar, PrimaryButton, SecondaryButton, IconButton, Tag, photo } from "../ui";

/* Owned by the plan-screens agent: 10 Taste profile · 11 Your box · Create account · Checkout.
   See docs/case-studies/oja-SPEC.md and oja-copy.md. Prices are the spec's: £4.99 a serving,
   3 recipes for 2 = £29.94 + £4.99 delivery = £34.93, first box 50% off = £17.47. */

const C = oja.color;
const G = oja.space.gutter;
const cream = C.surface;
const creamMuted = "rgba(251,246,238,.62)";
const nightLine = "rgba(251,246,238,.12)";

/* ── Shared data ──────────────────────────────────────── */

type Recipe = { name: string; withs: string; time: string; src: string; hard: string[]; tag?: string };

const RECIPES: Recipe[] = [
  { name: "Egusi soup", withs: "with pounded yam", time: "45 min", src: "egusi-soup-hands-holding-bowl.jpg", hard: ["Ground crayfish", "Egusi seeds"] },
  { name: "Efo riro", withs: "with halal beef, no offal", time: "40 min", src: "efo-riro-with-fufu.jpg", hard: ["Iru", "Stockfish"], tag: "Halal" },
  { name: "Party jollof", withs: "with grilled chicken", time: "50 min", src: "jollof-rice-chicken-skewers.jpg", hard: ["Tatashe pepper base"] },
];

/* ── Local building blocks ─────────────────────────────── */

/** Gold pepper pips on dark panels (tokens: gold is for spice pips only). */
function Pips({ level }: { level: number }) {
  return (
    <span className="inline-flex items-center gap-[3px]" aria-label={`Heat ${level} of 4`}>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="inline-block rounded-full" style={{ width: 7, height: 7, background: i < level ? C.gold : "rgba(251,246,238,.22)" }} />
      ))}
    </span>
  );
}

/** Non-funnel top bar: back button, centred title. */
function NavBar({ title }: { title?: string }) {
  return (
    <div className="relative flex items-center" style={{ height: 56, padding: `6px ${G}px 6px` }}>
      <IconButton><ChevronLeft size={22} strokeWidth={1.75} /></IconButton>
      {title && (
        <span className="absolute inset-x-0 text-center pointer-events-none" style={{ fontSize: 17, fontWeight: 650, letterSpacing: "-0.01em" }}>
          {title}
        </span>
      )}
    </div>
  );
}

function SectionLabel({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between" style={{ marginBottom: 10 }}>
      <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 650, color: C.ink }}>{children}</p>
      {right}
    </div>
  );
}

function ChangeLink({ light = false, children = "Change" }: { light?: boolean; children?: ReactNode }) {
  return (
    <span style={{ fontSize: 13, lineHeight: "18px", fontWeight: 600, color: light ? cream : C.ink, textDecoration: "underline", textUnderlineOffset: 3, textDecorationColor: light ? "rgba(251,246,238,.45)" : C.faint }}>
      {children}
    </span>
  );
}

function Card({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: oja.radius.card, ...style }}>{children}</div>;
}

function Thumb({ src, size = 44, radius = 10, ring }: { src: string; size?: number; radius?: number; ring?: string }) {
  return (
    <span className="block shrink-0 overflow-hidden" style={{ width: size, height: size, borderRadius: radius, boxShadow: ring ? `0 0 0 2px ${ring}` : undefined }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo(src)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} alt="" />
    </span>
  );
}

function PriceLine({ label, value, strike, accent, strong }: { label: ReactNode; value: string; strike?: string; accent?: boolean; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between" style={{ fontSize: strong ? 16 : 14, lineHeight: strong ? "22px" : "20px", fontWeight: strong ? 700 : 500 }}>
      <span style={{ color: strong ? C.ink : C.muted }}>{label}</span>
      <span className="flex items-baseline gap-[6px]" style={{ fontVariantNumeric: "tabular-nums" }}>
        {strike && <span style={{ color: C.faint, textDecoration: "line-through", fontWeight: 500, fontSize: 14 }}>{strike}</span>}
        <span style={{ color: accent ? C.leaf : C.ink }}>{value}</span>
      </span>
    </div>
  );
}

/** The Apple Pay button: black, rounded, apple glyph + "Pay". */
function ApplePayButton() {
  return (
    <div className="flex items-center justify-center gap-[4px]" style={{ height: 56, borderRadius: oja.radius.button, background: "#000", color: "#fff" }}>
      <Apple size={21} strokeWidth={1.75} fill="#fff" style={{ marginTop: -3 }} />
      <span style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif", fontSize: 21, fontWeight: 600, letterSpacing: "-0.01em" }}>Pay</span>
    </div>
  );
}

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.05l3.01-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}

/* ── 10 Your taste profile ─────────────────────────────── */

function ProfileRow({ label, children, last }: { label: string; children: ReactNode; last?: boolean }) {
  return (
    <div className="flex items-center" style={{ height: 35, borderBottom: last ? "none" : `1px solid ${nightLine}` }}>
      <span style={{ width: 84, fontSize: 13, lineHeight: "18px", fontWeight: 500, color: creamMuted }}>{label}</span>
      <span className="flex-1 flex items-center gap-[8px]" style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600, color: cream }}>{children}</span>
      <ChangeLink light />
    </div>
  );
}

function RecipeCard({ r }: { r: Recipe }) {
  return (
    <div className="shrink-0 overflow-hidden" style={{ width: 164, borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}` }}>
      <div className="relative" style={{ height: 100 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo(r.src)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} alt="" />
        <span className="absolute" style={{ left: 8, bottom: 8 }}>
          <Tag tone="dark"><Clock size={12} strokeWidth={2} />{r.time}</Tag>
        </span>
        {r.tag && (
          <span className="absolute" style={{ right: 8, top: 8 }}>
            <Tag tone="leaf">{r.tag}</Tag>
          </span>
        )}
      </div>
      <div style={{ padding: "10px 12px 12px" }}>
        <p style={{ fontSize: 15, lineHeight: "19px", fontWeight: 650 }}>{r.name}</p>
        <p className="truncate" style={{ fontSize: 12, lineHeight: "16px", color: C.muted, marginTop: 1 }}>{r.withs}</p>
        <p style={{ ...oja.type.micro, fontSize: 10, color: C.accent, textTransform: "uppercase", marginTop: 10, marginBottom: 6 }}>In the box</p>
        <div className="flex flex-col gap-[4px]">
          {r.hard.map((h) => (
            <span key={h} className="flex items-center gap-[6px]" style={{ fontSize: 13, lineHeight: "18px", fontWeight: 600 }}>
              <span className="inline-flex items-center justify-center rounded-full shrink-0" style={{ width: 16, height: 16, background: C.accentTint }}>
                <Check size={10} strokeWidth={3} color={C.accent} />
              </span>
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TasteProfile() {
  return (
    <Screen>
      <FunnelBar step={10} total={11} />
      <Body style={{ padding: 0 }}>
        {/* Profile card */}
        <div style={{ padding: `0 ${G}px` }}>
          <div className="relative overflow-hidden" style={{ background: C.night, borderRadius: 20, padding: "18px 18px 6px" }}>
            <div className="absolute" style={{ top: -6, right: -6, opacity: 0.09 }}>
              <Pattern width={190} height={120} color={C.gold} tile={40} />
            </div>
            <div className="relative">
              <div className="flex items-center gap-[6px]">
                <Mark size={18} color={C.gold} />
                <span style={{ ...oja.type.micro, color: C.gold, textTransform: "uppercase" }}>Your taste profile</span>
              </div>
              <p style={{ fontFamily: oja.font.display, ...oja.type.title, color: cream, marginTop: 10 }}>
                Lagos Sunday,<br />medium-hot
              </p>
              <div style={{ marginTop: 12 }}>
                <ProfileRow label="Kitchen">Nigerian</ProfileRow>
                <ProfileRow label="Heat">Suya spot <Pips level={3} /></ProfileRow>
                <ProfileRow label="Diet">Halal, no offal</ProfileRow>
                <ProfileRow label="Eaten with" last>Pounded yam, rice</ProfileRow>
              </div>
            </div>
          </div>
        </div>

        {/* Picks */}
        <div style={{ padding: `22px ${G}px 0` }}>
          <Title size="heading">This should taste like home</Title>
          <p style={{ ...oja.type.small, color: C.muted, marginTop: 4 }}>Picked for your first box. The hard bits are in it.</p>
        </div>
        <div className="flex gap-[10px]" style={{ padding: `14px ${G}px 0` }}>
          {RECIPES.map((r) => <RecipeCard key={r.name} r={r} />)}
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>See my box</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 11 Your box ───────────────────────────────────────── */

function Seg({ selected, title, sub, badge }: { selected?: boolean; title: ReactNode; sub: ReactNode; badge?: string }) {
  return (
    <div
      className="relative flex-1 flex flex-col items-center justify-center text-center"
      style={{
        height: 76, borderRadius: oja.radius.card, background: selected ? C.accentTint : C.card,
        border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, margin: selected ? 0 : 1,
      }}
    >
      {badge && (
        <span className="absolute" style={{ top: -9, left: "50%", transform: "translateX(-50%)", height: 18, padding: "0 7px", borderRadius: 999, background: C.ink, color: "#fff", fontSize: 10, lineHeight: "18px", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
          {badge}
        </span>
      )}
      {selected && (
        <span className="absolute inline-flex items-center justify-center rounded-full" style={{ top: 7, right: 7, width: 18, height: 18, background: C.accent }}>
          <Check size={11} strokeWidth={3} color="#fff" />
        </span>
      )}
      <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 650, color: C.ink }}>{title}</p>
      <p style={{ fontSize: 13, lineHeight: "18px", fontWeight: 500, color: selected ? C.accent : C.muted, marginTop: 2, fontVariantNumeric: "tabular-nums" }}>{sub}</p>
    </div>
  );
}

function DayChip({ day, sub, selected }: { day: string; sub: string; selected?: boolean }) {
  return (
    <div
      className="flex-1 flex items-center gap-[10px]"
      style={{ height: 56, padding: "0 14px", borderRadius: oja.radius.card, background: selected ? C.accentTint : C.card, border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, margin: selected ? 0 : 1 }}
    >
      <div className="flex-1">
        <p style={{ fontSize: 15, lineHeight: "19px", fontWeight: 650 }}>{day}</p>
        <p style={{ fontSize: 12, lineHeight: "16px", color: C.muted }}>{sub}</p>
      </div>
      <span className="inline-flex items-center justify-center rounded-full shrink-0" style={{ width: 20, height: 20, background: selected ? C.accent : "transparent", border: selected ? "none" : `1.5px solid ${C.line}` }}>
        {selected && <Check size={12} strokeWidth={3} color="#fff" />}
      </span>
    </div>
  );
}

function YourBox() {
  return (
    <Screen>
      <FunnelBar step={11} total={11} />
      <Body>
        <Title>Your box</Title>
        <Lead style={{ marginTop: 6 }}>Change it any week. The price per serving stays the same.</Lead>

        <div style={{ marginTop: 22 }}>
          <SectionLabel>People</SectionLabel>
          <div className="flex gap-[10px]">
            <Seg selected title="2 people" sub="£4.99 a serving" />
            <Seg title="4 people" sub="£4.99 a serving" />
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <SectionLabel>Recipes a week</SectionLabel>
          <div className="flex gap-[10px]">
            <Seg title="2" sub="£19.96" />
            <Seg selected title="3" sub="£29.94" badge="Most popular" />
            <Seg title="4" sub="£39.92" />
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <SectionLabel>Delivery day</SectionLabel>
          <div className="flex gap-[10px]">
            <DayChip selected day="Thursday" sub="From 10 Dec" />
            <DayChip day="Saturday" sub="From 12 Dec" />
          </div>
        </div>
      </Body>

      {/* Sticky live total */}
      <div style={{ background: C.card, borderTop: `1px solid ${C.line}`, borderRadius: "20px 20px 0 0", boxShadow: "0 -8px 24px rgba(30,22,17,.06)", marginBottom: -SAFE_PAD, paddingBottom: SAFE_PAD }}>
        <div style={{ padding: `16px ${G}px 0` }}>
          <div className="flex flex-col gap-[4px]">
            <PriceLine label="6 servings × £4.99" value="£29.94" />
            <PriceLine label="Delivery" value="£4.99" />
            <PriceLine label="First box 50% off" value="−£17.46" accent />
          </div>
          <div className="flex items-end justify-between" style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.line}` }}>
            <div>
              <p style={{ fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>First box</p>
              <p style={{ fontSize: 12, lineHeight: "16px", color: C.muted }}>Arrives Thu 10 Dec. Skip any week.</p>
            </div>
            <div className="flex items-baseline gap-[8px]" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span style={{ fontSize: 14, color: C.faint, textDecoration: "line-through" }}>£34.93</span>
              <span style={{ fontFamily: oja.font.display, fontSize: 26, lineHeight: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>£17.47</span>
            </div>
          </div>
        </div>
        <BottomBar>
          <PrimaryButton>Continue to sign up</PrimaryButton>
        </BottomBar>
      </div>
    </Screen>
  );
}

/* The sticky panel runs under the home indicator so the white sheet reaches the screen edge. */
const SAFE_PAD = 34;

/* ── Create account ───────────────────────────────────── */

function CreateAccount() {
  return (
    <Screen>
      <NavBar />
      <Body>
        <p style={{ ...oja.type.small, color: C.muted, marginBottom: 6 }}>Last step before checkout</p>
        <Title>Save your box</Title>
        <Lead>So we can remember your taste profile and send your first box.</Lead>

        <Card style={{ marginTop: 24, overflow: "hidden" }}>
          <div className="flex" style={{ height: 112, gap: 2, background: C.line }}>
            {RECIPES.map((r) => (
              <div key={r.name} className="flex-1 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo(r.src)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} alt="" />
              </div>
            ))}
          </div>
          <div style={{ padding: "14px 16px 16px" }}>
            <p style={{ ...oja.type.micro, color: C.accent, textTransform: "uppercase" }}>What&rsquo;s waiting for you</p>
            <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 650, marginTop: 6 }}>Egusi soup, efo riro and party jollof</p>
            <div className="flex flex-col gap-[8px]" style={{ marginTop: 12 }}>
              {[
                "3 recipes for 2, hard-to-find ingredients included",
                "Arrives Thursday 10 December",
                "£17.47 for your first box, then £34.93",
              ].map((t) => (
                <span key={t} className="flex items-start gap-[8px]" style={{ ...oja.type.small, color: C.ink }}>
                  <span className="inline-flex items-center justify-center rounded-full shrink-0" style={{ width: 18, height: 18, background: C.leafTint, marginTop: 0 }}>
                    <Check size={11} strokeWidth={3} color={C.leaf} />
                  </span>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </Body>
      <BottomBar>
        <div className="flex items-center justify-center gap-[8px]" style={{ height: 56, borderRadius: oja.radius.button, background: "#000", color: "#fff", fontSize: 17, fontWeight: 600 }}>
          <Apple size={19} strokeWidth={1.75} fill="#fff" style={{ marginTop: -2 }} />
          Continue with Apple
        </div>
        <SecondaryButton icon={<GoogleG />}>Continue with Google</SecondaryButton>
        <SecondaryButton icon={<Mail size={19} strokeWidth={1.75} />}>Continue with email</SecondaryButton>
        <p style={{ fontSize: 12, lineHeight: "16px", color: C.muted, textAlign: "center", marginTop: 4 }}>
          By continuing you agree to our <u>Terms</u> and <u>Privacy Policy</u>.
        </p>
      </BottomBar>
    </Screen>
  );
}

/* ── Checkout ─────────────────────────────────────────── */

function DatePill({ dow, date, selected }: { dow: string; date: string; selected?: boolean }) {
  return (
    <div
      className="flex-1 flex flex-col items-center justify-center"
      style={{ height: 62, borderRadius: 14, background: selected ? C.accentTint : C.card, border: `${selected ? 2 : 1}px solid ${selected ? C.accent : C.line}`, margin: selected ? 0 : 1 }}
    >
      <span style={{ fontSize: 12, lineHeight: "16px", fontWeight: 600, color: selected ? C.accent : C.muted }}>{dow}</span>
      <span style={{ fontSize: 16, lineHeight: "22px", fontWeight: 700, color: C.ink }}>{date}</span>
    </div>
  );
}

function RowIcon({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center justify-center shrink-0" style={{ width: 36, height: 36, borderRadius: 10, background: C.surface, color: C.ink }}>
      {children}
    </span>
  );
}

function Checkout() {
  return (
    <Screen>
      <NavBar title="Checkout" />
      <Body style={{ paddingTop: 4 }}>
        {/* Address + safe place */}
        <SectionLabel>Delivery</SectionLabel>
        <Card>
          <div className="flex items-center gap-[12px]" style={{ padding: "12px 14px" }}>
            <RowIcon><MapPin size={18} strokeWidth={1.75} /></RowIcon>
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>Flat 3, 41 Bellenden Road</p>
              <p style={{ ...oja.type.small, color: C.muted }}>Peckham, London SE15 4QS</p>
            </div>
            <ChangeLink />
          </div>
          <div className="flex items-center gap-[12px]" style={{ padding: "12px 14px", borderTop: `1px solid ${C.line}` }}>
            <RowIcon><DoorOpen size={18} strokeWidth={1.75} /></RowIcon>
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>Safe place: front porch</p>
              <p style={{ ...oja.type.small, color: C.muted }}>Chilled for 24 hours if you&rsquo;re out</p>
            </div>
            <ChangeLink />
          </div>
        </Card>

        {/* Day picker */}
        <div style={{ marginTop: 24 }}>
          <SectionLabel right={<span style={{ ...oja.type.small, color: C.muted }}>8am to 12pm</span>}>First delivery</SectionLabel>
          <div className="flex gap-[8px]">
            <DatePill selected dow="Thu" date="10 Dec" />
            <DatePill dow="Sat" date="12 Dec" />
            <DatePill dow="Thu" date="17 Dec" />
            <DatePill dow="Sat" date="19 Dec" />
          </div>
        </div>

        {/* Box summary + totals */}
        <div style={{ marginTop: 24 }}>
          <SectionLabel right={<ChangeLink>Edit</ChangeLink>}>Your first box</SectionLabel>
          <Card style={{ padding: "12px 14px 14px" }}>
            <div className="flex items-center gap-[12px]">
              <div className="flex" style={{ paddingLeft: 6 }}>
                {RECIPES.map((r) => (
                  <span key={r.name} style={{ marginLeft: -6 }}>
                    <Thumb src={r.src} size={40} radius={20} ring={C.card} />
                  </span>
                ))}
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>3 recipes for 2</p>
                <p className="truncate" style={{ ...oja.type.small, color: C.muted }}>Egusi soup, efo riro, party jollof</p>
              </div>
            </div>
            <div className="flex flex-col gap-[4px]" style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.line}` }}>
              <PriceLine label="6 servings × £4.99" value="£29.94" />
              <PriceLine label="Delivery" value="£4.99" />
              <PriceLine label="First box 50% off" value="−£17.46" accent />
              <div style={{ height: 6 }} />
              <PriceLine label="Total today" value="£17.47" strong />
            </div>
          </Card>
        </div>
      </Body>
      <BottomBar>
        <ApplePayButton />
        <p className="flex items-center justify-center gap-[6px]" style={{ fontSize: 12, lineHeight: "16px", color: C.muted }}>
          <Lock size={12} strokeWidth={2} />Then £34.93 a week. Skip or cancel before Tuesday.
        </p>
      </BottomBar>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "plan-profile", title: "10 Your taste profile", tone: "dark", bg: C.surface, Component: TasteProfile },
  { id: "plan-box", title: "11 Your box", tone: "dark", bg: C.surface, Component: YourBox },
  { id: "plan-account", title: "Create account", tone: "dark", bg: C.surface, Component: CreateAccount },
  { id: "plan-checkout", title: "Checkout", tone: "dark", bg: C.surface, Component: Checkout },
];
