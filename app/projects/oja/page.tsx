"use client";

import { Flame, Package } from "lucide-react";
import CaseStudyPage, { type CaseContent } from "@/components/cs/CaseStudyPage";
import { FitBoard, type Theme } from "@/components/cs/kit";
import * as content from "@/components/oja/content";
import { byId } from "@/components/oja/screens";
import { oja } from "@/components/oja/tokens";
import OjaBrandSheet from "@/components/oja/BrandSheet";

const theme: Theme = {
  page: "#FCF9F3",
  line: "rgba(30,22,17,.11)",
  ink: oja.color.ink,
  muted: "rgba(30,22,17,.55)",
  band: "radial-gradient(120% 95% at 50% 0%, #E0653C 0%, #C23F17 48%, #84260C 100%)",
  beforePanel: "#EFE9DE",
  afterPanel: "#8E2D10",
  afterChipBg: "#FBE7DC",
  afterChipInk: "#8E2D10",
  number: oja.color.accent,
  nodeIn: oja.color.leaf,
  nodeOut: oja.color.accent,
  newTag: oja.color.accent,
};

function Glyph({ children, bg }: { children: React.ReactNode; bg: string }) {
  return <span className="inline-flex items-center justify-center rounded-[9px] text-white" style={{ width: "1.15em", height: "1.15em", background: bg }}>{children}</span>;
}

export default function OjaCaseStudy() {
  return (
    <CaseStudyPage
      content={content as unknown as CaseContent}
      theme={theme}
      find={byId}
      heroIds={["welcome-hero", "taste-dishes", "plan-profile"]}
      icons={{
        pepper: <Glyph bg={oja.color.accent}><Flame size="0.7em" strokeWidth={2} /></Glyph>,
        box: <Glyph bg={oja.color.leaf}><Package size="0.7em" strokeWidth={2} /></Glyph>,
      }}
      funnel={{ entry: "Postcode", inLabel: "In a delivery area", outLabel: "Not yet: join the waitlist" }}
      flows={[
        { title: "Arriving", caption: "A welcome that leads with food, a postcode check before anything else, and a waitlist that still feels like a yes.", ids: ["welcome-splash", "welcome-hero", "welcome-postcode", "welcome-waitlist"] },
        { title: "Learning your taste", caption: "Steps 01 to 09. One question per screen, photography wherever the answer is a dish, and the branch from step 01 changing the voice throughout.", ids: ["taste-who", "taste-kitchen", "taste-dishes", "taste-heat", "kitchen-skip", "kitchen-staples", "kitchen-dietary", "kitchen-frequency", "kitchen-table"] },
        { title: "The payoff, then the price", caption: "The taste profile lands the value, then the box builder shows the price per serving and the first-box discount together.", ids: ["plan-profile", "plan-box", "plan-account", "plan-checkout"] },
        { title: "After sign-up", caption: "The first menu is already sorted by what you told us, recipes state honest times, and cooking mode keeps one step on screen at a time.", ids: ["home-menu", "home-recipe", "home-cooking", "home-tracking"] },
      ]}
      brand={<FitBoard width={1200} height={720}><OjaBrandSheet /></FitBoard>}
      more={[
        { title: "Sooner", sub: "Helping people on NHS waiting lists wait well, and filling cancelled appointments with someone who can come.", org: "Healthcare concept", year: "2026", href: "/projects/sooner" },
        { title: "Bop", sub: "Pay anyone with a tap. UK bank transfers without account details.", org: "Concept, built", year: "2026", href: "/projects/bop" },
        { title: "Family Wallet", sub: "One wallet, many AI helpers. A parent dashboard and teen app for AI agents that spend money.", org: "Build-a-thon", year: "2026", href: "/projects/family-wallet" },
      ]}
    />
  );
}
