import type { CSSProperties, ReactNode } from "react";
import type { ScreenDef } from "@/components/cs/types";
import { oja } from "../tokens";
import { Screen, Body, Title, Lead, Eyebrow, BottomBar, PrimaryButton, SecondaryButton, TextLink, IconButton, Tag, Spice, photo } from "../ui";
import { BoxIllustration } from "../Brand";
import {
  Bookmark, BookOpen, Calendar, Check, ChevronLeft, ChevronRight, CircleUser, Clock, Flame, Lightbulb, List, Package, Play,
  Plus, Share, Snowflake, SunMedium, Timer, Truck, Users, UtensilsCrossed, X,
} from "lucide-react";

/* Owned by the post-sign-up agent: This week's menu · Recipe · Cooking mode · Box on its way.
   Example user: homesick Nigerian cook in Peckham, SE15, household of 2, Suya spot heat, halal, no offal. */

const C = oja.color;
const G = oja.space.gutter;
const I = { strokeWidth: 1.75 } as const;

/* ── Local pieces ─────────────────────────────────────── */

/** iOS tab bar: 49pt bar that runs under the home indicator, translucent cream, hairline on top. */
function TabBar({ active }: { active: "menu" | "recipes" | "box" | "account" }) {
  const items = [
    { k: "menu", label: "Menu", icon: <UtensilsCrossed size={25} {...I} /> },
    { k: "recipes", label: "Recipes", icon: <BookOpen size={25} {...I} /> },
    { k: "box", label: "Box", icon: <Package size={25} {...I} />, badge: true },
    { k: "account", label: "Account", icon: <CircleUser size={25} {...I} /> },
  ] as const;
  return (
    <div
      className="absolute inset-x-0 bottom-0 z-20 flex"
      style={{
        height: 49 + 34, paddingBottom: 34, background: "rgba(251,246,238,.94)", backdropFilter: "blur(20px)",
        borderTop: `0.5px solid ${C.line}`,
      }}
    >
      {items.map((it) => {
        const on = it.k === active;
        return (
          <div key={it.k} className="flex flex-1 flex-col items-center" style={{ paddingTop: 7, color: on ? C.accent : C.muted }}>
            <span className="relative">
              {it.icon}
              {"badge" in it && it.badge && (
                <span className="absolute rounded-full" style={{ top: -1, right: -3, width: 9, height: 9, background: C.accent, border: `1.5px solid ${C.surface}` }} />
              )}
            </span>
            <span style={{ fontSize: 10, lineHeight: "12px", fontWeight: 600, marginTop: 3 }}>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function Img({ src, style }: { src: string; style?: CSSProperties }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo(src)} alt="" style={{ display: "block", objectFit: "cover", ...style }} />
    </>
  );
}

/** Shows a region of a photo (source px) filling a w×h frame. Used to pull the egusi-and-pounded-yam bowl out of the spread shot. */
function Crop({ src, w, h, nat, region, style }: { src: string; w: number; h: number; nat: [number, number]; region: [number, number, number]; style?: CSSProperties }) {
  const [rx, ry, rw] = region;
  const k = w / rw;
  return (
    <div className="relative overflow-hidden" style={{ width: w, height: h, ...style }}>
      <Img src={src} style={{ position: "absolute", left: -rx * k, top: -ry * k, width: nat[0] * k, height: nat[1] * k, maxWidth: "none" }} />
    </div>
  );
}

const SPREAD = "hero-west-african-spread-overhead.jpg";

function Meta({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-[5px]" style={{ ...oja.type.small, color: C.muted }}>
      {icon}{children}
    </span>
  );
}

function Dot() {
  return <span style={{ width: 3, height: 3, borderRadius: 9, background: C.faint, display: "inline-block" }} />;
}

/* ── 1. This week's menu ──────────────────────────────── */

const PICKS = [
  { name: "Egusi soup with spinach and pounded yam", src: SPREAD, time: 50, heat: 3, tag: "Has crayfish" },
  { name: "Efo riro with halal beef", src: "efo-riro-with-fufu.jpg", time: 40, heat: 3, tag: "Has iru" },
  { name: "Smoky party jollof with grilled chicken", src: "jollof-rice-chicken-skewers.jpg", time: 50, heat: 3, tag: "Smoky base" },
];

const MORE = [
  { name: "Peppered suya beef skewers", sub: "with yaji spice and onions", src: "nut-crusted-meat-skewers.jpg", time: 30, heat: 3 },
  { name: "Pepper soup with catfish", sub: "with uziza and scent leaf", src: "pepper-soup-style-broth-scotch-bonnets.jpg", time: 40, heat: 4 },
  { name: "Moi moi", sub: "steamed bean cake with egg", src: "moi-moi-bowls.jpg", time: 60, heat: 1 },
];

function PickCard({ r }: { r: (typeof PICKS)[number] }) {
  return (
    <div
      className="relative shrink-0 overflow-hidden"
      style={{ width: 228, borderRadius: oja.radius.card, background: C.card, border: `2px solid ${C.accent}` }}
    >
      {r.src === SPREAD
        ? <Crop src={SPREAD} w={224} h={124} nat={[1200, 900]} region={[135, 504, 600]} />
        : <Img src={r.src} style={{ width: "100%", height: 124 }} />}
      <span
        className="absolute inline-flex items-center justify-center rounded-full"
        style={{ top: 10, right: 10, width: 26, height: 26, background: C.accent, boxShadow: "0 0 0 2px #fff" }}
      >
        <Check size={16} strokeWidth={3} color="#fff" />
      </span>
      <div style={{ padding: "10px 12px 12px" }}>
        <p style={{ fontSize: 16, lineHeight: "20px", fontWeight: 650, height: 40, overflow: "hidden" }}>{r.name}</p>
        <div className="flex items-center gap-[8px]" style={{ marginTop: 8 }}>
          <Meta icon={<Clock size={14} {...I} />}>{r.time} min</Meta>
          <Dot />
          <Spice level={r.heat} size={7} />
        </div>
        <div style={{ marginTop: 10 }}>
          <Tag>{r.tag}</Tag>
        </div>
      </div>
    </div>
  );
}

function MoreRow({ r, last }: { r: (typeof MORE)[number]; last?: boolean }) {
  return (
    <div className="flex items-center gap-[14px]" style={{ padding: "12px 0", borderBottom: last ? "none" : `1px solid ${C.line}` }}>
      <Img src={r.src} style={{ width: 72, height: 72, borderRadius: oja.radius.photo, flexShrink: 0 }} />
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 16, lineHeight: "20px", fontWeight: 650 }}>{r.name}</p>
        <p style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>{r.sub}</p>
        <div className="flex items-center gap-[8px]" style={{ marginTop: 6 }}>
          <Meta icon={<Clock size={14} {...I} />}>{r.time} min</Meta>
          <Dot />
          <Spice level={r.heat} size={7} />
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center justify-center rounded-full" style={{ width: 44, height: 44, border: `1px solid ${C.line}`, background: C.card }}>
        <Plus size={20} {...I} />
      </span>
    </div>
  );
}

function WeekPill({ day, sub, on, icon }: { day: string; sub: string; on?: boolean; icon?: ReactNode }) {
  return (
    <div
      className="flex shrink-0 flex-col justify-center"
      style={{
        height: 52, padding: "0 14px", borderRadius: 12, background: on ? C.ink : C.card,
        border: `1px solid ${on ? C.ink : C.line}`, color: on ? "#fff" : C.ink,
      }}
    >
      <span style={{ fontSize: 15, lineHeight: "18px", fontWeight: 650 }}>{day}</span>
      <span className="inline-flex items-center gap-[4px]" style={{ fontSize: 12, lineHeight: "15px", fontWeight: 500, color: on ? "rgba(255,255,255,.72)" : C.muted }}>
        {icon}{sub}
      </span>
    </div>
  );
}

function Menu() {
  return (
    <Screen>
      <div style={{ padding: `10px ${G}px 0` }}>
        <div className="flex items-start justify-between">
          <div>
            <Eyebrow color={C.muted}>Week of 17 December</Eyebrow>
            <Title>Your menu this week</Title>
          </div>
        </div>
      </div>

      {/* week selector */}
      <div className="flex shrink-0 gap-[8px]" style={{ padding: `16px ${G}px 0`, overflow: "hidden" }}>
        <WeekPill day="Thu 10 Dec" sub="On its way" icon={<Truck size={12} {...I} />} />
        <WeekPill day="Thu 17 Dec" sub="Choosing now" on />
        <WeekPill day="Thu 24 Dec" sub="Not chosen" />
        <WeekPill day="Thu 31 Dec" sub="Not chosen" />
      </div>
      <div className="flex items-center gap-[6px]" style={{ padding: `12px ${G}px 0`, ...oja.type.small, color: C.muted }}>
        <Calendar size={14} {...I} />
        Change anything until Tuesday 15 Dec, 11:59pm
      </div>

      {/* picked for your taste */}
      <div className="flex items-end justify-between" style={{ padding: `24px ${G}px 0` }}>
        <div>
          <Title size="heading">Picked for your taste</Title>
          <p style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>Nigerian · Suya spot heat · Halal</p>
        </div>
      </div>
      <div className="flex shrink-0 gap-[12px]" style={{ padding: `12px ${G}px 0`, overflow: "hidden" }}>
        {PICKS.map((r) => <PickCard key={r.name} r={r} />)}
      </div>

      {/* more to try */}
      <div style={{ padding: `24px ${G}px 0` }}>
        <Title size="heading">More to try</Title>
        <div style={{ marginTop: 4 }}>
          {MORE.map((r, i) => <MoreRow key={r.name} r={r} last={i === MORE.length - 1} />)}
        </div>
      </div>

      {/* sticky selection summary, floats above the tab bar */}
      <div className="absolute inset-x-0 bottom-0 z-10" style={{ height: 49 + 34 + 10 + 68 + 24, background: `linear-gradient(rgba(251,246,238,0), ${C.surface} 24px)` }} />
      <div
        className="absolute z-10 flex items-center justify-between"
        style={{
          left: 12, right: 12, bottom: 49 + 34 + 10, height: 68, padding: "0 10px 0 16px", borderRadius: 18,
          background: C.ink, color: "#fff", boxShadow: "0 12px 28px -10px rgba(30,22,17,.45)",
        }}
      >
        <div className="flex items-center gap-[12px]">
          <span className="inline-flex items-center justify-center rounded-full" style={{ width: 32, height: 32, background: C.accent }}>
            <Check size={18} strokeWidth={2.5} />
          </span>
          <div>
            <p style={{ fontSize: 16, lineHeight: "20px", fontWeight: 650 }}>3 of 3 chosen</p>
            <p style={{ ...oja.type.small, color: "rgba(255,255,255,.7)" }}>6 servings · £29.94</p>
          </div>
        </div>
        <span
          className="inline-flex items-center justify-center"
          style={{ height: 48, padding: "0 20px", borderRadius: 12, background: C.accent, fontSize: 16, fontWeight: 650 }}
        >
          Confirm
        </span>
      </div>

      <TabBar active="menu" />
    </Screen>
  );
}

/* ── 2. Recipe ────────────────────────────────────────── */

const IN_BOX = [
  { name: "Ground egusi seeds", qty: "80g", hard: true },
  { name: "Ground crayfish", qty: "15g", hard: true },
  { name: "Red palm oil", qty: "40ml", hard: true },
  { name: "Halal beef", qty: "300g", hard: false },
  { name: "Spinach", qty: "200g", hard: false },
  { name: "Pounded yam flour", qty: "250g", hard: false },
];

function Stat({ label, children, first }: { label: string; children: ReactNode; first?: boolean }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center" style={{ borderLeft: first ? "none" : `1px solid ${C.line}` }}>
      <span className="flex items-center gap-[6px]" style={{ height: 22, fontSize: 16, fontWeight: 650 }}>{children}</span>
      <span style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>{label}</span>
    </div>
  );
}

function Recipe() {
  return (
    <Screen style={{ paddingTop: 0 }}>
      <div className="relative shrink-0" style={{ height: 268 }}>
        <Crop src={SPREAD} w={390} h={268} nat={[1200, 900]} region={[80, 380, 720]} />
        <div className="absolute inset-x-0 top-0" style={{ height: 120, background: "linear-gradient(rgba(0,0,0,.38), rgba(0,0,0,0))" }} />
        <div className="absolute inset-x-0 flex items-center justify-between" style={{ top: 54 + 6, padding: `0 ${G}px` }}>
          <IconButton tone="light"><ChevronLeft size={22} {...I} /></IconButton>
          <span className="flex gap-[8px]">
            <IconButton tone="light"><Share size={18} {...I} /></IconButton>
            <IconButton tone="light"><Bookmark size={18} {...I} /></IconButton>
          </span>
        </div>
      </div>

      <div className="relative flex-1" style={{ marginTop: -24, borderRadius: "24px 24px 0 0", background: C.surface, padding: `22px ${G}px 0`, overflow: "hidden" }}>
        <div className="flex gap-[6px]">
          <Tag tone="accent"><Check size={12} strokeWidth={2.5} />In your box</Tag>
          <span className="inline-flex items-center" style={{ height: 24, padding: "0 8px", borderRadius: 6, fontSize: 12, fontWeight: 650, border: `1px solid ${C.line}`, background: C.card }}>Halal beef · no offal</span>
        </div>
        <Title style={{ marginTop: 12 }}>Egusi soup with pounded yam</Title>

        <div className="flex" style={{ marginTop: 18, height: 60, borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}` }}>
          <Stat label="Total time" first><Clock size={16} {...I} />50 min</Stat>
          <Stat label="Serves"><Users size={16} {...I} />2</Stat>
          <Stat label="Suya spot"><Spice level={3} size={8} /></Stat>
        </div>

        <div className="flex items-center gap-[12px]" style={{ marginTop: 12, padding: "12px 14px", borderRadius: oja.radius.card, background: C.accentTint }}>
          <span className="inline-flex shrink-0 items-center justify-center rounded-full" style={{ width: 36, height: 36, background: C.card, color: C.accent }}>
            <Flame size={18} {...I} />
          </span>
          <div>
            <p style={{ fontSize: 15, lineHeight: "19px", fontWeight: 650 }}>Pepper pack: add at the table</p>
            <p style={{ ...oja.type.small, color: C.muted }}>Cooked gentle. Everyone adds their own.</p>
          </div>
        </div>

        <div className="flex items-baseline justify-between" style={{ marginTop: 24 }}>
          <Title size="heading">In your box</Title>
          <span style={{ ...oja.type.small, color: C.muted }}>8 items, portioned for 2</span>
        </div>
        <div style={{ marginTop: 6 }}>
          {IN_BOX.map((it) => (
            <div key={it.name} className="flex items-center gap-[12px]" style={{ height: 48, borderBottom: `1px solid ${C.line}` }}>
              <span className="flex-1" style={{ fontSize: 16, fontWeight: 550 }}>{it.name}</span>
              {it.hard && <Tag tone="accent">Hard to find</Tag>}
              <span style={{ width: 44, textAlign: "right", fontSize: 15, fontWeight: 650 }}>{it.qty}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0" style={{ height: 56, background: `linear-gradient(rgba(251,246,238,0), ${C.surface})` }} />
      </div>

      <BottomBar>
        <PrimaryButton><span className="inline-flex items-center gap-[10px]"><Play size={18} fill="currentColor" {...I} />Start cooking</span></PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 3. Cooking mode ──────────────────────────────────── */

const STEP_ITEMS = [
  { name: "Stock (1 cube in water)", qty: "500ml" },
  { name: "Ground crayfish", qty: "15g" },
  { name: "Browned halal beef", qty: "From step 1" },
];

function Cooking() {
  return (
    <Screen>
      <div style={{ padding: `6px ${G}px 0` }}>
        <div className="flex items-center justify-between" style={{ height: 44 }}>
          <IconButton><X size={20} {...I} /></IconButton>
          <span style={{ ...oja.type.small, fontWeight: 600, color: C.ink }}>Egusi soup</span>
          <IconButton><List size={20} {...I} /></IconButton>
        </div>
        <div className="flex gap-[4px]" style={{ marginTop: 12 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex-1 rounded-full" style={{ height: 4, background: i < 3 ? C.accent : C.line }} />
          ))}
        </div>
      </div>

      <Body style={{ paddingTop: 28 }}>
        <Eyebrow>Step 3 of 8</Eyebrow>
        <Title size="hero">Let it simmer</Title>
        <p style={{ fontSize: 22, lineHeight: "30px", fontWeight: 450, letterSpacing: "-0.01em", marginTop: 14 }}>
          Pour in the stock and stir until the egusi breaks into soft curds. Cover, turn the heat to low and let it bubble gently.
        </p>

        {/* timer chip */}
        <div
          className="flex items-center justify-between"
          style={{ marginTop: 24, height: 64, padding: "0 8px 0 18px", borderRadius: 999, background: C.card, border: `1px solid ${C.line}` }}
        >
          <span className="inline-flex items-center gap-[12px]">
            <Timer size={24} {...I} color={C.accent} />
            <span>
              <span style={{ display: "block", fontSize: 17, lineHeight: "21px", fontWeight: 650 }}>Simmer 15 min</span>
              <span style={{ display: "block", ...oja.type.small, color: C.muted }}>Keeps running between steps</span>
            </span>
          </span>
          <span className="inline-flex items-center justify-center gap-[6px]" style={{ height: 48, padding: "0 18px", borderRadius: 999, background: C.accent, color: "#fff", fontSize: 16, fontWeight: 650 }}>
            <Play size={15} fill="currentColor" {...I} />Start
          </span>
        </div>

        {/* ingredients for this step */}
        <p style={{ ...oja.type.micro, textTransform: "uppercase", color: C.muted, marginTop: 28 }}>You&rsquo;ll need</p>
        <div style={{ marginTop: 8, borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}`, padding: "0 16px" }}>
          {STEP_ITEMS.map((it, i) => (
            <div key={it.name} className="flex items-center justify-between" style={{ height: 52, borderTop: i ? `1px solid ${C.line}` : "none" }}>
              <span style={{ fontSize: 16, fontWeight: 500 }}>{it.name}</span>
              <span style={{ fontSize: 16, fontWeight: 650, color: it.qty.startsWith("From") ? C.muted : C.ink }}>{it.qty}</span>
            </div>
          ))}
        </div>
        <p className="flex gap-[8px]" style={{ ...oja.type.small, color: C.muted, marginTop: 16 }}>
          <Lightbulb size={16} {...I} style={{ flexShrink: 0, marginTop: 1 }} />
          If it catches on the bottom, turn the heat down. A little colour is fine.
        </p>
      </Body>

      <div style={{ padding: `8px ${G}px 12px` }}>
        <p className="flex items-center justify-center gap-[6px]" style={{ ...oja.type.small, color: C.muted, marginBottom: 12 }}>
          <SunMedium size={14} {...I} />Your screen stays on while you cook
        </p>
        <div className="flex gap-[10px]">
          <div style={{ width: 116 }}>
            <SecondaryButton icon={<ChevronLeft size={20} {...I} />}>Back</SecondaryButton>
          </div>
          <div className="flex-1">
            <PrimaryButton><span className="inline-flex items-center gap-[6px]">Next step<ChevronRight size={20} {...I} /></span></PrimaryButton>
          </div>
        </div>
      </div>
    </Screen>
  );
}

/* ── 4. Box on its way ────────────────────────────────── */

const TIMELINE = [
  { label: "Packed", time: "Wednesday 9 Dec, 9:40pm", state: "done" as const },
  { label: "Out for delivery", time: "Thursday 10 Dec, 7:15am", state: "now" as const, note: "We’ll text you when it’s 30 minutes away." },
  { label: "Delivered", time: "Expected by 12pm", state: "next" as const },
];

function Node({ state }: { state: "done" | "now" | "next" }) {
  if (state === "done")
    return (
      <span className="inline-flex items-center justify-center rounded-full" style={{ width: 24, height: 24, background: C.ink }}>
        <Check size={14} strokeWidth={3} color="#fff" />
      </span>
    );
  if (state === "now")
    return (
      <span className="inline-flex items-center justify-center rounded-full" style={{ width: 24, height: 24, background: C.accentTint, border: `2px solid ${C.accent}` }}>
        <span className="rounded-full" style={{ width: 10, height: 10, background: C.accent }} />
      </span>
    );
  return <span className="inline-block rounded-full" style={{ width: 24, height: 24, border: `2px solid ${C.line}`, background: C.card }} />;
}

function Tracking() {
  return (
    <Screen>
      <div className="flex items-center justify-between" style={{ height: 44, margin: `6px ${G}px 0` }}>
        <IconButton><ChevronLeft size={22} {...I} /></IconButton>
        <span style={{ ...oja.type.small, fontWeight: 600 }}>Box for Thursday 10 Dec</span>
        <span style={{ width: 40 }} />
      </div>

      <Body>
        <div className="flex justify-center" style={{ marginTop: 4 }}>
          <BoxIllustration width={200} />
        </div>
        <Title style={{ marginTop: 8 }}>Your box is on its way</Title>
        <Lead>Arriving Thursday 10 Dec, 8am to 12pm.</Lead>

        {/* timeline */}
        <div style={{ marginTop: 20, padding: "16px 16px 4px", borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}` }}>
          {TIMELINE.map((t, i) => (
            <div key={t.label} className="flex gap-[14px]">
              <div className="flex flex-col items-center">
                <Node state={t.state} />
                {i < TIMELINE.length - 1 && (
                  <span className="flex-1" style={{ width: 2, margin: "4px 0", background: t.state === "done" ? C.ink : C.line, minHeight: 14 }} />
                )}
              </div>
              <div style={{ paddingBottom: 14, marginTop: 1 }}>
                <p style={{ fontSize: 16, lineHeight: "21px", fontWeight: 650, color: t.state === "next" ? C.muted : C.ink }}>{t.label}</p>
                <p style={{ ...oja.type.small, color: C.muted }}>{t.time}</p>
                {"note" in t && t.note && <p style={{ ...oja.type.small, color: C.ink, marginTop: 4 }}>{t.note}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* chilled pepper pack */}
        <div className="flex gap-[12px]" style={{ marginTop: 12, padding: "14px 16px", borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}` }}>
          <span className="inline-flex shrink-0 items-center justify-center rounded-full" style={{ width: 36, height: 36, background: C.surface }}>
            <Snowflake size={18} {...I} />
          </span>
          <div className="min-w-0">
            <p style={{ fontSize: 15, lineHeight: "19px", fontWeight: 650 }}>In the chilled pepper pack</p>
            <p style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>4 scotch bonnets · ata rodo paste · fresh uziza. Fridge it when it lands.</p>
          </div>
        </div>
      </Body>

      <BottomBar>
        <PrimaryButton><span className="inline-flex items-center gap-[10px]"><Truck size={20} {...I} />Track my box</span></PrimaryButton>
        <div className="flex justify-center" style={{ height: 24, alignItems: "center" }}><TextLink>Get delivery help</TextLink></div>
      </BottomBar>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "home-menu", title: "This week's menu", tone: "dark", bg: C.surface, Component: Menu },
  { id: "home-recipe", title: "Recipe", tone: "light", bg: C.surface, Component: Recipe },
  { id: "home-cooking", title: "Cooking mode", tone: "dark", bg: C.surface, Component: Cooking },
  { id: "home-tracking", title: "Box on its way", tone: "dark", bg: C.surface, Component: Tracking },
];
