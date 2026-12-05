import type { ScreenDef } from "@/components/cs/types";
import { oja } from "../tokens";
import { Screen, FunnelBar, Body, Title, Lead, OptionRow, BottomBar, PrimaryButton, PhotoTile, Spice, photo } from "../ui";
import { Home, Compass } from "lucide-react";

/* Owned by the taste-screens agent. See docs/case-studies/oja-SPEC.md.
   "Who's cooking" below is the reference exemplar for quality and structure: keep it, refine if you like. */

const C = oja.color;

function Lead1({ icon, on }: { icon: React.ReactNode; on: boolean }) {
  return (
    <span className="inline-flex items-center justify-center shrink-0" style={{ width: 44, height: 44, borderRadius: 12, background: on ? C.accent : C.surface, color: on ? "#fff" : C.ink }}>
      {icon}
    </span>
  );
}

function WhosCooking() {
  return (
    <Screen>
      <FunnelBar step={1} total={11} />
      <Body>
        <Title>Who&rsquo;s cooking tonight?</Title>
        <Lead>We&rsquo;ll pitch the recipes, the heat and the instructions at the right level for you.</Lead>
        <div className="flex flex-col gap-[10px]" style={{ marginTop: 28 }}>
          <OptionRow
            selected
            leading={<Lead1 on icon={<Home size={22} strokeWidth={1.75} />} />}
            label="I grew up with this food"
            sub="I know how egusi should taste. I just need the ingredients and the time."
          />
          <OptionRow
            leading={<Lead1 on={false} icon={<Compass size={22} strokeWidth={1.75} />} />}
            label="I&rsquo;m new to it"
            sub="I&rsquo;ve loved it at friends&rsquo; houses. Show me where to start."
          />
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── Branch echo ──────────────────────────────────────────
   A quiet line above each headline that reflects the step 01 answer,
   so the branch is visible on every later screen. */
function BranchEcho() {
  return (
    <p className="flex items-center gap-[6px]" style={{ ...oja.type.small, fontWeight: 600, color: C.muted, marginBottom: 8 }}>
      <Home size={14} strokeWidth={1.75} />
      Cooking from memory
    </p>
  );
}

function Thumb({ src }: { src: string }) {
  return (
    <span className="block shrink-0 overflow-hidden" style={{ width: 48, height: 48, borderRadius: 10, background: C.line }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo(src)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </span>
  );
}

/* ── 02 Which kitchen ─────────────────────────────────── */

const kitchens = [
  { label: "Nigerian", sub: "Jollof, egusi, efo riro, ayamase", src: "egusi-soup-hands-holding-bowl.jpg", selected: true },
  { label: "Ghanaian", sub: "Light soup, waakye, red red", src: "waakye-with-spaghetti-and-egg.jpg" },
  { label: "Sierra Leonean", sub: "Cassava leaf, groundnut soup", src: "leafy-greens-bunch.jpg" },
  { label: "Senegalese", sub: "Thieboudienne, yassa", src: "thieboudienne-rouge.jpg" },
];

function WhichKitchen() {
  return (
    <Screen>
      <FunnelBar step={2} total={11} />
      <Body>
        <BranchEcho />
        <Title style={{ textWrap: "balance" }}>Which kitchen is home?</Title>
        <Lead>Pick the one you grew up with. You can add others later.</Lead>
        <div className="flex flex-col gap-[10px]" style={{ marginTop: 24 }}>
          {kitchens.map((k) => (
            <OptionRow key={k.label} selected={k.selected} leading={<Thumb src={k.src} />} label={k.label} sub={k.sub} />
          ))}
        </div>
        <div className="flex items-center gap-[12px]" style={{ margin: "16px 4px" }}>
          <span className="flex-1" style={{ height: 1, background: C.line }} />
          <span style={{ ...oja.type.small, color: C.faint }}>or</span>
          <span className="flex-1" style={{ height: 1, background: C.line }} />
        </div>
        <OptionRow leading={<Thumb src="hero-west-african-spread-overhead.jpg" />} label="A bit of everything" sub="A mix from across the region" />
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

/* ── 03 Dishes you miss ───────────────────────────────── */

const dishes = [
  { label: "Egusi soup", src: "egusi-soup-hands-holding-bowl.jpg", selected: true },
  { label: "Party jollof", src: "jollof-rice-chicken-skewers.jpg", selected: true },
  { label: "Efo riro", src: "efo-riro-with-fufu.jpg", selected: true },
  { label: "Okra soup", src: "okra-soup-with-rice.jpg" },
  { label: "Moi moi", src: "moi-moi-bowls.jpg" },
  { label: "Dodo", src: "fried-plantain-fork.jpg" },
];

function DishesYouMiss() {
  const picked = dishes.filter((d) => d.selected);
  return (
    <Screen>
      <FunnelBar step={3} total={11} />
      <Body>
        <BranchEcho />
        <Title style={{ textWrap: "balance" }}>Which dishes do you miss?</Title>
        <Lead>Pick at least three. Your first box starts here.</Lead>
        <div className="grid grid-cols-2 gap-[10px]" style={{ marginTop: 20 }}>
          {dishes.map((d) => (
            <PhotoTile key={d.label} src={d.src} label={d.label} selected={d.selected} height={100} />
          ))}
        </div>
      </Body>
      <BottomBar>
        <div className="flex items-center gap-[16px]">
          <div className="flex items-center gap-[10px] shrink-0">
            <span className="flex">
              {picked.map((d, i) => (
                <span key={d.label} className="block overflow-hidden rounded-full" style={{ width: 32, height: 32, border: `2px solid ${C.surface}`, marginLeft: i ? -10 : 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo(d.src)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </span>
              ))}
            </span>
            <span style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>{picked.length} selected</span>
          </div>
          <div className="flex-1">
            <PrimaryButton>Continue</PrimaryButton>
          </div>
        </div>
      </BottomBar>
    </Screen>
  );
}

/* ── 04 How hot ───────────────────────────────────────── */

const levels = [
  { label: "Gentle", sub: "Pepper on the side, fine for kids" },
  { label: "Party jollof", sub: "Warm, the way it\u2019s served at a wedding" },
  { label: "Suya spot", sub: "A proper kick, like the stand on the corner" },
  { label: "Full ata rodo", sub: "Scotch bonnet, no apologies" },
];

function HowHot() {
  const chosen = 3;
  return (
    <Screen>
      <FunnelBar step={4} total={11} />
      <Body>
        <BranchEcho />
        <Title style={{ textWrap: "balance" }}>How hot do you like it?</Title>
        <Lead>Four levels, each one a heat you already know from home.</Lead>
        <div className="flex flex-col gap-[10px]" style={{ marginTop: 24 }}>
          {levels.map((l, i) => (
            <OptionRow
              key={l.label}
              selected={i + 1 === chosen}
              label={
                <span className="flex items-center gap-[10px]">
                  {l.label}
                  <Spice level={i + 1} size={8} />
                </span>
              }
              sub={l.sub}
            />
          ))}
        </div>
        <div className="flex items-center gap-[14px]" style={{ marginTop: 16, padding: 12, borderRadius: oja.radius.card, background: C.card, border: `1px solid ${C.line}` }}>
          <span className="block shrink-0 overflow-hidden" style={{ width: 56, height: 56, borderRadius: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo("scotch-bonnet-peppers.jpg")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </span>
          <div className="min-w-0">
            <p style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>Pepper pack in every box</p>
            <p style={{ ...oja.type.small, color: C.muted, marginTop: 2 }}>
              Every box comes with a pepper pack, so you can add heat at the table.
            </p>
          </div>
        </div>
      </Body>
      <BottomBar>
        <PrimaryButton>Continue</PrimaryButton>
      </BottomBar>
    </Screen>
  );
}

export const screens: ScreenDef[] = [
  { id: "taste-who", title: "01 Who's cooking", tone: "dark", bg: C.surface, Component: WhosCooking },
  { id: "taste-kitchen", title: "02 Which kitchen", tone: "dark", bg: C.surface, Component: WhichKitchen },
  { id: "taste-dishes", title: "03 Dishes you miss", tone: "dark", bg: C.surface, Component: DishesYouMiss },
  { id: "taste-heat", title: "04 How hot", tone: "dark", bg: C.surface, Component: HowHot },
];
