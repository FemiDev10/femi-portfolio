import type { ReactNode } from "react";
import type { ScreenDef } from "@/components/cs/types";
import { ArrowRight, BellRing, CalendarClock, ClipboardList, HandHeart, KeyRound, LockKeyhole, MessageSquareText, Route, Hospital, Check } from "lucide-react";
import { sooner } from "../tokens";
import { AppIcon, Logo, Pattern } from "../Brand";
import { Screen, Body, NavBar, Title, Lead, BottomBar, PrimaryButton, TextLink, photo } from "../ui";

/* Owned by the arrival-screens agent. See docs/case-studies/sooner-SPEC.md (welcome.tsx). */

const C = sooner.color;
const G = sooner.space.gutter;
const ic = { size: 20, strokeWidth: 1.75 } as const;
const serif = { fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 50, "opsz" 72' } as const;

/* ── Splash ───────────────────────────────────────────── */

function Splash() {
  return (
    <Screen bg={C.night} style={{ color: "#fff" }}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <Pattern width={390} height={844} opacity={0.07} />
      </div>
      <div className="relative flex-1 flex flex-col items-center justify-center" style={{ paddingBottom: 40 }}>
        <Logo size={52} color="#fff" dotColor={C.dawn} />
        <p style={{ ...sooner.type.body, color: "rgba(255,255,255,.72)", marginTop: 20 }}>Wait well. Get seen sooner.</p>
      </div>
      <p className="relative text-center" style={{ ...sooner.type.small, color: "rgba(255,255,255,.6)", padding: `0 ${G + 20}px 24px` }}>
        For patients of Northgate General Hospital and Westfield Treatment Centre, Leeds
      </p>
    </Screen>
  );
}

/* ── Welcome (hero) ───────────────────────────────────── */

function Benefit({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-[14px]">
      <span className="inline-flex items-center justify-center shrink-0" style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,.1)", color: "#fff" }}>{icon}</span>
      <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 500, color: "#fff" }}>{children}</p>
    </div>
  );
}

function Welcome() {
  const PHOTO_H = 372;
  return (
    <Screen bg={C.night} style={{ paddingTop: 0 }}>
      <div className="relative shrink-0" style={{ height: PHOTO_H }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo("older-black-woman-phone-home.jpg")} className="absolute inset-0 w-full h-full" style={{ objectFit: "cover", objectPosition: "30% 40%" }} alt="" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(16,32,29,.55) 0%, rgba(16,32,29,0) 26%, rgba(16,32,29,0) 58%, #10201D 100%)" }} />
        <div className="absolute" style={{ left: G, top: 64 }}>
          <Logo size={26} color="#fff" dotColor={C.dawn} />
        </div>
      </div>
      <div className="relative flex-1 flex flex-col" style={{ marginTop: -36, color: "#fff" }}>
        <div style={{ padding: `0 ${G}px` }}>
          <p style={{ ...sooner.type.micro, textTransform: "uppercase", color: "rgba(255,255,255,.72)", marginBottom: 10 }}>On a hospital waiting list?</p>
          <h1 style={{ ...serif, ...sooner.type.hero, color: "#fff", margin: 0 }}>Wait well.<br />Get seen sooner.</h1>
          <div className="flex flex-col gap-[14px]" style={{ marginTop: 24 }}>
            <Benefit icon={<Route {...ic} />}>See where you are in your care</Benefit>
            <Benefit icon={<CalendarClock {...ic} />}>Take a cancelled appointment</Benefit>
            <Benefit icon={<MessageSquareText {...ic} />}>Tell your team if things change</Benefit>
          </div>
        </div>
        <div className="mt-auto" style={{ padding: `12px ${G}px 12px` }}>
          <PrimaryButton icon={null}>Get started <ArrowRight size={20} strokeWidth={2} /></PrimaryButton>
          <p className="text-center" style={{ ...sooner.type.small, color: "rgba(255,255,255,.7)", marginTop: 12 }}>
            Works alongside your hospital&rsquo;s letters, not instead of them.
          </p>
        </div>
      </div>
    </Screen>
  );
}

/* ── Sign in with NHS login ───────────────────────────── */

/** Neutral, unbranded sign-in button: white, bordered, plain text. Never NHS blue or the NHS logo. */
function LoginButton() {
  return (
    <div
      className="flex items-center justify-center gap-[10px]"
      style={{ height: 56, borderRadius: sooner.radius.button, background: C.card, border: `2px solid ${C.ink}`, color: C.ink, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}
    >
      <KeyRound size={20} strokeWidth={1.75} /> Continue with NHS login
    </div>
  );
}

function SeeRow({ icon, title, sub, last = false }: { icon: ReactNode; title: string; sub: string; last?: boolean }) {
  return (
    <div className="flex gap-[14px]" style={{ padding: "12px 0", borderBottom: last ? undefined : `1px solid ${C.line}` }}>
      <span className="shrink-0" style={{ color: C.accent, marginTop: 1 }}>{icon}</span>
      <div className="min-w-0">
        <p style={{ fontSize: 17, lineHeight: "22px", fontWeight: 600 }}>{title}</p>
        <p style={{ ...sooner.type.small, color: C.muted, marginTop: 1 }}>{sub}</p>
      </div>
    </div>
  );
}

function SignIn() {
  return (
    <Screen>
      <NavBar />
      <Body>
        <Title>Sign in to find your referral</Title>
        <Lead>Use NHS login, the same login as the NHS App. We&rsquo;ll find your referral for you.</Lead>
        <div className="flex gap-[8px]" style={{ marginTop: 16 }}>
          {["No forms to fill in", "No new password"].map((t) => (
            <span key={t} className="inline-flex items-center gap-[4px]" style={{ height: 32, padding: "0 10px", borderRadius: 999, whiteSpace: "nowrap", background: C.card, border: `1px solid ${C.line}`, fontSize: 14, fontWeight: 600, color: C.ink }}>
              <Check size={14} strokeWidth={2.5} color={C.accent} />{t}
            </span>
          ))}
        </div>

        <div style={{ marginTop: 20, background: C.card, border: `1px solid ${C.line}`, borderRadius: sooner.radius.card, padding: "14px 16px 2px" }}>
          <p style={{ ...sooner.type.micro, textTransform: "uppercase", color: C.muted }}>What we&rsquo;ll see</p>
          <div style={{ marginTop: 2 }}>
            <SeeRow icon={<ClipboardList {...ic} />} title="Your referral" sub="Right knee replacement, from your GP" />
            <SeeRow icon={<Hospital {...ic} />} title="Your appointments" sub="At Northgate General Hospital, Leeds" last />
          </div>
        </div>
        <p className="flex gap-[8px]" style={{ ...sooner.type.small, color: C.muted, marginTop: 12 }}>
          <LockKeyhole size={16} strokeWidth={1.75} className="shrink-0" style={{ marginTop: 2 }} />
          <span>We can&rsquo;t see your GP record, and we never share your details with anyone outside your care team.</span>
        </p>

        <div className="flex gap-[12px]" style={{ marginTop: 18, background: C.accentTint, borderRadius: 14, padding: "14px 16px" }}>
          <span style={{ color: C.accent, marginTop: 1 }}><HandHeart {...ic} /></span>
          <div style={{ ...sooner.type.small, color: C.ink }}>
            <p style={{ fontWeight: 700, marginBottom: 2 }}>No smartphone or NHS login?</p>
            <p>Someone you trust can help you set it up. Your hospital letters will keep coming either way.</p>
          </div>
        </div>
      </Body>
      <BottomBar>
        <LoginButton />
        <div className="flex items-center justify-center" style={{ height: 44 }}>
          <TextLink>I don&rsquo;t have NHS login yet</TextLink>
        </div>
      </BottomBar>
    </Screen>
  );
}

/* ── Notifications primer ─────────────────────────────── */

function LockScreenPreview() {
  return (
    <div className="relative overflow-hidden" style={{ height: 330, borderRadius: 28, background: C.night }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo("older-black-woman-phone-cafe.jpg")} className="absolute inset-0 w-full h-full" style={{ objectFit: "cover", objectPosition: "50% 35%", filter: "blur(2px) saturate(1.05)", transform: "scale(1.06)" }} alt="" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,18,16,.35) 0%, rgba(10,18,16,.15) 45%, rgba(10,18,16,.45) 100%)" }} />
      <div className="relative text-center" style={{ color: "#fff", paddingTop: 26, fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif" }}>
        <p style={{ fontSize: 15, fontWeight: 600, opacity: 0.9 }}>Wednesday 9 December</p>
        <p style={{ fontSize: 64, lineHeight: "68px", fontWeight: 600, letterSpacing: "-0.02em" }}>9:21</p>
      </div>
      <div className="absolute" style={{ left: 12, right: 12, bottom: 14 }}>
        <div className="flex items-center gap-[8px]" style={{ padding: "8px 14px", margin: "0 10px 8px", borderRadius: 16, background: "rgba(246,245,241,.42)", backdropFilter: "blur(16px)", color: "rgba(0,0,0,.62)", fontSize: 13, fontWeight: 500, fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif" }} aria-hidden>
          <AppIcon size={20} /> <span style={{ fontWeight: 600, color: "rgba(0,0,0,.75)" }}>Sooner</span> Check-in sent
          <span className="ml-auto">Mon</span>
        </div>
        <div
          className="flex gap-[10px] relative"
          style={{ padding: "12px 14px", borderRadius: 22, background: "rgba(246,245,241,.9)", backdropFilter: "blur(20px)", boxShadow: "0 8px 24px -10px rgba(0,0,0,.4)", fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif" }}
        >
          <AppIcon size={38} />
          <div className="flex-1 min-w-0" style={{ color: "#111" }}>
            <div className="flex items-baseline justify-between">
              <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>Sooner</p>
              <p style={{ fontSize: 13, color: "rgba(0,0,0,.5)" }}>now</p>
            </div>
            <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>A slot came up</p>
            <p style={{ fontSize: 15, lineHeight: "20px" }}>Thu 10 Dec, 9:20am at Westfield. Reply within 2 hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Notify() {
  return (
    <Screen>
      <Body style={{ paddingTop: 12 }}>
        <LockScreenPreview />
        <Title style={{ marginTop: 32 }}>Can we send you updates?</Title>
        <Lead>Earlier appointments are only held for about 2 hours. A notification is the quickest way to hear about one in time.</Lead>
        <div className="flex flex-col gap-[10px]" style={{ marginTop: 16 }}>
          {["Earlier appointments and check-in reminders", "Never adverts. Quiet before 9am."].map((t) => (
            <p key={t} className="flex items-start gap-[10px]" style={{ ...sooner.type.small, fontSize: 15, color: C.ink }}>
              <Check size={18} strokeWidth={2.25} color={C.accent} className="shrink-0" style={{ marginTop: 1 }} />
              {t}
            </p>
          ))}
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton icon={<BellRing size={20} strokeWidth={2} />}>Allow notifications</PrimaryButton>
        <div className="flex items-center justify-center" style={{ height: 44 }}>
          <TextLink>Not now, text me instead</TextLink>
        </div>
      </BottomBar>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "welcome-splash", title: "Splash", tone: "light", bg: C.night, Component: Splash },
  { id: "welcome-hero", title: "Welcome", tone: "light", bg: C.night, Component: Welcome },
  { id: "welcome-signin", title: "Sign in with NHS login", tone: "dark", bg: C.surface, Component: SignIn },
  { id: "welcome-notify", title: "Notifications primer", tone: "dark", bg: C.surface, Component: Notify },
];
