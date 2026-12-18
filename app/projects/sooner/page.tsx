"use client";

import { Clock, CalendarCheck } from "lucide-react";
import CaseStudyPage, { type CaseContent } from "@/components/cs/CaseStudyPage";
import { FitBoard, Row, Kicker, Reveal, type Theme } from "@/components/cs/kit";
import { Browser } from "@/components/cs/Browser";
import * as content from "@/components/sooner/content";
import { byId } from "@/components/sooner/screens";
import { sooner } from "@/components/sooner/tokens";
import SoonerBrandSheet from "@/components/sooner/BrandSheet";

const theme: Theme = {
  page: "#F7F6F2",
  line: "rgba(19,32,30,.11)",
  ink: sooner.color.ink,
  muted: "rgba(19,32,30,.56)",
  band: "radial-gradient(120% 95% at 50% 0%, #2F8A76 0%, #1E6B5B 45%, #10201D 100%)",
  beforePanel: "#ECEBE5",
  afterPanel: "#1E6B5B",
  afterChipBg: "#E2EFEA",
  afterChipInk: "#1E6B5B",
  number: sooner.color.accent,
  nodeIn: sooner.color.accent,
  nodeOut: sooner.color.amber,
  newTag: sooner.color.accent,
};

type Extra = { clinicalSafety?: string[]; staffSide?: { title: string; body: string[] } };
const extra = content as unknown as Extra;

function Glyph({ children, bg }: { children: React.ReactNode; bg: string }) {
  return <span className="inline-flex items-center justify-center rounded-[9px] text-white" style={{ width: "1.15em", height: "1.15em", background: bg }}>{children}</span>;
}

function StaffSide() {
  const backfill = byId("clinic-backfill");
  const review = byId("clinic-review");
  const s = extra.staffSide;
  return (
    <>
      <Row theme={theme}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16 mb-12">
          <div>
            <Kicker theme={theme}>(the other side of the screen)</Kicker>
            <h2 className="font-medium tracking-[-0.025em] leading-[1.1]" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}>{s?.title ?? "For the people filling the slots"}</h2>
          </div>
          <div className="space-y-4 text-[15px] leading-[1.65] max-w-[58ch]" style={{ opacity: 0.82 }}>
            {(s?.body ?? []).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
        <div className="space-y-10">
          {backfill && <Reveal><Browser url="staff.sooner.example/backfill"><backfill.Component /></Browser><p className="mt-4 text-[13px]" style={{ color: theme.muted }}>{backfill.title}</p></Reveal>}
          {review && <Reveal><Browser url="staff.sooner.example/review"><review.Component /></Browser><p className="mt-4 text-[13px]" style={{ color: theme.muted }}>{review.title}</p></Reveal>}
        </div>
      </Row>
      {extra.clinicalSafety && (
        <Row theme={theme}>
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <Kicker theme={theme}>(clinical safety)</Kicker>
              <h2 className="font-medium tracking-[-0.025em] leading-[1.1]" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}>What it will never do</h2>
            </div>
            <ul className="grid gap-px sm:grid-cols-2" style={{ background: theme.line, border: `1px solid ${theme.line}` }}>
              {extra.clinicalSafety.map((c, i) => (
                <li key={i} className="p-6 text-[14px] leading-[1.6]" style={{ background: theme.page }}>{c}</li>
              ))}
            </ul>
          </div>
        </Row>
      )}
    </>
  );
}

export default function SoonerCaseStudy() {
  return (
    <CaseStudyPage
      content={content as unknown as CaseContent}
      theme={theme}
      find={byId}
      heroIds={["plan-pathway", "home-offer", "home-checkin"]}
      icons={{
        clock: <Glyph bg={sooner.color.accent}><Clock size="0.7em" strokeWidth={2} /></Glyph>,
        calendar: <Glyph bg={sooner.color.amber}><CalendarCheck size="0.7em" strokeWidth={2} /></Glyph>,
      }}
      funnel={{ entry: "NHS login", inLabel: "Verified: continue", outLabel: "Not verified: help to verify" }}
      flows={[
        { title: "Arriving", caption: "Sign in once with NHS login, and see straight away which referral this is about. No new password, no forms the hospital already has the answers to.", ids: ["welcome-splash", "welcome-hero", "welcome-signin", "welcome-notify"] },
        { title: "Your referral, your starting point", caption: "Steps 01 to 04. Confirm the referral, record how you are today, say what matters most, and decide whether you could come at short notice.", ids: ["referral-confirm", "referral-today", "referral-matters", "referral-short"] },
        { title: "Fitting your life around the slot", caption: "Steps 05 to 09. When you could come, how far you can travel, how you'd get there, anything the team should know, and who helps you.", ids: ["avail-when", "avail-distance", "avail-travel", "avail-needs", "avail-helper"] },
        { title: "A plan for the wait", caption: "Contact preferences, then a waiting plan that says where you are, what a realistic range looks like, and what happens next.", ids: ["plan-contact", "plan-summary", "plan-pathway", "plan-estimate"] },
        { title: "While you wait", caption: "A short-notice offer you can accept in one tap, a fortnightly check-in that reaches a nurse when things get worse, and exercises to get you ready.", ids: ["home-offer", "home-accepted", "home-checkin", "home-flagged", "home-prep"] },
      ]}
      live={<StaffSide />}
      brand={<FitBoard width={1200} height={720}><SoonerBrandSheet /></FitBoard>}
      more={[
        { title: "Last Things", sub: "A banking concept for the person sorting out a parent's money after they die.", org: "Banking concept", year: "2026", href: "/projects/last-things" },
        { title: "Wearable Fall Detection", sub: "A wearable fall-detection system for elderly patients. 93% accuracy across 200 real-world tests.", org: "HCI thesis", year: "2024", href: "/hci/fall-detection" },
        { title: "SafePulse", sub: "Civic safety intelligence: verified incidents, KYC reporting and risk patterns across Nigeria.", org: "Web app", year: "2026", href: "/projects/safepulse" },
      ]}
    />
  );
}
