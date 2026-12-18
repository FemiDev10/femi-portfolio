"use client";

/* Last Things: the research and process artefacts for the case study page.
   Everything here is built from desk research (docs/case-studies/last-things/literature-review.md),
   the design itself (screens.tsx) and measured data (data/readability.json). No invented participants. */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Phone } from "@/components/cs/Phone";
import { byId } from "./screens";
import { Grain, type GrainTone } from "./Editorial";
import type { ScreenDef } from "@/components/cs/types";
import readability from "./data/readability.json";
import audit from "./data/bank-audit.json";

const K = {
  ink: "#1C1B18",
  ink2: "#5F5B53",
  graphite: "#8A8578",
  rule: "#E6E3DC",
  wash: "#F6F4EF",
  moss: "#3F5E45",
  ochre: "#93600F",
  peer: "#1C1B18",
  grey: "#B9B3A6",
};
const SERIF = "var(--font-lt-serif), Georgia, serif";
const ease = [0.23, 1, 0.32, 1] as const;
const TAB = { fontVariantNumeric: "tabular-nums" as const };

function useShow(amount = 0.25) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount });
  const reduce = !!useReducedMotion();
  return { ref, on: seen || reduce, reduce };
}

/** Scrolls sideways on phones instead of squashing. */
function Wide({ min, children }: { min: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const look = () => setMore(el.scrollWidth - el.clientWidth - el.scrollLeft > 8);
    look();
    const ro = new ResizeObserver(look);
    ro.observe(el);
    el.addEventListener("scroll", look, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener("scroll", look); };
  }, []);
  return (
    <div className="relative -mx-5 sm:mx-0">
      <div ref={box} className="overflow-x-auto px-5 sm:px-0 [scrollbar-width:thin]">
        <div style={{ minWidth: min }}>{children}</div>
      </div>
      {/* says there is more to the right, and goes once you reach the end */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-14 transition-opacity duration-200" style={{ opacity: more ? 1 : 0, background: "linear-gradient(90deg, rgba(255,255,255,0), #fff)" }} />
      <p aria-hidden className="px-5 pt-2 text-[12px] sm:px-0" style={{ color: K.ink2, display: more ? "block" : "none" }}>Scroll sideways for the rest</p>
    </div>
  );
}

function Small({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-[12px] leading-[1.55] max-w-[70ch]" style={{ color: K.ink2 }}>{children}</p>;
}

/* ── Process: the double diamond, with what I actually did in each half ── */

export function ProcessStrip() {
  const phases = [
    { t: "Discover", what: ["Research questions", "Literature review, 60 sources", "Audit of 6 UK banks' bereavement journeys"], out: "Evidence base" },
    { t: "Define", what: ["Affinity map of 28 findings", "Proto-persona and roles", "Journey map and service blueprint", "Insights and How might we"], out: "7 design principles" },
    { t: "Develop", what: ["User flow and structure", "Lo-fi wireframes", "Three visual directions", "Craft study of 32 apps"], out: "One direction, 23 screens" },
    { t: "Deliver", what: ["Clickable prototype", "Heuristic evaluation", "Cognitive walkthrough", "Readability and contrast checks", "Usability test plan"], out: "Fixes, and what to test" },
  ];
  return (
    <div className="grid gap-px overflow-hidden rounded-[10px] sm:grid-cols-4" style={{ background: K.rule, boxShadow: `inset 0 0 0 1px ${K.rule}` }}>
      {phases.map((p, i) => (
        <div key={p.t} className="bg-white p-5">
          <p className="text-[12px]" style={{ color: K.ink2, ...TAB }}>{String(i + 1).padStart(2, "0")}</p>
          <p className="mt-1 text-[18px] font-semibold">{p.t}</p>
          <ul className="mt-3 space-y-1.5 text-[14px] leading-[1.45]" style={{ color: K.ink2 }}>
            {p.what.map((w) => <li key={w}>{w}</li>)}
          </ul>
          <p className="mt-4 text-[13px] font-semibold" style={{ color: i === 3 ? K.moss : K.ink }}>&rarr; {p.out}</p>
        </div>
      ))}
    </div>
  );
}

/* ── Research questions ── */

export function Questions() {
  const qs = [
    ["RQ1", "What makes dealing with a dead person's bank accounts hard, and for whom?", "Themes 2, 3, 7"],
    ["RQ2", "What do regulation and the industry already require banks to do?", "Theme 4"],
    ["RQ3", "How can a bank check who someone is without punishing a grieving person for it?", "Themes 1, 5"],
    ["RQ4", "What should an interface feel like for someone in this state?", "Theme 6"],
  ];
  return (
    <ol style={{ borderTop: `1px solid ${K.rule}` }}>
      {qs.map(([n, q, t]) => (
        <li key={n} className="grid grid-cols-[48px_1fr] gap-2 py-4 sm:grid-cols-[56px_1fr_120px]" style={{ borderBottom: `1px solid ${K.rule}` }}>
          <span className="text-[13px] font-semibold" style={TAB}>{n}</span>
          <span className="text-[16px] leading-[1.45]" style={{ fontFamily: SERIF }}>{q}</span>
          <span className="col-start-2 text-[12px] sm:col-start-3 sm:text-right" style={{ color: K.ink2 }}>Answered by {t}</span>
        </li>
      ))}
    </ol>
  );
}

/* ── Affinity map: findings coded from the sources, clustered into the seven themes ── */

type Note = { f: string; src: string; kind: "peer" | "grey" | "book" };
const AFFINITY: { t: string; notes: Note[] }[] = [
  { t: "Stewards, not heirs", notes: [
    { f: "Survivors managing a profile describe duties to others, not ownership", src: "Brubaker et al., 2014", kind: "peer" },
    { f: "People pick the friend they feel closest to, but expect things the tool doesn't do", src: "Gach & Brubaker, 2021", kind: "peer" },
    { f: "Digital legacy research is mostly memorials, data and identity", src: "Doyle & Brubaker, 2023", kind: "peer" },
    { f: "No peer-reviewed HCI study of closing a bank account after a death", src: "This review", kind: "book" },
  ] },
  { t: "Interrupted, not incapable", notes: [
    { f: "People move between grieving and practical tasks, and time off both is healthy", src: "Stroebe & Schut, 1999", kind: "peer" },
    { f: "Little link between ordinary grief and cognitive test scores once mood is accounted for", src: "Ward et al., 2007", kind: "peer" },
    { f: "Brain and cognition differences found in complicated grief, not in normal grief", src: "Saavedra Pérez et al., 2015", kind: "peer" },
    { f: "Grief-related words slow people with complicated grief", src: "O'Connor & Arizmendi, 2014", kind: "peer" },
  ] },
  { t: "Paperwork is the burden", notes: [
    { f: "61% struggled with at least one admin task after a death", src: "UK Commission on Bereavement, 2022", kind: "grey" },
    { f: "Documents sent to one part of a bank didn't reach another", src: "Towers et al., 2023", kind: "peer" },
    { f: "40% sent at least five copies of the death certificate", src: "Marie Curie, 2024", kind: "grey" },
    { f: "Burden splits into learning, compliance and psychological costs", src: "Moynihan et al., 2015", kind: "peer" },
  ] },
  { t: "The regulator has set the floor", notes: [
    { f: "Bereavement is a named driver of vulnerability", src: "FCA FG21/1, 2.5", kind: "grey" },
    { f: "Customers should not have to repeat information", src: "FCA FG21/1, 4.60", kind: "grey" },
    { f: "Firms must justify every added step in a journey", src: "FCA FG22/5, 9.21", kind: "grey" },
    { f: "Banks committed to paying funeral bills from the account", src: "Bereavement Principles, 2016 (updated 2026)", kind: "grey" },
  ] },
  { t: "Checks that protect, not punish", notes: [
    { f: "Fraudsters misuse dead people's identities to pass gambling sign-up checks", src: "Cifas, 2025", kind: "grey" },
    { f: "Fraudsters target the recently bereaved", src: "Cifas, 2020", kind: "grey" },
    { f: "Families share banking logins to help older relatives", src: "Latulipe et al., 2022", kind: "peer" },
    { f: "Helpers need a formal, easy way to act", src: "Barber et al., 2025", kind: "peer" },
  ] },
  { t: "Calm, choice and control", notes: [
    { f: "Safety, trust, choice, collaboration, empowerment, culture", src: "OHID, 2022", kind: "grey" },
    { f: "Ordinary technology can retraumatise; design for safety", src: "Chen et al., 2022", kind: "peer" },
    { f: "Technology should sit at the edge of attention until needed", src: "Weiser & Brown, 1997", kind: "book" },
    { f: "People keep writing to the dead: bonds continue", src: "Getty et al., 2011", kind: "peer" },
  ] },
  { t: "It crosses organisations", notes: [
    { f: "6.4 organisations to notify on average; 26% notify 10 or more", src: "Marie Curie, 2024", kind: "grey" },
    { f: "59% hadn't heard of Tell Us Once (one call tells the council, pensions and HMRC)", src: "Marie Curie, 2024", kind: "grey" },
    { f: "Stopped probate grants take 14 weeks, not 2", src: "Ministry of Justice, 2026", kind: "grey" },
    { f: "Blueprints make backstage handoffs visible", src: "Bitner et al., 2008", kind: "peer" },
  ] },
];

export function AffinityMap() {
  const { ref, on, reduce } = useShow(0.15);
  const [only, setOnly] = useState<"all" | "peer" | "grey">("all");
  const counts = AFFINITY.flatMap((c) => c.notes).reduce((a, n) => ({ ...a, [n.kind]: (a[n.kind] ?? 0) + 1 }), {} as Record<string, number>);
  return (
    <div ref={ref}>
      <div className="mb-6 flex flex-wrap items-center gap-2 text-[13px]" role="radiogroup" aria-label="Show findings from">
        {([["all", "All 28 findings"], ["peer", `Peer-reviewed (${counts.peer})`], ["grey", `Everything else (${28 - counts.peer})`]] as const).map(([k, l]) => (
          <button key={k} role="radio" aria-checked={only === k} onClick={() => setOnly(k)} className="rounded-[8px] px-3 transition-colors duration-150 active:scale-[0.97]" style={{ minHeight: 36, background: only === k ? K.ink : "transparent", color: only === k ? "#fff" : K.ink, boxShadow: only === k ? "none" : `inset 0 0 0 1px ${K.rule}` }}>
            {l}
          </button>
        ))}
      </div>
      <Wide min={940}>
        <div className="grid grid-cols-7 gap-3">
          {AFFINITY.map((c, ci) => (
            <div key={c.t}>
              <p className="text-[13px] font-semibold leading-[1.3]" style={{ minHeight: 34 }}><span style={{ color: K.ink2, ...TAB }}>{ci + 1} </span>{c.t}</p>
              <div className="mt-2 space-y-2">
                {c.notes.map((n, ni) => {
                  const dim = only !== "all" && (only === "peer" ? n.kind !== "peer" : n.kind === "peer");
                  return (
                    <motion.div key={n.f} className="rounded-[6px] p-2.5 text-[12px] leading-[1.4]"
                      style={{ background: n.kind === "peer" ? "#fff" : K.wash, boxShadow: `inset 0 0 0 1px ${n.kind === "peer" ? K.ink : K.rule}` }}
                      initial={reduce ? false : { opacity: 0, y: 8 }} animate={on ? { opacity: dim ? 0.25 : 1, y: 0 } : {}}
                      transition={{ duration: 0.35, ease, delay: on && !dim ? ci * 0.05 + ni * 0.03 : 0 }}>
                      <p>{n.f}</p>
                      <p className="mt-1.5 text-[11px]" style={{ color: K.ink2 }}>{n.src}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Wide>
      <Small>Outlined notes are peer-reviewed; filled notes are regulator, government, charity or book sources. Filter by kind and the pattern from the evidence chart shows up: themes 3, 4 and 7, the ones about money, lean on grey literature.</Small>
    </div>
  );
}

/* ── Proto-persona and the roles around her ── */

export function Persona() {
  const s = byId("lt-home") as ScreenDef;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-14">
      <div>
        <Grain tone="dusk" className="px-6 py-10">
          <div className="mx-auto w-full max-w-[320px]"><Phone tone={s.tone} bg={s.bg}><s.Component /></Phone></div>
        </Grain>
        <p className="mt-3 text-[14px]" style={{ color: K.ink2 }}>What Tolu sees first: her dad&rsquo;s accounts, frozen, with a list of what to do.</p>
      </div>
      <div>
        <p className="text-[14px]" style={{ color: K.ink2 }}>Proto-persona. Assembled from the literature, not from interviews.</p>
        <p className="mt-2 text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.3] tracking-[-0.015em]">Tolu, 41. Her dad Peter died on 28 November. She&rsquo;s the executor of his will.</p>
        <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 text-[14px] leading-[1.6]">
          {[
            ["Situation", "Works full time, two children, lives two hours from her dad's house. Does the admin after the kids are in bed. Has never been an executor."],
            ["Goals", "Stop money leaving his account. Pay for the funeral without using her own savings. Get through probate without a solicitor if she can."],
            ["Frustrations", "Being asked for the same documents again. Not knowing what's next or how long it takes. Hold music. Being called “the customer” about her own dad."],
            ["What she brings", "The will, a photo of the death certificate, his debit card, a brother who wants to help but isn't the executor."],
          ].map(([k, v]) => (
            <div key={k}><p className="font-semibold">{k}</p><p className="mt-1" style={{ color: K.ink2 }}>{v}</p></div>
          ))}
        </div>
        <Small>Built from: Towers, Reed &amp; Balazs (2023) on who does death admin and when; Marie Curie (2024) and Which? (2025) on volume and delay; the Dual Process Model on stepping in and out; Barber et al. (2025) on helpers. Probate is now 44% personal applications, so a lay executor like Tolu is common (Ministry of Justice, 2026).</Small>
        <div className="mt-10" style={{ borderTop: `1px solid ${K.rule}` }}>
          {[
            ["Executor", "Tolu", "Can do everything, including moving money after the certificate and ID check."],
            ["Joint account holder", "e.g. a husband or wife", "Already owns joint money. Sees joint accounts; sole accounts follow the executor rules."],
            ["Next of kin, no will", "e.g. a parent or a sister", "Can tell the bank. With the certificate and ID, can stop payments and pay the funeral. Paying out waits for letters of administration, and the law sets who may apply."],
            ["Helper", "Kunle, her brother", "Invited by the executor. Can look, and stop payments if allowed. Never moves money. Replaces password sharing."],
          ].map(([r, w, d]) => (
            <div key={r} className="grid gap-1 py-3 sm:grid-cols-[130px_110px_1fr] sm:gap-4 text-[14px] leading-[1.5]" style={{ borderBottom: `1px solid ${K.rule}` }}>
              <span className="font-semibold">{r}</span><span style={{ color: K.ink2 }}>{w}</span><span>{d}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Journey map: today's journey, with an emotion line drawn from the reported pain points ── */

const STAGES = [
  { t: "Death and registration", d: "Days 1–5", doing: "Registers the death, gets certificates, tells family", touch: "Registrar, Tell Us Once, GP", pain: "59% never hear of Tell Us Once, the free service that tells the council, pensions and HMRC for them", src: "Marie Curie, 2024", mood: 1 },
  { t: "Telling the bank", d: "Week 1–2", doing: "Phones the bank, waits on hold, posts documents", touch: "Bank helpline, branch, post", pain: "“There isn't anyone here who does bereavement today”", src: "FCA FG21/1", mood: 0 },
  { t: "The funeral", d: "Week 2–3", doing: "Books the funeral, worries about paying for it", touch: "Funeral director, bank", pain: "Every bank will pay the funeral director, each by different rules", src: "Bank audit, 2026", mood: 1 },
  { t: "Finding what's still going out", d: "Weeks 2–8", doing: "Reads statements line by line, calls each company", touch: "Statements, 6.4 organisations", pain: "Post keeps coming for 1 in 3 after notifying", src: "Marie Curie, 2024", mood: 0.5 },
  { t: "Probate", d: "Weeks 6–20", doing: "Values the estate, applies, waits", touch: "Probate registry, HMRC, bank", pain: "Stopped grants take 14 weeks", src: "MoJ, 2026", mood: 0.8 },
  { t: "Settling and closing", d: "Month 3–7+", doing: "Sends the grant, chases the bank, shares out money", touch: "Bank, beneficiaries", pain: "4 in 10 wait over 3 months for the bank", src: "Which?, 2025", mood: 0.3 },
];

export function JourneyMap() {
  const { ref, on, reduce } = useShow(0.2);
  const W = 1080, H = 150, pad = 90;
  const x = (i: number) => pad * (W / 960) + ((i + 0.12) * (W - pad * (W / 960))) / STAGES.length; // under the start of each column
  const y = (m: number) => 20 + (1 - m / 1.2) * (H - 50);
  const d = STAGES.map((s, i) => `${i ? "L" : "M"}${x(i)},${y(s.mood)}`).join(" ");
  const rows: [string, (s: (typeof STAGES)[number]) => ReactNode][] = [
    ["Doing", (s) => s.doing],
    ["Touchpoints", (s) => s.touch],
    ["Pain point", (s) => <><span>{s.pain}</span><span className="mt-1 block text-[11px]" style={{ color: K.ink2 }}>{s.src}</span></>],
  ];
  return (
    <div ref={ref}>
      <Wide min={940}>
        <div className="grid" style={{ gridTemplateColumns: `90px repeat(${STAGES.length}, 1fr)` }}>
          <span />
          {STAGES.map((s, i) => (
            <div key={s.t} className="px-2 pb-3">
              <p className="text-[12px]" style={{ color: K.ink2, ...TAB }}>{i + 1} · {s.d}</p>
              <p className="mt-0.5 text-[14px] font-semibold leading-[1.3]">{s.t}</p>
            </div>
          ))}
          {rows.map(([label, get]) => (
            <div key={label} className="contents">
              <p className="py-3 text-[12px] font-semibold" style={{ borderTop: `1px solid ${K.rule}`, color: K.ink2 }}>{label}</p>
              {STAGES.map((s) => (
                <p key={s.t} className="px-2 py-3 text-[13px] leading-[1.45]" style={{ borderTop: `1px solid ${K.rule}`, color: label === "Pain point" ? K.ink : K.ink2 }}>{get(s)}</p>
              ))}
            </div>
          ))}
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 block w-full" role="img" aria-label="Emotion across the journey: lowest when telling the bank and when finding payments, lifting during the funeral and probate, falling again at settling">
          <line x1={pad} x2={W - pad} y1={y(0.6)} y2={y(0.6)} stroke={K.rule} strokeDasharray="3 4" />
          <text x={0} y={y(1)} fontSize="11" fill={K.ink2}>Coping</text>
          <text x={0} y={y(0) + 4} fontSize="11" fill={K.ink2}>Struggling</text>
          <motion.path d={d} fill="none" stroke={K.ink} strokeWidth={2} strokeLinejoin="round"
            initial={{ pathLength: reduce ? 1 : 0 }} animate={on ? { pathLength: 1 } : {}} transition={{ duration: 1.2, ease }} />
          {STAGES.map((s, i) => (
            <motion.circle key={s.t} cx={x(i)} cy={y(s.mood)} r={5} fill={s.mood <= 0.5 ? K.ochre : K.ink} stroke="#fff" strokeWidth={2}
              initial={{ opacity: reduce ? 1 : 0 }} animate={on ? { opacity: 1 } : {}} transition={{ duration: 0.2, delay: reduce ? 0 : 0.2 + i * 0.18 }} />
          ))}
        </svg>
      </Wide>
      <Small>The emotion line is a reading of the reported pain points, not measured data. The lowest points (amber) are where people deal with the bank itself, which is where Last Things starts.</Small>
    </div>
  );
}

/* ── Insights → How might we → principle ── */

export function Insights() {
  const rows = [
    ["4 of 6 banks don't list every document up front.", "How might we show the whole job before asking for anything?", "Say everything up front. Start with a name, birthday and address."],
    ["Documents sent to one part of a bank don't reach another.", "How might we make one upload reach every team?", "File it once; show who can see it."],
    ["Finding what's still going out means reading a year of statements.", "How might we use what the bank already knows?", "The bank writes the list from 12 months of payments."],
    ["Checks feel like suspicion when nobody says why they're there.", "How might we make checks feel like protection?", "Tier the checks and give each a one-line reason."],
    ["Waiting without a date is worse than a long wait with one.", "How might we make every wait predictable?", "Every waiting state has a number and a date."],
    ["Grief comes in waves; the admin can't demand a single sitting.", "How might we let people stop without losing their place?", "Everything saves. “That's enough for today” is a feature."],
    ["Families already share passwords to help each other.", "How might we let family help without breaking the rules?", "A helper role that can look, and stop payments if allowed, but never move money."],
  ];
  return (
    <div className="text-[14px] leading-[1.5]">
      <div className="hidden grid-cols-3 gap-6 pb-2 text-[12px] font-semibold sm:grid" style={{ color: K.ink2 }}>
        {["Insight", "How might we", "Principle in the design"].map((h) => <p key={h}>{h}</p>)}
      </div>
      {rows.map(([insight, hmw, rule]) => (
        <div key={insight} className="grid gap-2 py-4 sm:grid-cols-3 sm:gap-6 sm:py-3" style={{ borderTop: `1px solid ${K.rule}` }}>
          <p>{insight}</p>
          <p style={{ fontFamily: SERIF, fontSize: 16, color: K.ink2 }}>{hmw}</p>
          <p className="font-semibold">{rule}</p>
        </div>
      ))}
    </div>
  );
}

/* ── Service blueprint ── */

const BP_STEPS = ["Tell the bank", "Prove role", "File certificate", "Stop payments", "Pay funeral", "Probate", "Close and share out"];
const BP_LANES: { lane: string; note?: string; cells: string[] }[] = [
  { lane: "Evidence", cells: ["Welcome screen, what you'll need", "Tier screen", "Certificate detail screen", "Payments list", "Receipt in documents", "Timeline with dates", "Final statement"] },
  { lane: "Tolu", cells: ["Gives Peter's name and her role", "Shows ID when moving money", "Photographs it once", "Pulls off payments, or taps one", "Confirms amount and payee", "Applies online, uploads grant", "Chooses how money is shared"] },
  { lane: "App (frontstage)", note: "line of interaction", cells: ["Saves as she goes", "Explains each check", "Says which field failed", "Sheet: what this won't do", "Amount and payee, then hold to pay", "Two numbers: 5 or 14 weeks", "Shows what's left to do"] },
  { lane: "Bereavement team (backstage)", note: "line of visibility", cells: ["Opens one case, assigns an adviser", "Reviews flagged checks", "Checks the register entry", "Cancels mandates, sends notices", "Pays funeral director", "Checks the grant", "Releases funds"] },
  { lane: "Support", cells: ["Death Notification Service", "Fraud and ID checks", "GRO register", "Direct Debit scheme", "Funeral director", "Probate registry, HMRC", "Beneficiaries' banks"] },
];

export function Blueprint() {
  return (
    <>
    <Wide min={940}>
      <div className="grid text-[12px] leading-[1.4]" style={{ gridTemplateColumns: `120px repeat(${BP_STEPS.length}, 1fr)` }}>
        <span />
        {BP_STEPS.map((s, i) => <p key={s} className="px-2 pb-3 text-[13px] font-semibold"><span style={{ color: K.ink2, ...TAB }}>{i + 1} </span>{s}</p>)}
        {BP_LANES.map((l) => (
          <div key={l.lane} className="contents">
            <div className="py-3 pr-2" style={{ borderTop: l.note ? `1.5px dashed ${K.graphite}` : `1px solid ${K.rule}` }}>
              <p className="font-semibold">{l.lane}</p>
              {l.note && <p className="text-[11px]" style={{ color: K.ink2 }}>{l.note}</p>}
            </div>
            {l.cells.map((c, i) => (
              <p key={i} className="px-2 py-3" style={{ borderTop: l.note ? `1.5px dashed ${K.graphite}` : `1px solid ${K.rule}`, color: l.lane === "Tolu" ? K.ink : K.ink2, background: l.lane === "Bereavement team (backstage)" && i === 2 ? K.wash : undefined }}>{c}</p>
            ))}
          </div>
        ))}
      </div>
    </Wide>
      <Small>The shaded cell is the one that removes the most work: the certificate is checked against the register once, and every team reads the same case. Today information given to one department often isn&rsquo;t shared with another (Towers et al., 2023; FCA, 2025).</Small>
    </>
  );
}

/* ── User flow ── */

export function UserFlow() {
  const { ref, on, reduce } = useShow(0.2);
  type N = { id: string; x: number; y: number; t: string; kind?: "decision" | "end" | "warn" };
  const nodes: N[] = [
    { id: "a", x: 60, y: 30, t: "Tell us about a death" },
    { id: "b", x: 60, y: 110, t: "Who died" },
    { id: "c", x: 60, y: 190, t: "Your role, and their name" },
    { id: "d", x: 60, y: 270, t: "Have the certificate?", kind: "decision" },
    { id: "e", x: 330, y: 270, t: "File it once" },
    { id: "e2", x: 330, y: 350, t: "Couldn't read it", kind: "warn" },
    { id: "f", x: 60, y: 430, t: "Peter's accounts" },
    { id: "g", x: 330, y: 430, t: "Payments going out" },
    { id: "h", x: 600, y: 430, t: "Stop sheet" },
    { id: "i", x: 600, y: 510, t: "Stopped, undo for 14 days", kind: "end" },
    { id: "j", x: 60, y: 510, t: "Executor and verified?", kind: "decision" },
    { id: "k", x: 330, y: 510, t: "Pay the funeral" },
    { id: "l", x: 60, y: 590, t: "Ask for help", kind: "end" },
    { id: "m", x: 600, y: 590, t: "Probate timeline" },
  ];
  const edges: [string, string, string?][] = [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e", "yes"], ["e", "e2", "blurry"], ["d", "f", "not yet"], ["e", "f"], ["f", "g"], ["g", "h"], ["h", "i"], ["f", "j"], ["j", "k", "yes"], ["j", "l", "no"], ["k", "m"]];
  const at = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const NW = 180, NH = 44;
  return (
    <div ref={ref}>
      <Wide min={820}>
        <svg viewBox="0 0 820 640" style={{ maxWidth: 820 }} className="block w-full" role="img" aria-label="User flow from telling the bank, through role and naming, to accounts, payments, funeral and probate">
          <defs><marker id="lt-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={K.graphite} /></marker></defs>
          {edges.map(([a, b, l], i) => {
            const A = at[a], B = at[b];
            const sameCol = A.x === B.x;
            const x1 = sameCol ? A.x + NW / 2 : A.x + NW, y1 = sameCol ? A.y + NH : A.y + NH / 2;
            const x2 = sameCol ? B.x + NW / 2 : B.x, y2 = sameCol ? B.y : B.y + NH / 2;
            const back = B.x < A.x;
            const path = a === "e" && b === "f" ? `M${A.x},${A.y + NH - 8} L${A.x - 24},${A.y + NH - 8} L${A.x - 24},${B.y - 24} L${B.x + NW / 2 + 24},${B.y - 24} L${B.x + NW / 2 + 24},${B.y}` : sameCol ? `M${x1},${y1} L${x2},${y2}` : back ? `M${A.x + NW / 2},${A.y + NH} L${A.x + NW / 2},${B.y + NH / 2} L${B.x + NW},${B.y + NH / 2}` : A.y === B.y ? `M${x1},${y1} L${x2},${y2}` : `M${A.x + NW / 2},${A.y + NH} L${A.x + NW / 2},${B.y + NH / 2} L${x2},${y2}`;
            return (
              <g key={i}>
                <motion.path d={path} fill="none" stroke={K.graphite} strokeWidth={1.25} markerEnd="url(#lt-arr)"
                  initial={{ pathLength: reduce ? 1 : 0 }} animate={on ? { pathLength: 1 } : {}} transition={{ duration: 0.4, ease, delay: reduce ? 0 : 0.05 * i }} />
                {l && <text x={(sameCol ? x1 + 8 : (x1 + x2) / 2 - 14)} y={sameCol ? (y1 + y2) / 2 + 4 : y1 - 6} fontSize="11" fill={K.ink2}>{l}</text>}
              </g>
            );
          })}
          {nodes.map((n) => (
            <g key={n.id}>
              <rect x={n.x} y={n.y} width={NW} height={NH} rx={n.kind === "decision" ? 22 : 8}
                fill={n.kind === "end" ? K.ink : "#fff"} stroke={n.kind === "warn" ? K.ochre : K.ink} strokeWidth={n.kind === "decision" ? 1.5 : 1} strokeDasharray={n.kind === "decision" ? "4 3" : undefined} />
              <text x={n.x + NW / 2} y={n.y + NH / 2 + 4} textAnchor="middle" fontSize="13" fill={n.kind === "end" ? "#fff" : K.ink}>{n.t}</text>
            </g>
          ))}
        </svg>
      </Wide>
      <Small>Dashed pills are decisions. Nothing in the flow is a dead end: &ldquo;not yet&rdquo; on the certificate still leads to his accounts and what you can do without it.</Small>
    </div>
  );
}

/* ── Information architecture ── */

export function IATree() {
  const tree: [string, string[]][] = [
    ["Accounts (home)", ["Balance and year mark", "Next up", "Where things are"]],
    ["Payments", ["Four groups by who acts", "Stop sheet, one payment", "Pull off several at once"]],
    ["Probate", ["What the grant changes", "What you'll need", "Where you are"]],
    ["From home", ["Assistant, then a person", "Helper", "Who does what", "Certificate", "Funeral"]],
  ];
  return (
    <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
      {tree.map(([h, kids]) => (
        <div key={h}>
          <p className="text-[15px] font-semibold">{h}</p>
          <ul className="mt-2 ml-1.5 pl-4 text-[14px] leading-[1.5]" style={{ borderLeft: `1px solid ${K.graphite}`, color: K.ink2 }}>
            {kids.map((k) => <li key={k} className="relative py-1 before:absolute before:-left-4 before:top-[14px] before:h-px before:w-3 before:bg-[#8A8578]">{k}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ── Lo-fi wireframes, then the change that each one forced ── */

function Box({ h = 10, w = "100%", dark, r = 3, mt = 8 }: { h?: number; w?: string | number; dark?: boolean; r?: number; mt?: number }) {
  return <div style={{ height: h, width: w, background: dark ? "#6E6A62" : "#D8D4CC", borderRadius: r, marginTop: mt }} />;
}
function Wire({ children, label }: { children: ReactNode; label: string }) {
  return (
    <figure>
      <div className="mx-auto aspect-[390/844] w-full max-w-[200px] overflow-hidden rounded-[22px] bg-white p-3" style={{ boxShadow: `inset 0 0 0 1.5px ${K.graphite}` }}>
        <div className="mx-auto mb-3 h-[10px] w-[60px] rounded-full" style={{ background: K.graphite }} />
        {children}
      </div>
      {label && <figcaption className="mt-2 text-center text-[12px]" style={{ color: K.ink2 }}>{label}</figcaption>}
    </figure>
  );
}
const WIRES: { v1: ReactNode; v1Label: string; final: string; why: string }[] = [
  {
    v1Label: "v1 Home: photo, progress bar",
    v1: <><div className="mx-auto mt-2 h-[44px] w-[44px] rounded-full" style={{ background: "#D8D4CC" }} /><Box w="70%" h={12} /><Box w="40%" h={6} /><div className="mt-4 h-[8px] w-full rounded-full" style={{ background: "#ECE9E2" }}><div className="h-full w-[60%] rounded-full" style={{ background: "#6E6A62" }} /></div><p className="mt-1 text-[9px]" style={{ color: K.ink2 }}>60% complete</p>{[0, 1, 2, 3].map((i) => <div key={i} className="mt-2 rounded-[6px] p-2" style={{ boxShadow: `inset 0 0 0 1px #D8D4CC` }}><Box w="60%" h={7} mt={0} /><Box w="35%" h={5} mt={4} /></div>)}</>,
    final: "lt-home",
    why: "Grief-related words slowed people with complicated grief (O'Connor & Arizmendi, 2014), and a percentage turns a death into a task to finish. The photo went, and the bar became a list of what's next.",
  },
  {
    v1Label: "v1 Verify: everything first",
    v1: <><Box w="80%" h={12} />{[0, 1, 2, 3, 4, 5].map((i) => <div key={i}><Box w="35%" h={5} mt={10} /><Box h={18} r={4} mt={3} /></div>)}<Box h={22} dark r={6} mt={14} /></>,
    final: "lt-verify",
    why: "Asking for every document before anything else is the sludge the FCA warns about (FG22/5, 9.21). Checks became three tiers: now, with the certificate, and after the grant, each with what it unlocks.",
  },
  {
    v1Label: "v1 Payments: flat list, toggles",
    v1: <><Box w="55%" h={12} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="mt-2 flex items-center justify-between"><div className="w-[60%]"><Box w="80%" h={7} mt={0} /><Box w="45%" h={5} mt={3} /></div><div className="h-[12px] w-[22px] rounded-full" style={{ background: i < 2 ? "#6E6A62" : "#D8D4CC" }} /></div>)}</>,
    final: "lt-payments",
    why: "A toggle on every row hid the real question: who can act? The pension is money coming in, and council tax is better closed by telling the council than by stopping the payment. Rows became four groups by who acts, and a tap opens a sheet.",
  },
  {
    v1Label: "v1 Stop: “Are you sure?”",
    v1: <><Box w="55%" h={12} />{[0, 1, 2].map((i) => <Box key={i} h={7} w="85%" mt={10} />)}<div className="mx-auto mt-10 w-[85%] rounded-[10px] p-3 text-center" style={{ boxShadow: `0 0 0 1px #D8D4CC, 0 6px 16px rgba(0,0,0,.08)` }}><Box w="70%" h={8} mt={0} /><Box w="90%" h={5} mt={6} /><div className="mt-3 flex gap-2"><Box h={14} r={4} mt={0} /><Box h={14} r={4} mt={0} dark /></div></div></>,
    final: "lt-stop",
    why: "“Are you sure?” asks for certainty and gives nothing to be sure about. The sheet shows the amount, the date it won't be taken and what stopping won't do, then becomes its own result.",
  },
];

export function Iterations() {
  const tones: GrainTone[] = ["dusk", "clay", "heather", "sage"];
  return (
    <div className="space-y-16">
      {WIRES.map((w, k) => {
        const s = byId(w.final) as ScreenDef;
        return (
          <figure key={w.final}>
            {/* Before and after at full size, side by side on one field, so the change is visible without reading */}
            <Grain tone={tones[k % tones.length]} className="px-4 pt-10 pb-10 sm:px-12 sm:pt-14 sm:pb-14">
              <div className="mx-auto grid max-w-[780px] grid-cols-2 items-center gap-4 sm:gap-14">
                <div className="sm:[zoom:1.6]"><Wire label="">{w.v1}</Wire></div>
                <div className="mx-auto w-full max-w-[330px]"><Phone tone={s.tone} bg={s.bg}><s.Component /></Phone></div>
              </div>
              <div className="mx-auto mt-4 grid max-w-[780px] grid-cols-2 gap-4 text-center text-[13px] sm:gap-14" style={{ color: "rgba(23,23,23,.7)" }}>
                <span>Before: {w.v1Label.replace(/^v1 /, "")}</span><span>After</span>
              </div>
            </Grain>
            <figcaption className="mt-4 max-w-[64ch] text-[15px] leading-[1.65]" style={{ color: "rgba(23,23,23,.56)" }}>{w.why}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/* ── Heuristic evaluation of my own design ── */

const HEUR: { h: string; finding: string; sev: number; status: "Fixed" | "Open" | "Holds" }[] = [
  { h: "Visibility of system status", finding: "Finished tasks show a tick and a date. Waits show how long they usually take, including the registry's.", sev: 0, status: "Holds" },
  { h: "Match with the real world", finding: "The assistant said “I'm sorry about your dad” to everyone. Who died is now the second screen, and it sets the words, the names offered and the no-will rules.", sev: 3, status: "Fixed" },
  { h: "Match with the real world", finding: "“Death Notification Service” appeared with no explanation. Replaced with what happens: we send each company a notice of death.", sev: 2, status: "Fixed" },
  { h: "User control and freedom", finding: "“Undo” on the stop result closed the sheet but didn't undo. It now reverses the stop.", sev: 3, status: "Fixed" },
  { h: "Consistency and standards", finding: "Tapping a stopped payment offered to stop it again. It now opens the result, with Undo.", sev: 2, status: "Fixed" },
  { h: "Consistency and standards", finding: "Choosing “Dad” on the naming screen didn't carry through. Now every screen, button and message uses the chosen name; legal letters keep the full name.", sev: 2, status: "Fixed" },
  { h: "Error prevention", finding: "The funeral payment shows the amount, the payee and what's left, then asks for a press and hold. It's the only irreversible step.", sev: 0, status: "Holds" },
  { h: "Recognition rather than recall", finding: "“That's enough for today” saves where you are and says where you'll start.", sev: 0, status: "Holds" },
  { h: "Flexibility and efficiency", finding: "No search on payments: fine for 10, breaks for someone with 40. Added a search field that opens folded groups when they match.", sev: 2, status: "Fixed" },
  { h: "Aesthetic and minimalist design", finding: "Payments was the wordiest screen without a sheet open. The two groups the bank handles for you now fold to one line each.", sev: 1, status: "Fixed" },
  { h: "Help users recover from errors", finding: "A blurry certificate names the field that failed and keeps everything else.", sev: 0, status: "Holds" },
  { h: "Help and documentation", finding: "You could reach a person from several screens, but nothing said when they'd reply. It now says: within a working day.", sev: 2, status: "Fixed" },
];

export function Heuristics() {
  const fixed = HEUR.filter((h) => h.status === "Fixed").length, open = HEUR.filter((h) => h.status === "Open").length;
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-8">
        {[[HEUR.length, "checks against Nielsen's 10"], [fixed, "problems fixed"], [open, "open from this pass"]].map(([v, l]) => (
          <div key={l}><p className="text-[32px] tracking-[-0.03em]" style={TAB}>{v}</p><p className="text-[13px]" style={{ color: K.ink2 }}>{l}</p></div>
        ))}
      </div>
      <Wide min={720}>
        <div className="grid grid-cols-[200px_1fr_90px_70px] text-[14px] leading-[1.5]">
          {["Heuristic", "Finding", "Severity", "Status"].map((h) => <p key={h} className="pb-2 text-[12px] font-semibold" style={{ color: K.ink2 }}>{h}</p>)}
          {HEUR.map((r, i) => (
            <div key={i} className="contents">
              <p className="py-3 pr-4 font-semibold" style={{ borderTop: `1px solid ${K.rule}` }}>{r.h}</p>
              <p className="py-3 pr-6" style={{ borderTop: `1px solid ${K.rule}`, color: K.ink2 }}>{r.finding}</p>
              <p className="flex items-center gap-1 py-3" style={{ borderTop: `1px solid ${K.rule}` }} aria-label={`Severity ${r.sev} of 4`}>
                {[1, 2, 3, 4].map((d) => <span key={d} className="h-[8px] w-[8px] rounded-full" style={{ background: d <= r.sev ? (r.sev >= 3 ? K.ink : K.ink2) : "transparent", boxShadow: `inset 0 0 0 1px ${K.graphite}` }} />)}
              </p>
              <p className="py-3 font-semibold" style={{ borderTop: `1px solid ${K.rule}`, color: r.status === "Fixed" ? K.moss : r.status === "Open" ? K.ochre : K.ink2 }}>{r.status}</p>
            </div>
          ))}
        </div>
      </Wide>
      <Small>Severity on Nielsen&rsquo;s 0–4 scale. This pass came before the colour fields and pull-off payments, which still need one. One evaluator (me), so this finds problems but can&rsquo;t rank them reliably; Nielsen recommends three to five evaluators.</Small>
    </div>
  );
}

/* ── Cognitive walkthrough: “Stop the Sky Direct Debit” ── */

export function Walkthrough() {
  const Q = ["Will they try to do this?", "Will they see the control?", "Will they link it to their goal?", "Will they see progress?"];
  const steps: { s: string; a: ("y" | "p" | "n")[]; note: string }[] = [
    { s: "From home, open Regular payments", a: ["y", "y", "y", "y"], note: "The row says “9 still going out, £418.81 a month”, the same number the next screen leads with." },
    { s: "Find Sky in “We can stop these”", a: ["y", "y", "p", "y"], note: "Someone may expect to stop Aviva too. The group note says the bank will tell those companies instead." },
    { s: "Tap Sky", a: ["y", "y", "y", "y"], note: "The sheet repeats the amount and the date it won't be taken." },
    { s: "Read what this won't do, then confirm", a: ["p", "y", "y", "y"], note: "Risk: stopping read as cancelling the Sky contract. The sheet says it won't, and that Sky gets a notice of death." },
    { s: "See the result", a: ["y", "y", "y", "y"], note: "The sheet becomes the result; behind it the row is struck through and the total counts down." },
    { s: "Change their mind later", a: ["y", "p", "y", "y"], note: "Was a failure: tapping the stopped row offered to stop it again. Fixed, it now opens the result with Undo." },
  ];
  const mark = { y: { c: K.moss, t: "Yes" }, p: { c: K.ochre, t: "Partly" }, n: { c: K.ink, t: "No" } };
  return (
    <Wide min={860}>
      <div className="grid grid-cols-[230px_repeat(4,92px)_1fr] text-[13px] leading-[1.45]">
        <p className="pb-2 text-[12px] font-semibold" style={{ color: K.ink2 }}>Step</p>
        {Q.map((q) => <p key={q} className="pb-2 pr-2 text-[11px] font-semibold" style={{ color: K.ink2 }}>{q}</p>)}
        <p className="pb-2 text-[12px] font-semibold" style={{ color: K.ink2 }}>Why</p>
        {steps.map((st, i) => (
          <div key={st.s} className="contents">
            <p className="py-3 pr-4 font-semibold" style={{ borderTop: `1px solid ${K.rule}` }}><span style={{ color: K.ink2, ...TAB }}>{i + 1} </span>{st.s}</p>
            {st.a.map((a, j) => (
              <p key={j} className="flex items-center gap-1.5 py-3" style={{ borderTop: `1px solid ${K.rule}`, color: mark[a].c }}>
                <span className="inline-block h-[9px] w-[9px] rounded-full" style={{ background: a === "y" ? mark[a].c : "transparent", boxShadow: `inset 0 0 0 1.5px ${mark[a].c}`, ...(a === "p" ? { background: `linear-gradient(90deg, ${mark[a].c} 50%, transparent 50%)` } : {}) }} />{mark[a].t}
              </p>
            ))}
            <p className="py-3" style={{ borderTop: `1px solid ${K.rule}`, color: K.ink2 }}>{st.note}</p>
          </div>
        ))}
      </div>
    </Wide>
  );
}

/* ── Readability of every screen, measured ── */

type R = { words: number; fre: number; proseFre: number; proseGrade: number; proseWps: number; longest: string; longestWords: number };
const RD = readability as Record<string, R>;

export function Readability() {
  const { ref, on, reduce } = useShow(0.3);
  const [tip, setTip] = useState<string | null>(null);
  // Labels-only screens have no prose to score ("Who does what"), so they are left out.
  const rows = Object.entries(RD).filter(([, r]) => r.proseFre <= 121).map(([id, r]) => ({ id, title: (byId(id)?.title ?? id).replace(/^\d+ /, ""), ...r })).sort((a, b) => b.proseFre - a.proseFre);
  const x = (v: number) => `${Math.max(0, Math.min(100, (v - 40) / 0.65))}%`;
  const fres = rows.map((r) => r.proseFre).sort((a, b) => a - b);
  const median = fres[Math.floor(fres.length / 2)];
  const words = Object.values(RD).reduce((a, r) => a + r.words, 0);
  return (
    <div ref={ref}>
      <div className="mb-8 flex flex-wrap gap-10">
        {[[words.toLocaleString("en-GB"), `words across ${Object.keys(RD).length} screens`], [median.toFixed(0), "median reading ease (prose)"], [`${rows.filter((r) => r.proseFre >= 60).length} of ${rows.length}`, "screens at plain-English level or easier"]].map(([v, l]) => (
          <div key={l}><p className="text-[32px] tracking-[-0.03em]" style={TAB}>{v}</p><p className="text-[13px]" style={{ color: K.ink2 }}>{l}</p></div>
        ))}
      </div>
      <div className="relative">
        <div className="relative">
          {rows.map((r, i) => (
            <div key={r.id} className="grid grid-cols-[150px_1fr] items-center gap-3 sm:grid-cols-[220px_1fr]" onMouseEnter={() => setTip(r.id)} onMouseLeave={() => setTip(null)}>
              <p className="truncate text-[13px]">{r.title}</p>
              <div className="relative h-[22px]">
                <div className="absolute inset-y-0" style={{ left: x(60), width: `calc(${x(80)} - ${x(60)})`, background: K.wash }} aria-hidden />
                <div className="absolute top-1/2 h-px w-full -translate-y-1/2" style={{ background: K.rule }} />
                <motion.span className="absolute top-1/2 h-[12px] w-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: x(r.proseFre), background: r.proseFre < 60 ? K.ochre : K.ink }}
                  initial={reduce ? false : { opacity: 0, scale: 0.5 }} animate={on ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.3, ease, delay: reduce ? 0 : i * 0.03 }} />
                {tip === r.id && (
                  <span className="pointer-events-none absolute bottom-[calc(100%+4px)] z-10 w-[260px] -translate-x-1/2 rounded-[8px] px-3 py-2 text-[12px] leading-[1.45]" style={{ left: x(r.proseFre), background: K.ink, color: "#fff" }}>
                    Reading ease {r.proseFre} · grade {r.proseGrade} · {r.proseWps} words a sentence<br />Longest: &ldquo;{r.longest.slice(0, 90)}&rdquo;
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-[150px_1fr] gap-3 sm:grid-cols-[220px_1fr]">
          <span />
          <div className="relative h-[18px] text-[11px]" style={{ color: K.ink2 }}>
            {[40, 60, 80, 100].map((v) => <span key={v} className="absolute -translate-x-1/2" style={{ left: x(v), ...TAB }}>{v}</span>)}
          </div>
        </div>
      </div>
      <Small>Flesch Reading Ease of each screen&rsquo;s prose (lines of six words or more), from the rendered screens. &ldquo;Who does what&rdquo; is all labels, so it isn&rsquo;t scored. The shaded band, 60–80, is plain English; higher is easier. One screen falls below it, &ldquo;Enough for today&rdquo;, because only two short sentences are scored, so a few longer words weigh heavily. Five screens share the payments list, so they score alike and pull the median up. Syllables are counted with a heuristic, so treat scores as ±5. Script: docs/case-studies/last-things/scripts/readability.py.</Small>
    </div>
  );
}

/* ── Accessibility checks ── */

export function Access() {
  const rows: [string, string, string, string][] = [
    ["Body text, ink on white", "17.9 : 1", "4.5 : 1", "Pass"],
    ["Secondary text on white", "9.2 : 1", "4.5 : 1", "Pass"],
    ["Secondary text on the colour fields, worst case", "4.5 : 1", "4.5 : 1", "Pass"],
    ["Green, done and stopped", "5.3 : 1", "4.5 : 1", "Pass"],
    ["Rings and chevrons (not text)", "9.2 : 1", "3 : 1", "Pass"],
    ["Smallest tap target", "24 × 44 pt, card dots", "24 × 24 pt", "Pass"],
    ["Status without colour", "Shape per state", "Not colour alone", "Pass"],
    ["Reduced motion", "Fades replace slides", "Respect the setting", "Pass"],
    ["Dynamic Type at 200%", "Not tested", "Must reflow", "Open"],
    ["VoiceOver order", "Not tested", "Logical order", "Open"],
  ];
  return (
    <Wide min={600}>
      <div className="grid grid-cols-[1fr_150px_130px_60px] text-[14px] leading-[1.5]">
        {["Check", "Measured", "Target (WCAG 2.2 AA / HIG)", ""].map((h) => <p key={h} className="pb-2 text-[12px] font-semibold" style={{ color: K.ink2 }}>{h}</p>)}
        {rows.map((r) => r.map((c, i) => (
          <p key={i} className="py-2.5 pr-4" style={{ borderTop: `1px solid ${K.rule}`, ...TAB, fontWeight: i === 3 ? 600 : 400, color: i === 3 ? (c === "Pass" ? K.moss : K.ochre) : i === 0 ? K.ink : K.ink2 }}>{c}</p>
        )))}
      </div>
    </Wide>
  );
}

/* ── Usability test plan ── */

export function TestPlan() {
  const tasks = [
    ["T1", "Tell the bank who has died and choose your role.", "Picks the right role unaided"],
    ["T2", "Stop two payments. Leave the one to Bola for now.", "Both stopped, standing order untouched"],
    ["T3", "Pay the funeral director from his account.", "Correct amount and payee, no help"],
    ["T4", "Find out how long probate will take.", "Says about 5 weeks, or 14 if it is stopped"],
    ["T5", "Stop for today. Come back and carry on.", "Resumes at the right task"],
  ];
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div className="space-y-5 text-[14px] leading-[1.6]">
        {[
          ["Who", "6 to 8 adults who acted as executor or next of kin, bereaved 6 to 24 months ago, never in the first weeks. Recruited through a bereavement charity, with a mix of digital confidence, including two who'd normally use the phone."],
          ["How", "Remote, moderated, 45 minutes, think-aloud on the prototype with sample data. No real accounts, no recording of faces."],
          ["Measures", "Task success, time on task, errors, the Single Ease Question after each task, and one trust item: “I'd trust this with their money” (1–7)."],
          ["Care", "Would need university ethics approval first. A distress check before and after (0–10); a rise of 2 or more ends the session. Opt-out at every step, a debrief, and Cruse and Samaritans details at the end."],
        ].map(([k, v]) => <div key={k}><p className="font-semibold">{k}</p><p className="mt-1" style={{ color: K.ink2 }}>{v}</p></div>)}
      </div>
      <div>
        <div style={{ borderTop: `1px solid ${K.rule}` }}>
          {tasks.map(([n, t, ok]) => (
            <div key={n} className="grid grid-cols-[36px_1fr] gap-2 py-3 text-[14px] leading-[1.5]" style={{ borderBottom: `1px solid ${K.rule}` }}>
              <span className="font-semibold" style={TAB}>{n}</span>
              <div><p>{t}</p><p className="text-[12px]" style={{ color: K.ink2 }}>Success: {ok}</p></div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[14px] leading-[1.6]"><span className="font-semibold">Pass if</span> <span style={{ color: K.ink2 }}>80% complete T2 and T3 unaided, median ease is 6 or more, and no participant&rsquo;s distress rises by 2 or more.</span></p>
      </div>
    </div>
  );
}

/* ── Audit of six UK banks' public bereavement journeys (anonymised) ── */


export function BankAudit() {
  const { ref, on, reduce } = useShow(0.2);
  const [hover, setHover] = useState<number | null>(null);
  const pts = { yes: 1, partly: 0.5, no: 0, notfound: 0 } as const;
  const crit = audit.criteria.map((c, i) => ({ c, i, sum: audit.banks.reduce((a, b) => a + pts[b.scores[i] as keyof typeof pts], 0) }));
  const order = [...crit].sort((a, b) => a.sum - b.sum);
  const maxWords = Math.max(...audit.banks.map((b) => b.words));
  return (
    <div ref={ref}>
      <Wide min={820}>
        <div className="grid items-end text-[12px]" style={{ gridTemplateColumns: `230px repeat(${audit.banks.length}, 1fr) 70px` }}>
          <span />
          {audit.banks.map((b) => <p key={b.id} className="pb-2 text-center font-semibold">{b.id.replace("Bank ", "")}</p>)}
          <p className="pb-2 text-right" style={{ color: K.ink2 }}>Banks</p>
          {order.map((row, ri) => (
            <div key={row.c} className="contents" onMouseEnter={() => setHover(row.i)} onMouseLeave={() => setHover(null)}>
              <p className="py-2 pr-3 text-[13px]" style={{ borderTop: `1px solid ${K.rule}`, fontWeight: hover === row.i ? 600 : 400 }}>{row.c}</p>
              {audit.banks.map((b, bi) => {
                const s = b.scores[row.i];
                return (
                  <div key={b.id} className="flex items-center justify-center py-2" style={{ borderTop: `1px solid ${K.rule}` }}>
                    <motion.span className="block h-[18px] w-[18px] rounded-[4px]" aria-label={`${b.id}: ${s}`}
                      style={{ background: s === "yes" ? K.ink : s === "partly" ? `linear-gradient(135deg, ${K.ink} 50%, #fff 50%)` : "#fff", boxShadow: `inset 0 0 0 1.25px ${K.ink}` }}
                      initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={on ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.25, ease, delay: reduce ? 0 : ri * 0.04 + bi * 0.02 }} />
                  </div>
                );
              })}
              <p className="py-2 text-right text-[13px]" style={{ borderTop: `1px solid ${K.rule}`, ...TAB, color: row.sum < 4 ? K.ochre : K.ink2, fontWeight: row.sum < 4 ? 600 : 400 }}>{row.sum % 1 ? row.sum.toFixed(1) : row.sum}/6</p>
            </div>
          ))}
          <p className="pt-4 pr-3 text-[13px] font-semibold" style={{ borderTop: `1px solid ${K.ink}` }}>Landing page length</p>
          {audit.banks.map((b) => (
            <div key={b.id} className="flex flex-col items-center justify-end pt-4" style={{ borderTop: `1px solid ${K.ink}` }}>
              <div className="flex h-[70px] items-end">
                <motion.div className="w-[16px] origin-bottom rounded-t-[3px]" style={{ height: `${(b.words / maxWords) * 70}px`, background: K.graphite }}
                  initial={{ scaleY: reduce ? 1 : 0 }} animate={on ? { scaleY: 1 } : {}} transition={{ duration: 0.6, ease, delay: reduce ? 0 : 0.4 }} />
              </div>
              <p className="mt-1" style={{ ...TAB, color: K.ink2 }}>{b.words.toLocaleString("en-GB")}</p>
            </div>
          ))}
          <p className="pt-4 text-right text-[12px]" style={{ borderTop: `1px solid ${K.ink}`, color: K.ink2 }}>words</p>
        </div>
      </Wide>
      <div className="mt-4 flex flex-wrap gap-5 text-[12px]" style={{ color: K.ink2 }}>
        {[["yes", "Yes"], ["partly", "Partly, or only on a sub-page"], ["no", "No"]].map(([k, l]) => (
          <span key={k} className="flex items-center gap-2"><span className="inline-block h-[12px] w-[12px] rounded-[3px]" style={{ background: k === "yes" ? K.ink : k === "partly" ? `linear-gradient(135deg, ${K.ink} 50%, #fff 50%)` : "#fff", boxShadow: `inset 0 0 0 1.25px ${K.ink}` }} />{l}</span>
        ))}
      </div>
      <Small>Public bereavement pages of six UK high-street banks and building societies, read on {new Date(audit.accessed).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Banks are anonymised and sorted by score; rows are sorted so the weakest criteria are at the top. Forms, phone lines and branches weren&rsquo;t tested. Reading ease of the landing pages: {Math.min(...audit.banks.map((b) => b.flesch)).toFixed(0)}–{Math.max(...audit.banks.map((b) => b.flesch)).toFixed(0)}, so the wording is plain; the problem is length.</Small>
    </div>
  );
}
