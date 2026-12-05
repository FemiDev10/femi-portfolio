import type { ReactNode } from "react";
import type { ScreenDef } from "@/components/cs/types";
import { oja } from "../tokens";
import { Screen, Body, Title, Lead, BottomBar, PrimaryButton, Field, IconButton, Keyboard, photo } from "../ui";
import { Logo, Pattern } from "../Brand";
import { Check, ChevronLeft, MapPin, Truck, ArrowRight } from "lucide-react";

/* Owned by the arrival screens designer. Splash · Welcome · Postcode (in area) · Waitlist (not in area).
   Example user: a homesick Nigerian cook in Peckham, London SE15, household of 2. */

const C = oja.color;
const G = oja.space.gutter;

/** Top bar for the pre-funnel screens: back chevron only, same 44 pt row as FunnelBar. */
function BackBar() {
  return (
    <div className="flex items-center" style={{ height: 44, padding: `6px ${G}px 0`, boxSizing: "content-box" }}>
      <IconButton><ChevronLeft size={22} strokeWidth={1.75} /></IconButton>
    </div>
  );
}

/* ── Splash ─────────────────────────────────────────────── */

function Splash() {
  return (
    <Screen bg={C.accent} style={{ color: C.surface }}>
      {/* pattern, faded towards the centre so the lockup sits on clean colour */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.11,
          WebkitMaskImage: "radial-gradient(ellipse 70% 46% at 50% 50%, transparent 38%, #000 100%)",
          maskImage: "radial-gradient(ellipse 70% 46% at 50% 50%, transparent 38%, #000 100%)",
        }}
      >
        <Pattern width="100%" height="100%" color={C.surface} tile={56} />
      </div>
      <div className="relative flex flex-1 flex-col items-center justify-center" style={{ paddingBottom: 20 }}>
        <Logo size={52} color={C.surface} />
        <p style={{ ...oja.type.body, fontWeight: 500, color: C.surface, opacity: 0.86, marginTop: 20 }}>Taste of home, in a box.</p>
      </div>
    </Screen>
  );
}

/* ── Welcome (hero) ─────────────────────────────────────── */

const HERO_H = 464;

function Welcome() {
  return (
    <Screen style={{ paddingTop: 0 }}>
      {/* full-bleed photo */}
      <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: HERO_H + 32 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo("hero-west-african-spread-overhead.jpg")}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "38% 50%", display: "block", transform: "scale(1.22)", transformOrigin: "30% 92%" }}
        />
        {/* scrim for the status bar and the logo */}
        <div className="absolute inset-x-0 top-0" style={{ height: 150, background: "linear-gradient(180deg, rgba(30,22,17,.55) 0%, rgba(30,22,17,.22) 55%, rgba(30,22,17,0) 100%)" }} />
      </div>

      <div className="relative" style={{ padding: `64px ${G}px 0` }}>
        <Logo size={24} color={C.surface} />
      </div>

      {/* dish caption on the photo */}
      <div className="absolute" style={{ left: G, top: HERO_H - 46 }}>
        <span
          className="inline-flex items-center"
          style={{ height: 28, padding: "0 12px", borderRadius: oja.radius.chip, background: "rgba(30,22,17,.62)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", color: "#fff", fontSize: 12, fontWeight: 600 }}
        >
          Egusi and fufu, party jollof, dodo
        </span>
      </div>

      {/* cream sheet */}
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col"
        style={{ top: HERO_H, background: C.surface, borderRadius: "28px 28px 0 0", paddingBottom: 34 }}
      >
        <div style={{ padding: `32px ${G}px 0` }}>
          <h1 style={{ fontFamily: oja.font.display, ...oja.type.hero, color: C.ink, margin: 0 }}>
            Taste of home,<br />in a box.
          </h1>
          <p style={{ ...oja.type.body, color: C.muted, marginTop: 12 }}>
            Egusi, jollof, efo riro and more, with the hard-to-find ingredients portioned and delivered.
          </p>
        </div>
        <div className="flex-1" />
        <BottomBar
          note={
            <span className="inline-flex items-center gap-[6px]">
              <MapPin size={14} strokeWidth={1.75} />
              Now in London, Manchester, Birmingham and Leeds
            </span>
          }
        >
          <PrimaryButton>Get started</PrimaryButton>
          <div className="flex items-center justify-center" style={{ height: 44, fontSize: 15, color: C.muted }}>
            I already have an account
            <span style={{ fontWeight: 650, color: C.ink, marginLeft: 6, textDecoration: "underline", textUnderlineOffset: 3 }}>Log in</span>
          </div>
        </BottomBar>
      </div>

      {/* offer pill straddling the sheet edge */}
      <div className="absolute" style={{ right: G, top: HERO_H - 14 }}>
        <span
          className="inline-flex items-center gap-[6px]"
          style={{ height: 28, padding: "0 12px", borderRadius: oja.radius.chip, background: C.gold, color: C.ink, fontSize: 12, fontWeight: 700, boxShadow: "0 4px 12px rgba(30,22,17,.18)" }}
        >
          First box 50% off
        </span>
      </div>
    </Screen>
  );
}

/* ── Postcode check (filled, in area) ───────────────────── */

function StatusRow({ icon, title, sub, tone }: { icon: ReactNode; title: ReactNode; sub: ReactNode; tone: "leaf" | "neutral" }) {
  const leaf = tone === "leaf";
  return (
    <div className="flex items-start gap-[12px]" style={{ padding: "14px 16px", borderRadius: oja.radius.card, background: leaf ? C.leafTint : C.card, border: leaf ? "none" : `1px solid ${C.line}` }}>
      <span className="inline-flex items-center justify-center rounded-full shrink-0" style={{ width: 28, height: 28, background: leaf ? C.leaf : C.surface, color: leaf ? "#fff" : C.ink }}>
        {icon}
      </span>
      <div className="min-w-0">
        <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 650, color: leaf ? C.leaf : C.ink }}>{title}</p>
        <p style={{ ...oja.type.small, color: leaf ? C.leaf : C.muted, marginTop: 2, opacity: leaf ? 0.9 : 1 }}>{sub}</p>
      </div>
    </div>
  );
}

function Postcode() {
  return (
    <Screen>
      <BackBar />
      <Body style={{ paddingTop: 16 }}>
        <Title>Where should we deliver?</Title>
        <Lead>We&rsquo;ll check we can reach you before asking anything else.</Lead>
        <div style={{ marginTop: 24 }}>
          <Field
            label="Postcode"
            value="SE15 4QL"
            focused
            trailing={
              <span className="inline-flex items-center justify-center rounded-full" style={{ width: 22, height: 22, background: C.leaf }}>
                <Check size={14} strokeWidth={3} color="#fff" />
              </span>
            }
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <StatusRow
            tone="leaf"
            icon={<Truck size={15} strokeWidth={1.75} />}
            title="Good news, we deliver to Peckham"
            sub="Boxes arrive on Thursdays and Saturdays."
          />
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
      <Keyboard caps suggestions={["SE15", "SE15 4QL", "SE15 4QN"]} action="done" />
    </Screen>
  );
}

/* ── Not in your area yet (waitlist) ────────────────────── */

const CITIES = ["London", "Manchester", "Birmingham", "Leeds"];

function Waitlist() {
  return (
    <Screen>
      <BackBar />
      <Body style={{ paddingTop: 16 }}>
        <span className="inline-flex items-center gap-[6px]" style={{ height: 28, padding: "0 10px 0 8px", borderRadius: oja.radius.chip, background: C.card, border: `1px solid ${C.line}`, fontSize: 13, fontWeight: 600, color: C.ink }}>
          <MapPin size={14} strokeWidth={1.75} color={C.muted} />
          BS3 4LX, Bristol
        </span>
        <Title style={{ marginTop: 16 }}>We&rsquo;re not in Bristol yet</Title>
        <Lead>Leave your email and we&rsquo;ll tell you the week we reach BS3. One email, nothing else.</Lead>

        {/* where we deliver now */}
        <div style={{ marginTop: 24, padding: "14px 16px 16px", borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}` }}>
          <p style={{ ...oja.type.micro, textTransform: "uppercase", color: C.muted }}>Delivering now</p>
          <div className="flex flex-wrap gap-[8px]" style={{ marginTop: 10 }}>
            {CITIES.map((c) => (
              <span key={c} className="inline-flex items-center gap-[6px]" style={{ height: 32, padding: "0 12px 0 10px", borderRadius: oja.radius.chip, background: C.leafTint, color: C.leaf, fontSize: 14, fontWeight: 600 }}>
                <Check size={14} strokeWidth={2.25} />
                {c}
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <Field label="Email" placeholder="you@example.com" />
        </div>

        {/* reason to stay */}
        <div className="flex items-center gap-[12px]" style={{ marginTop: 16, padding: 12, borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}` }}>
          <div className="flex shrink-0">
            {["egusi-soup-hands-holding-bowl.jpg", "jollof-rice-chicken-skewers.jpg", "fried-plantain-fork.jpg"].map((f, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={f} src={photo(f)} alt="" style={{ width: 44, height: 44, borderRadius: 12, objectFit: "cover", border: `2px solid ${C.card}`, marginLeft: i ? -10 : 0 }} />
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 650 }}>Browse the recipes</p>
            <p style={{ ...oja.type.small, color: C.muted, marginTop: 1 }}>Free while you wait.</p>
          </div>
          <span className="inline-flex items-center justify-center shrink-0" style={{ width: 32, height: 32, borderRadius: 999, background: C.surface, color: C.ink }}>
            <ArrowRight size={16} strokeWidth={1.75} />
          </span>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Join the waitlist</PrimaryButton>
        <div className="flex items-center justify-center gap-[6px]" style={{ height: 44, fontSize: 15, fontWeight: 600, color: C.ink }}>
          Try another postcode <ArrowRight size={16} strokeWidth={1.75} />
        </div>
      </BottomBar>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "welcome-splash", title: "Splash", tone: "light", bg: C.accent, Component: Splash },
  { id: "welcome-hero", title: "Welcome", tone: "light", bg: C.surface, Component: Welcome },
  { id: "welcome-postcode", title: "Postcode", tone: "dark", bg: C.surface, Component: Postcode },
  { id: "welcome-waitlist", title: "Not in your area yet", tone: "dark", bg: C.surface, Component: Waitlist },
];
