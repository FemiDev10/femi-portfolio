import type { ReactNode } from "react";
import { Ban, Check, ChevronLeft, Clock, Drumstick, Fish, Flame, Globe, Leaf, Salad, User, Users, WheatOff } from "lucide-react";
import { SAFE_BOTTOM, SAFE_TOP } from "@/components/cs/Phone";
import type { ScreenDef } from "@/components/cs/types";

/* Legacy ("before") flow: a deliberately generic meal-kit baseline.
   Neutral system look, no Ọjà tokens or primitives. */

const K = {
  ink: "#1C1C1E",
  sub: "#6B6B70",
  line: "#E5E5EA",
  fill: "#F2F2F7",
  green: "#1F7A4D",
  greenTint: "#EAF4EE",
  font: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Helvetica, sans-serif",
};
const G = 20;

function Shell({ children }: { children: ReactNode }) {
  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "#FFFFFF", paddingTop: SAFE_TOP, paddingBottom: SAFE_BOTTOM, fontFamily: K.font, color: K.ink }}
    >
      {children}
    </div>
  );
}

function TopBar({ step, total = 7 }: { step: number; total?: number }) {
  return (
    <div style={{ padding: `4px ${G}px 0` }}>
      <div className="relative flex items-center justify-center" style={{ height: 44 }}>
        <span className="absolute left-0 flex items-center" style={{ color: K.ink }}>
          <ChevronLeft size={24} strokeWidth={1.75} />
        </span>
        <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>Ọjà</span>
        <span className="absolute right-0" style={{ fontSize: 13, color: K.sub }}>
          {step} of {total}
        </span>
      </div>
      <div className="rounded-full" style={{ height: 4, background: K.fill, marginTop: 6 }}>
        <div className="h-full rounded-full" style={{ width: `${(step / total) * 100}%`, background: K.green }} />
      </div>
    </div>
  );
}

function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ padding: `24px ${G}px 18px` }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, lineHeight: "28px", letterSpacing: "-0.01em", margin: 0 }}>{title}</h1>
      {sub && <p style={{ fontSize: 15, lineHeight: "21px", color: K.sub, margin: "6px 0 0" }}>{sub}</p>}
    </div>
  );
}

function Footer({ label = "Continue", note }: { label?: string; note?: ReactNode }) {
  return (
    <div style={{ padding: `12px ${G}px 16px`, borderTop: `1px solid ${K.line}` }}>
      {note && <div style={{ fontSize: 13, color: K.sub, textAlign: "center", marginBottom: 10 }}>{note}</div>}
      <div
        className="flex items-center justify-center rounded-[10px]"
        style={{ height: 50, background: K.green, color: "#fff", fontSize: 17, fontWeight: 600 }}
      >
        {label}
      </div>
    </div>
  );
}

function Checkbox({ on }: { on: boolean }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-[5px]"
      style={{ width: 22, height: 22, background: on ? K.green : "#fff", border: on ? "none" : `1.5px solid #C7C7CC` }}
    >
      {on && <Check size={15} strokeWidth={2.5} color="#fff" />}
    </span>
  );
}

/* ── Old 01 Meal preferences ── */
const MEAL_PREFS = [
  { label: "Meat & veggies", Icon: Drumstick, on: true },
  { label: "Vegetarian", Icon: Leaf, on: false },
  { label: "Family friendly", Icon: Users, on: false },
  { label: "Quick & easy", Icon: Clock, on: true },
  { label: "Calorie smart", Icon: Flame, on: false },
  { label: "World cuisines", Icon: Globe, on: true },
  { label: "Pescatarian", Icon: Fish, on: false },
  { label: "Fit & wholesome", Icon: Salad, on: false },
];

function MealPrefs() {
  return (
    <Shell>
      <TopBar step={1} />
      <Heading title="What kind of meals do you like?" sub="Choose as many as you like. You can always change these later." />
      <div className="flex-1" style={{ padding: `0 ${G}px` }}>
        <div className="grid grid-cols-2" style={{ gap: 10 }}>
          {MEAL_PREFS.map(({ label, Icon, on }) => (
            <div
              key={label}
              className="relative flex flex-col items-center justify-center rounded-[10px]"
              style={{
                height: 104,
                gap: 10,
                border: `1.5px solid ${on ? K.green : K.line}`,
                background: on ? K.greenTint : "#fff",
              }}
            >
              <Icon size={28} strokeWidth={1.75} color={on ? K.green : K.sub} />
              <span style={{ fontSize: 15, fontWeight: on ? 600 : 400 }}>{label}</span>
              {on && (
                <span
                  className="absolute flex items-center justify-center rounded-full"
                  style={{ top: 8, right: 8, width: 18, height: 18, background: K.green }}
                >
                  <Check size={12} strokeWidth={2.5} color="#fff" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer note="3 selected" />
    </Shell>
  );
}

/* ── Old 02 Dietary preferences ── */
const DIETARY = [
  { label: "Low carb", sub: "Fewer than 30g carbs per serving", Icon: Salad, on: false },
  { label: "Calorie smart", sub: "650 kcal or less per serving", Icon: Flame, on: true },
  { label: "Vegetarian", sub: "No meat or fish", Icon: Leaf, on: false },
  { label: "Pescatarian", sub: "Fish and vegetables, no meat", Icon: Fish, on: false },
  { label: "Gluten aware", sub: "Recipes without gluten ingredients", Icon: WheatOff, on: false },
  { label: "No preference", sub: "Show me everything", Icon: Ban, on: false },
];

function Dietary() {
  return (
    <Shell>
      <TopBar step={2} />
      <Heading title="Any dietary preferences?" sub="We’ll highlight recipes that match." />
      <div className="flex-1" style={{ padding: `0 ${G}px` }}>
        <div className="overflow-hidden rounded-[10px]" style={{ border: `1px solid ${K.line}` }}>
          {DIETARY.map(({ label, sub, Icon, on }, i) => (
            <div
              key={label}
              className="flex items-center"
              style={{ gap: 14, padding: "14px 16px", borderTop: i ? `1px solid ${K.line}` : "none" }}
            >
              <Icon size={22} strokeWidth={1.75} color={K.sub} />
              <div className="flex-1">
                <div style={{ fontSize: 16, fontWeight: 500 }}>{label}</div>
                <div style={{ fontSize: 13, color: K.sub, marginTop: 2 }}>{sub}</div>
              </div>
              <Checkbox on={on} />
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, lineHeight: "18px", color: K.sub, marginTop: 14 }}>
          Our recipes are not suitable for people with severe allergies. Always check the ingredients list.
        </p>
      </div>
      <Footer />
    </Shell>
  );
}

/* ── Old 03 Household size ── */
function PhotoTile({ people, on, sub }: { people: number; on: boolean; sub: string }) {
  return (
    <div
      className="flex flex-col overflow-hidden rounded-[10px]"
      style={{ border: `1.5px solid ${on ? K.green : K.line}`, background: "#fff" }}
    >
      <div className="relative flex items-end justify-center" style={{ height: 210, background: "#D8D8DD", gap: 2, paddingBottom: 28 }}>
        {people === 2 ? (
          <>
            <User size={60} strokeWidth={1.5} color="#A1A1A8" />
            <User size={60} strokeWidth={1.5} color="#A1A1A8" />
          </>
        ) : (
          <>
            <Users size={64} strokeWidth={1.5} color="#A1A1A8" />
            <Users size={64} strokeWidth={1.5} color="#A1A1A8" />
          </>
        )}
        {on && (
          <span
            className="absolute flex items-center justify-center rounded-full"
            style={{ top: 10, right: 10, width: 22, height: 22, background: K.green }}
          >
            <Check size={14} strokeWidth={2.5} color="#fff" />
          </span>
        )}
      </div>
      <div style={{ padding: "12px 14px" }}>
        <div style={{ fontSize: 17, fontWeight: 600 }}>{people} people</div>
        <div style={{ fontSize: 13, color: K.sub, marginTop: 2 }}>{sub}</div>
      </div>
    </div>
  );
}

function Household() {
  return (
    <Shell>
      <TopBar step={3} />
      <Heading title="How many people are you cooking for?" sub="Pick the plan size that fits your household." />
      <div className="flex-1" style={{ padding: `0 ${G}px` }}>
        <div className="grid grid-cols-2" style={{ gap: 12 }}>
          <PhotoTile people={2} on sub="Couples & singles" />
          <PhotoTile people={4} on={false} sub="Families & sharers" />
        </div>
        <div className="flex items-center rounded-[10px]" style={{ marginTop: 16, padding: "14px 16px", background: K.fill, gap: 12 }}>
          <Users size={20} strokeWidth={1.75} color={K.sub} />
          <span style={{ fontSize: 14, lineHeight: "19px", color: K.sub }}>
            Cooking for 3? Choose 4 people and enjoy leftovers for lunch.
          </span>
        </div>
      </div>
      <Footer />
    </Shell>
  );
}

/* ── Old 04 Recipes per week ── */
const COUNTS = [2, 3, 4, 5];
const SELECTED = 3;

function Frequency() {
  return (
    <Shell>
      <TopBar step={4} />
      <Heading title="How many recipes per week?" sub="For 2 people. Skip a week or cancel anytime." />
      <div className="flex-1" style={{ padding: `0 ${G}px` }}>
        <div className="flex rounded-[10px]" style={{ background: K.fill, padding: 3 }}>
          {COUNTS.map((n) => {
            const on = n === SELECTED;
            return (
              <div
                key={n}
                className="flex flex-1 items-center justify-center rounded-[8px]"
                style={{
                  height: 44,
                  fontSize: 17,
                  fontWeight: on ? 600 : 400,
                  background: on ? "#fff" : "transparent",
                  boxShadow: on ? "0 1px 3px rgba(0,0,0,.12)" : undefined,
                }}
              >
                {n}
              </div>
            );
          })}
        </div>

        <div className="rounded-[10px]" style={{ marginTop: 20, border: `1px solid ${K.line}`, padding: "4px 16px" }}>
          {[
            ["Recipes", "3 recipes for 2 people"],
            ["Servings", "6 servings per week"],
            ["Price per serving", "£4.99"],
            ["Shipping", "£4.99"],
          ].map(([k, v], i) => (
            <div
              key={k}
              className="flex items-center justify-between"
              style={{ padding: "12px 0", borderTop: i ? `1px solid ${K.line}` : "none", fontSize: 15 }}
            >
              <span style={{ color: K.sub }}>{k}</span>
              <span>{v}</span>
            </div>
          ))}
          <div className="flex items-center justify-between" style={{ padding: "14px 0", borderTop: `1px solid ${K.line}` }}>
            <span style={{ fontSize: 16, fontWeight: 600 }}>Weekly total</span>
            <span style={{ fontSize: 16, fontWeight: 700 }}>£34.93</span>
          </div>
        </div>
        <p style={{ fontSize: 13, color: K.sub, marginTop: 12, textAlign: "center" }}>Most popular: 3 recipes per week</p>
      </div>
      <Footer label="Select this plan" />
    </Shell>
  );
}

/* ── Old: Saving your goals ── */
function Saving() {
  return (
    <Shell>
      <div className="flex items-center justify-center" style={{ height: 50 }}>
        <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>Ọjà</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center" style={{ padding: `0 ${G + 12}px 80px`, textAlign: "center" }}>
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden>
          <circle cx="28" cy="28" r="24" fill="none" stroke={K.fill} strokeWidth="5" />
          <circle
            cx="28"
            cy="28"
            r="24"
            fill="none"
            stroke={K.green}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="150.8"
            strokeDashoffset="105"
            transform="rotate(-90 28 28)"
          />
        </svg>
        <h1 style={{ fontSize: 22, fontWeight: 700, lineHeight: "28px", margin: "28px 0 0" }}>
          Got it! We&rsquo;re saving your goals
        </h1>
        <p style={{ fontSize: 15, lineHeight: "21px", color: K.sub, margin: "8px 0 0" }}>
          Hang tight while we find the best plan for you.
        </p>
        <div className="w-full rounded-full" style={{ height: 6, background: K.fill, marginTop: 32 }}>
          <div className="h-full rounded-full" style={{ width: "64%", background: K.green }} />
        </div>
        <span style={{ fontSize: 13, color: K.sub, marginTop: 10 }}>64%</span>
      </div>
      <div style={{ padding: `0 ${G}px 24px`, textAlign: "center" }}>
        <p style={{ fontSize: 14, lineHeight: "20px", color: K.sub, margin: 0 }}>
          Members save up to 4 hours a week on meal planning and shopping.
        </p>
      </div>
    </Shell>
  );
}

export const screens: ScreenDef[] = [
  { id: "before-meal-prefs", title: "Old 01 Meal preferences", tone: "dark", bg: "#FFFFFF", Component: MealPrefs },
  { id: "before-dietary", title: "Old 02 Dietary preferences", tone: "dark", bg: "#FFFFFF", Component: Dietary },
  { id: "before-household", title: "Old 03 Household size", tone: "dark", bg: "#FFFFFF", Component: Household },
  { id: "before-frequency", title: "Old 04 Recipes per week", tone: "dark", bg: "#FFFFFF", Component: Frequency },
  { id: "before-saving", title: "Old: Saving your goals", tone: "dark", bg: "#FFFFFF", Component: Saving },
];
