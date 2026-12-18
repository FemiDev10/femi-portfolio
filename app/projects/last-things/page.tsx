"use client";

import { type ReactNode } from "react";
import { caseStudyFonts } from "@/components/cs/fonts";
import { Kicker, MoreWork, type Theme } from "@/components/cs/kit";
import { Phone } from "@/components/cs/Phone";
import { allScreens, byId, C } from "@/components/lastthings/screens";
import Prototype from "@/components/lastthings/Prototype";
import { LastThingsHero } from "@/components/lastthings/Hero";
import { Grain, BriefCard, Letters, FactTile, Scrubber, Shots, type GrainTone } from "@/components/lastthings/Editorial";
import { Users, Hourglass, FileStack } from "lucide-react";
import { SourceFlow, EvidenceByTheme, LoadDots, ProbateWeeks, PaymentMap } from "@/components/lastthings/Charts";
import { ProcessStrip, Questions, AffinityMap, BankAudit, Persona, JourneyMap, Insights, Blueprint, UserFlow, IATree, Iterations, Heuristics, Walkthrough, Readability, Access, TestPlan } from "@/components/lastthings/Process";
import type { ScreenDef } from "@/components/cs/types";

/* Last Things: case study. A concept for UK banks in general; no bank is named or imitated.
   Research layer: docs/case-studies/last-things/literature-review.md (60 sources).
   Visual direction: docs/case-studies/last-things/design-study-best-in-class.md (32 apps, ~200 screens). */

const theme: Theme = {
  page: "#FFFFFF",
  line: "rgba(28,27,24,.12)",
  ink: C.ink,
  muted: "rgba(28,27,24,.62)",
  band: "#ECE9E2",
  beforePanel: "#EDEAE3",
  afterPanel: C.night,
  afterChipBg: "#FFFFFF",
  afterChipInk: C.ink,
  number: C.ink,
  nodeIn: C.ink,
  nodeOut: C.ink2,
  newTag: C.ink,
};
const SERIF = "var(--font-lt-serif), Georgia, serif";
const S = (id: string) => byId(id) as ScreenDef;

const toc = [
  { id: "overview", label: "Overview" },
  { id: "decisions", label: "Three decisions" },
  { id: "prototype", label: "Try it" },
  { id: "process", label: "How I worked" },
  { id: "problem", label: "The problem" },
  { id: "method", label: "Questions and method" },
  { id: "literature", label: "What the literature says" },
  { id: "banks", label: "What banks do today" },
  { id: "persona", label: "Who it's for" },
  { id: "journey", label: "The journey today" },
  { id: "insights", label: "Insights to principles" },
  { id: "blueprint", label: "The service behind it" },
  { id: "structure", label: "Flow and structure" },
  { id: "iterations", label: "Wireframe to screen" },
  { id: "direction", label: "Finding the look" },
  { id: "role", label: "Start with who you are" },
  { id: "list", label: "The bank writes the list" },
  { id: "once", label: "Send it once" },
  { id: "money", label: "Money before the button" },
  { id: "waits", label: "Every wait gets a number" },
  { id: "person", label: "A person, and permission to stop" },
  { id: "evaluate", label: "Evaluating it" },
  { id: "next", label: "Testing with people" },
  { id: "reflect", label: "What I learned" },
  { id: "screens", label: "Every screen" },
  { id: "sources", label: "Sources" },
];

function H2({ children }: { children: ReactNode }) {
  return <h2 className="font-normal tracking-[-0.015em] leading-[1.25] max-w-[34ch]" style={{ fontSize: "clamp(1.25rem, 2vw, 1.5rem)" }}>{children}</h2>;
}
function Body({ children }: { children: ReactNode }) {
  // Muted body; the phrases that matter are set in ink, never highlighted
  return <div className="space-y-4 text-[15px] leading-[1.7] max-w-[62ch] [&_strong]:font-normal [&_strong]:text-[#171717] [&_b]:font-normal [&_b]:text-[#171717]" style={{ color: theme.muted }}>{children}</div>;
}
function Section({ id, n, title, principle, children }: { id: string; n: number; title: string; principle?: string; children: ReactNode }) {
  return (
    <section id={id} data-n={n} className="scroll-mt-6 px-5 sm:px-10 py-12 sm:py-16">
      {(() => { const l = toc.find((t) => t.id === id)?.label; return l && l !== title ? <p className="text-[14px] mb-2" style={{ color: theme.muted }}>{l}</p> : null; })()}
      <H2>{title}</H2>
      {principle && <p className="mt-3 text-[15px] leading-[1.7] max-w-[62ch]" style={{ color: theme.muted }}>{principle}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
function Cite({ children }: { children: ReactNode }) {
  return <span style={{ color: theme.muted }}>({children})</span>;
}
function Explored({ items }: { items: { state: "Dropped" | "Kept" | "Merged" | "Revised"; option: string; why: string }[] }) {
  return (
    <ul className="mt-10" style={{ borderTop: `1px solid ${theme.line}` }}>
      {items.map((it) => (
        <li key={it.option} className="grid gap-1 sm:grid-cols-[90px_240px_1fr] sm:gap-6 py-4 text-[14px] leading-[1.6]" style={{ borderBottom: `1px solid ${theme.line}` }}>
          <span className="font-semibold" style={{ color: it.state !== "Dropped" ? theme.ink : theme.muted, textDecoration: it.state === "Dropped" ? "line-through" : "none", textDecorationColor: C.moss }}>{it.state}</span>
          <span className="font-semibold">{it.option}</span>
          <span style={{ color: theme.muted }}>{it.why}</span>
        </li>
      ))}
    </ul>
  );
}
function Annotated({ screen, notes, tone = "dusk" }: { screen: ScreenDef; notes: { n: number; title: string; body: ReactNode }[]; tone?: GrainTone }) {
  return (
    <div className="grid items-start gap-10 md:grid-cols-[minmax(0,400px)_1fr] md:gap-14">
      {/* The screen sits on a grain field, the whole phone in frame */}
      <Grain tone={tone} className="px-6 py-10">
        <div className="mx-auto w-full max-w-[300px]"><Phone tone={screen.tone} bg={screen.bg}><screen.Component /></Phone></div>
      </Grain>
      <ol className="space-y-6 md:pt-6">
        {notes.map((n) => (
          <li key={n.n} className="grid grid-cols-[32px_1fr] gap-2">
            <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full text-[12px] font-bold" style={{ background: C.ink, color: "#fff" }}>{n.n}</span>
            <div>
              <p className="text-[16px] font-semibold">{n.title}</p>
              <p className="mt-1 text-[14px] leading-[1.65] max-w-[54ch]" style={{ color: theme.muted }}>{n.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
function Quote({ q, who }: { q: string; who: string }) {
  return (
    <figure className="py-5" style={{ borderTop: `1px solid ${theme.line}` }}>
      <blockquote className="text-[20px] leading-[1.4]" style={{ fontFamily: SERIF }}>&ldquo;{q}&rdquo;</blockquote>
      <figcaption className="mt-2 text-[12px]" style={{ color: theme.muted }}>{who}</figcaption>
    </figure>
  );
}
function Chart({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-14">
      <p className="text-[17px] font-semibold mb-6 max-w-[60ch]">{title}</p>
      {children}
    </div>
  );
}

export default function LastThingsCaseStudy() {
  return (
    <main className={caseStudyFonts}>
      {/* This page is dense and interactive, so it uses the real system cursor instead of the site's custom dot */}
      <style>{`
        body, body *, body *::before, body *::after { cursor: auto !important; }
        body :is(a, button, summary, label, select, [role="button"], [role="tab"]):not(:disabled),
        body :is(a, button, summary, label, select, [role="button"], [role="tab"]):not(:disabled) * { cursor: pointer !important; }
        body main input:not([type="checkbox"]):not([type="radio"]), body main textarea { cursor: text !important; }
        body .magnetic-cursor-el { display: none !important; }
      `}</style>
      <div style={{ background: "#fff", color: theme.ink }}>
      <div className="mx-auto max-w-[1040px]">
        <LastThingsHero meta={[
          ["Role", "UX researcher\nProduct designer\nSole, end to end"],
          ["Timeline", "4 weeks\n24 Nov to 18 Dec 2026"],
          ["Tools", "Figma\nMobbin\nClaude\nClaude Code"],
          ["Methods", "Review of 60 sources\nAudit of 6 banks\nHeuristic evaluation"],
          ["Output", `${allScreens.length} iOS screens\nA working prototype\nA test plan`],
        ]} />

        <section id="overview" className="scroll-mt-6 px-5 sm:px-10 pt-16 pb-12 sm:pt-24 sm:pb-16">
          <p className="text-[14px] mb-2" style={{ color: theme.muted }}>The brief</p>
          <H2>The bank&rsquo;s side of a death: what a banking app could do for the person left to sort out their money.</H2>
          <div className="mt-3"><Body>
            <p>
              When someone dies in the UK, a relative has to <strong style={{ color: theme.ink }}>find their accounts, tell each bank, stop the payments still going out, pay for the funeral, apply for probate</strong>{" "}and share out what&rsquo;s left. They do it while grieving, often at night, usually for the first time. The person who died might be a parent, a husband, a sister or a son, and that changes both the words that are right and who the law lets act. The legal steps here follow England and Wales. Scotland has its own process, confirmation, and Northern Ireland has its own probate office.
            </p>
            <p>
              Last Things is a concept for any UK bank or building society, from &ldquo;tell us about a death&rdquo; to the grant of probate, in <strong style={{ color: theme.ink }}>{allScreens.length} screens and a working prototype</strong>. Instead of interviewing bereaved people for a concept, I reviewed 60 published sources, audited six UK banks, mapped the journey and the service behind it, then designed, evaluated and fixed the result.
            </p>
          </Body></div>
          <div className="mt-10">
            <BriefCard kicker="THE BRIEF" art={<Letters />}>
              Give someone enough control of a dead person&rsquo;s money to act, without letting a fraudster do the same.
            </BriefCard>
          </div>
          <p className="mt-10 text-[15px] leading-[1.7] max-w-[62ch]" style={{ color: theme.muted }}>
            It happens <strong className="font-normal" style={{ color: theme.ink }}>hundreds of thousands of times a year</strong>, and the banks are where it most often <strong className="font-normal" style={{ color: theme.ink }}>stalls</strong>.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <FactTile icon={<Users size={19} strokeWidth={1.8} />} value="About 571,000" label="deaths registered in England and Wales in 2025" />
            <FactTile icon={<Hourglass size={19} strokeWidth={1.8} />} value="4 in 10" label="executors wait over 3 months for a bank to settle" />
            <FactTile icon={<FileStack size={19} strokeWidth={1.8} />} value="1 in 5" label="executors find dealing with banks difficult" />
          </div>
          <p className="mt-3 text-[12px]" style={{ color: theme.muted }}>Deaths: ONS, registrations in England and Wales, 2025. Banks: Which?, 2025, n = 807.</p>
        </section>

        <section id="decisions" className="scroll-mt-6 px-5 sm:px-10 py-12 sm:py-16">
          <p className="text-[14px] mb-2" style={{ color: theme.muted }}>The short version</p>
          <H2>Three decisions that shaped it</H2>
          <div className="mt-10 grid gap-x-5 gap-y-12 md:grid-cols-3">
            {([
              ["lt-payments", "dusk", "Freeze first, then choose", "All six banks I audited say they cancel every Direct Debit once they're told, whatever it pays for. Here nothing leaves the account, and the family decides what stops.", "list"],
              ["lt-verify", "clay", "Ask for proof only when money can move", "Light checks to freeze cards and see the accounts. The certificate and ID before anything is paid.", "role"],
              ["lt-relation", "sage", "Ask who died", "My first version said “sorry about your dad” to everyone. Now the answer sets the words, and who the law lets apply.", "reflect"],
            ] as [string, GrainTone, string, string, string][]).map(([id, tone, t, b, to], i) => {
              const s = S(id);
              return (
                <div key={id}>
                  <Grain tone={tone} className="px-6 py-8"><div className="mx-auto w-full max-w-[250px]"><Phone tone={s.tone} bg={s.bg}><s.Component /></Phone></div></Grain>
                  <h3 className="mt-5 text-[17px] font-semibold leading-[1.35]"><span className="mr-2 tabular-nums font-normal" style={{ color: theme.muted }}>{i + 1}</span>{t}</h3>
                  <p className="mt-2 text-[15px] leading-[1.65]" style={{ color: theme.muted }}>{b}</p>
                  <a href={`#${to}`} aria-label={`Why: ${t}`} className="mt-1 inline-flex min-h-[44px] items-center text-[14px] underline decoration-dotted underline-offset-4" style={{ color: theme.ink }}>Why</a>
                </div>
              );
            })}
          </div>
        </section>

        <section id="prototype" className="scroll-mt-6 px-5 sm:px-10 py-12 sm:py-16">
          <Kicker theme={theme}>Try it</Kicker>
          <H2>The whole journey, clickable</H2>
          <p className="mt-3 text-[15px] leading-[1.7] max-w-[62ch]" style={{ color: theme.muted }}>
            It hasn&rsquo;t been tested with bereaved people yet. <a href="#next" className="underline decoration-dotted underline-offset-4" style={{ color: theme.ink }}>Here&rsquo;s how I&rsquo;d do it</a>.
          </p>
          <div className="mt-12"><Prototype /></div>
        </section>

        <Section id="process" n={1} title="How I worked" principle="A double diamond, with desk research in place of interviews. Every artefact below comes from published evidence, the design itself or, where I say so, my own judgement.">
          <ProcessStrip />
          <p className="mt-10 text-[15px] leading-[1.7] max-w-[62ch]" style={{ color: theme.muted }}>
            <strong className="font-normal" style={{ color: theme.ink }}>Where AI came in.</strong>{" "}I used Claude and Claude Code to help find and check sources, build the screens and prototype in code, and review the page for mistakes. I set the direction and decided what to keep, change or drop.
          </p>
        </Section>

        <Section id="problem" n={2} title="The problem isn't grief. It's paperwork on top of grief." principle="Around 571,000 deaths were registered in England and Wales in 2025. Behind most of them is someone doing this work.">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Body>
              <p>
                The person who knows the account best can&rsquo;t log in or consent. The person left behind needs just enough access to act, while the bank has to keep fraudsters out of an account that, for a few weeks, nobody is watching. And the rules change twice: once when the bank sees the death certificate, and again at probate.
              </p>
              <p>
                It goes wrong in predictable ways. Around four in ten executors wait more than three months for a bank to settle, and one in five find it difficult <Cite>Which?, 2025, n = 807</Cite>. People describe sending the same documents to different parts of one bank and being asked for ID again and again <Cite>Towers, Reed &amp; Balazs, 2023</Cite>.
              </p>
            </Body>
            <div>
              <Quote q="There isn't anyone here who does bereavement today. Come back tomorrow." who="What one bank told a customer. FCA FG21/1, poor-practice case study, 2021" />
              <Quote q="So, yes, it's an endurance exercise." who="Participant on sending ID to different parts of one bank. Towers, Reed & Balazs, 2023" />
            </div>
          </div>
          <Chart title="Out of every 100 bereaved people dealing with the admin">
            <LoadDots />
          </Chart>
        </Section>

        <Section id="method" n={3} title="Research questions and method" principle="No interviews: this is a sensitive group and a concept project. So I treated the published research as my participants, and was strict about what counted.">
          <div className="mb-14"><Questions /></div>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Body>
              <p>
                I ran a narrative, thematic review across HCI, psychology, public administration, behavioural economics, UK regulation and charity research. Searches combined terms like <em>thanatosensitive</em>, <em>digital legacy</em>, <em>sadmin</em>, <em>executor AND bank</em>, <em>administrative burden</em>, <em>sludge</em> and <em>Consumer Duty AND friction</em>.
              </p>
              <p>
                Every source with a DOI was checked against the Crossref API. Psychology findings are taken from their abstracts, not from secondary summaries. Thirteen key documents were read in full or in the relevant sections, including the FCA&rsquo;s vulnerability guidance, the Marie Curie &ldquo;sadmin&rdquo; briefing and the latest probate statistics.
              </p>
            </Body>
            <div>
              <p className="text-[15px] font-semibold">What I left out, and why</p>
              <ul className="mt-3 space-y-3 text-[14px] leading-[1.6]" style={{ color: theme.muted }}>
                <li>A widely quoted figure on fraud using dead people&rsquo;s identities. I couldn&rsquo;t trace it to a current primary source, so it isn&rsquo;t used.</li>
                <li>A paper I&rsquo;d been pointed to that I couldn&rsquo;t find. The nearest verified work is cited instead.</li>
                <li>Survey panels (Which?, charity polls) are not random samples of all bereaved people. They&rsquo;re reported with their sample sizes and treated as indicative.</li>
                <li>One reviewer, one session with Claude helping to search, no second screener. This is a map of the field, not a census.</li>
              </ul>
            </div>
          </div>
          <Chart title="From 120 records to 60 sources">
            <SourceFlow />
          </Chart>
        </Section>

        <Section id="literature" n={4} title="What the literature says, and where it goes quiet" principle="HCI has studied death for well over fifteen years, mostly as memory and data. I found no peer-reviewed HCI study of the money.">
          <Body>
            <p>
              I coded each source into themes, then asked of each theme: what does it agree on, where does it disagree, and what single design rule follows? Seven themes came out. The most useful finding was a gap: I found no peer-reviewed HCI study of closing a bank account after a death. The people who document that work are sociologists, regulators and charities.
            </p>
          </Body>
          <Chart title="Affinity map: 28 findings, coded into seven themes">
            <AffinityMap />
          </Chart>
          <Chart title="Where the evidence for each theme comes from">
            <EvidenceByTheme />
          </Chart>
          <div className="mt-14" style={{ borderTop: `1px solid ${theme.line}` }}>
            {[
              ["Death in HCI", "The survivor is a steward acting for others, with duties, not just an heir (Brubaker et al., 2014).", "Ask for the person's role first. Each role gets its own permissions."],
              ["Grief and attention", "Studies of older adults found little link between ordinary grief and cognitive test scores once mood was accounted for (Ward et al., 2007; Saavedra Pérez et al., 2015). People move back and forth between grieving and tasks (Stroebe & Schut, 1999).", "Design for interruption, not incapacity: one decision per screen, everything saved, a clear place to pick up."],
              ["Burden and sludge", "Learning, compliance and psychological costs (Moynihan et al., 2015). The FCA tells firms to justify every added step (FG22/5, 9.21).", "Say everything you'll need up front. Take each document once and share it across the bank."],
              ["Regulated vulnerability", "Bereavement is a named driver of vulnerability; customers “should not have to repeat information” (FCA FG21/1, 4.60).", "Pay the funeral director from the frozen account. A named specialist who already knows the case."],
              ["Fraud and checks", "Close others often know or share older adults' banking logins, in Canada (Latulipe et al., 2022) and the UK (Barber et al., 2025). Friction should protect, not punish.", "Tiered checks: light to freeze and see, strong to move money, each with a one-line reason. A real helper role."],
              ["Care and calm", "Safety, choice and control (OHID, 2022; Chen et al., 2022). Calm technology sits at the edge of attention (Weiser & Brown, 1997).", "No celebrations, and no progress bar once you're past the first five questions. Reminders the user schedules. The user chooses how the person is named."],
              ["A cross-organisation service", "Probate, Tell Us Once, other banks and the funeral director all overlap (Shostack, 1984; Bitner et al., 2008). 59% haven't heard of Tell Us Once, the free government service that tells the council, pensions and HMRC in one go.", "Show who's doing what, including the parts the bank doesn't own."],
            ].map(([t, says, rule], i) => (
              <div key={t} className="grid gap-2 py-5 sm:grid-cols-[40px_200px_1fr_1fr] sm:gap-6 text-[14px] leading-[1.6]" style={{ borderBottom: `1px solid ${theme.line}` }}>
                <span className="tabular-nums" style={{ color: theme.muted }}>{i + 1}</span>
                <span className="font-semibold">{t}</span>
                <span style={{ color: theme.muted }}>{says}</span>
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="banks" n={5} title="What banks do today" principle="Before designing, I checked what's already there. The basics are solved. What's missing is much of what the literature says matters most.">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Body>
              <p>
                I read the public bereavement pages of six UK high-street banks and building societies and scored each against twelve criteria drawn from the literature review: FCA guidance, the industry&rsquo;s Bereavement Principles and the burdens people report.
              </p>
              <p>
                All six let you start online without the certificate, use the Death Notification Service, have a dedicated team and will pay the funeral director. Those are the basics, and on their public pages all six cover them.
              </p>
            </Body>
            <Body>
              <p>
                The gaps are the learning costs. Four of six don&rsquo;t list every document up front. Two give no probate threshold at all. Only two give timings for each step, and only three say what an executor can do that a family member can&rsquo;t. Notifying one brand doesn&rsquo;t always reach its sister brands, and only one mentions a dedicated adviser.
              </p>
              <p className="font-semibold" style={{ opacity: 1 }}>So Last Things doesn&rsquo;t compete on the floor. It competes on the gaps: everything up front, roles made explicit, a date on every wait, and a person one tap from home.</p>
            </Body>
          </div>
          <Chart title="Six banks against twelve criteria, weakest criteria first">
            <BankAudit />
          </Chart>
        </Section>

        <Section id="persona" n={6} title="Who it's for" principle="One person does most of the work, but she's never alone in it. So the design has a primary user and three roles around her.">
          <Persona />
        </Section>

        <Section id="journey" n={7} title="The journey today" principle="Six stages and, on average, 6.4 organisations. For more than a quarter of people, closing the accounts takes seven months or more. The worst moments are the ones that involve the bank.">
          <JourneyMap />
        </Section>

        <Section id="insights" n={8} title="From insights to principles" principle="Each insight became a question, and each question became a rule the screens had to follow.">
          <Insights />
        </Section>

        <Section id="blueprint" n={9} title="The service behind the screens" principle="A bank can only fix its own part. The blueprint shows which part that is, and where the backstage has to change for the screens to tell the truth.">
          <Blueprint />
        </Section>

        <Section id="structure" n={10} title="Flow and structure" principle="One spine, from telling the bank to probate, and no dead ends.">
          <UserFlow />
          <div className="mt-16"><p className="mb-6 text-[17px] font-semibold">Information architecture</p><IATree /></div>
        </Section>

        <Section id="iterations" n={11} title="From wireframe to screen" principle="The first wireframes looked like a normal banking app. Each change below came from a specific finding.">
          <Iterations />
        </Section>

        <Section id="direction" n={12} title="Finding the look: learn from the best apps, not from banks" principle="Most banking apps are a dated reference point. I studied the apps people praise for craft, then designed against what they do.">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Body>
              <p>
                I went through about 200 screens from 32 apps on Mobbin, including Apple Health, Wallet and Fitness, Things 3, Airbnb, Uber, Oura, Nike Run Club, Linear, Phantom and Apple Design Award winners like Gentler Streak. I wrote down 38 measurable rules, then built three directions from them.
              </p>
              <p>
                The rules that shaped Last Things most: one dominant element per screen; anything that happens in order hangs on one line; every waiting state says when it ends; and before anything that can&rsquo;t be undone, show the money.
              </p>
              <p>
                My first build followed one more rule, group with space and never with boxes, and it came out as tidy lists that all looked alike. A second pass added paper textures and a rubber stamp, and that read as decoration. A third leaned on one money app&rsquo;s look, and it could have been any money app. So I studied real products frame by frame, and wrote down one system: every sheet says what you&rsquo;re doing back to you (&ldquo;You are paying&rdquo;), and an error is a quiet row, not a red banner.
              </p>
              <p>
                It was calm, and it was lifeless: thin type in outlined boxes. The last pass came from watching how good apps move. Fuse lets colour pour in from the edge of the screen and opens only the step you&rsquo;re on. Timeleft gives each kind of event its own colour. Stoic keeps a card blank until it reaches the middle. Muse hides a code until you scratch it. I kept the reasons and changed the uses: here the colour tells you which job you&rsquo;re in, and the thing you rub clear is the cause of death. The research decisions underneath didn&rsquo;t change.
              </p>
            </Body>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5 text-[14px] leading-[1.55]">
              {[
                ["Type", "Hanken Grotesk. Bold for the question and the money, with the pence stepped back so the pounds read first."],
                ["Colour", "One hue per job: certificate orange, payments blue, funeral rose, probate teal. The person who died has their own. Text stays ink on all of them."],
                ["Shape", "White page, few boxes. The question sits high in the colour; the answers sit low, by the thumb. Only the sheet you act on goes dark."],
              ].map(([k, v]) => (
                <div key={k}><p className="font-semibold">{k}</p><p className="mt-1" style={{ color: theme.muted }}>{v}</p></div>
              ))}
            </div>
          </div>
          <Explored items={[
            { state: "Dropped", option: "Night Shift: dark, one warm light", why: "Right for 2am, but it read as a crypto wallet in daylight. Kept as the dark mode instead." },
            { state: "Revised", option: "The Ledger: paper, serif, one strike", why: "Specific, but in use every screen read as the same list. The strike-through stayed for stopped payments." },
            { state: "Revised", option: "Light type in hairline cards", why: "Learned from a wallet app's sheets. Calm, but every screen looked the same and nothing answered your hand. The \u201cYou are\u2026\u201d sheets stayed." },
            { state: "Kept", option: "Colour by job, and money you can move", why: "Each job has its own hue, and payments are pulled off the account by hand. You can tell where you are before reading a word." },
            { state: "Kept", option: "A mark with one line for every year they lived", why: "It makes the home screen theirs without a photo, because grief-related words slowed people with complicated grief (O'Connor & Arizmendi, 2014) and a face may do the same. The name sets its shape, every tenth year stands taller, and it never fills up or counts down, so it can't be read as progress." },
            { state: "Dropped", option: "A progress bar and “60% complete”", why: "Turns a death into a task to win. Replaced by “That's enough for today” and a list of what's done. One had crept back onto the home screen, so I took it out again. The five setup steps keep a small one, because they're short and they end." },
          ]} />
        </Section>

        <Section id="role" n={13} title="Start with who you are, not with a form" principle="What you can do depends on your role and on what you've proved. So the app says both, before it asks for anything.">
          <Shots items={[
            { screen: S("lt-welcome"), caption: "The four jobs we take on, then what you'll need. You start with a name, birthday and address." },
            { screen: S("lt-relation"), caption: "Who died is asked, never assumed. Turn the word and the sentence closes up around it." },
            { screen: S("lt-role"), caption: "Four roles. The one you pick opens and says what it lets you do. Theme 1." },
            { screen: S("lt-naming"), caption: "“Dad”, “Peter” or a full name. The names offered depend on who died. Letters to companies always use the legal name." },
            { screen: S("lt-verify"), caption: "Three tiers of checks. Each says what it unlocks, and the screen says why we ask." },
          ]} />
          <div className="mt-20">
            <h3 className="max-w-[26ch] text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.25] tracking-[-0.02em]">The same screens, when it isn&rsquo;t a parent</h3>
            <div className="mt-3"><Body><p>My first version assumed everyone was sorting out a parent&rsquo;s money. It doesn&rsquo;t hold: a son of 24 may well have no will, and without a will, an unmarried partner can&rsquo;t apply at all. So the relationship now sets <strong style={{ color: theme.ink }}>the words, the names offered, the law that applies and the year mark</strong>. Nothing else is redrawn.</p></Body></div>
          </div>
          <div className="mt-10">
            <Shots items={[
              { screen: S("lt-home-sister"), caption: "A sister, 41. Fewer lines, so more space between them. Touch the mark to see a year." },
              { screen: S("lt-role-son"), caption: "A son, 24, with no will. The screen says who can apply before anyone fills in a form." },
              { screen: S("lt-probate-son"), caption: "With no will it's letters of administration, not a grant of probate. The steps and the terms follow." },
              { screen: S("lt-chat-husband"), caption: "A husband. The assistant opens with the right words." },
              { screen: S("lt-home-nan"), caption: "A nan, 85. Eight and a half decades." },
            ]} />
          </div>
          <div className="mt-16">
            <Annotated screen={S("lt-verify")} notes={[
              { n: 1, title: "Light checks to see, strong checks to move money", body: "Freezing cards and seeing accounts can't move a penny, so your details are enough. Moving money needs the certificate and your ID. This is proportionate verification (theme 5), made visible." },
              { n: 2, title: "The screen says why it asks", body: <>&ldquo;We ask for more only when money can move. It protects his estate, and you.&rdquo; The FCA expects firms to justify added steps (FG22/5, 9.21); here the justification is on the screen.</> },
              { n: 3, title: "A way out on every request", body: "“Not yet” goes straight to his accounts with what you can already do. Nothing is lost by not having a document." },
            ]} />
          </div>
        </Section>

        <Section id="list" n={14} title="The bank writes the to-do list" principle="The hardest part is knowing what to cancel. The bank already knows: it's in twelve months of his statements.">
          <Body>
            <p>
              People had to contact 6.4 organisations on average, and a quarter had to tell ten or more <Cite>Marie Curie, 2024</Cite>. Most of those organisations are in the dead person&rsquo;s bank statements. So the bank builds the list, then sorts it by who can act: what the bank can stop, what it will tell the company about, what Tell Us Once (the government’s one-call service for councils, pensions and tax) already covers, and what needs a word with family first.
            </p>
            <p>
              Today, all six banks I audited say they cancel Direct Debits and standing orders once they&rsquo;re told, whatever they pay for. Last Things proposes a change: freeze first, then let the person see each payment and decide. One bank says it&rsquo;s legally obliged to cancel, so a real version would need that checked with lawyers first.
            </p>
          </Body>
          <Chart title="How the list is built from Peter's last 12 months">
            <PaymentMap />
          </Chart>
          <div className="mt-16">
            <Shots items={[
              { screen: S("lt-payments"), caption: "One number: what's still going out each month. Grouped by what the bank can do." },
              { screen: S("lt-stop"), caption: "Before stopping: the amount, the date it won't be taken, and what this won't do." },
              { screen: S("lt-stop-done"), caption: "The same sheet becomes the result. No pop-up, no confetti." },
              { screen: S("lt-pull"), caption: "Everything still leaving is one body. Pull a payment off and it stretches, snaps, and the total falls. Tapping works too." },
              { screen: S("lt-payments-after"), caption: "Stopped payments are struck through and move down. The total counts down." },
            ]} />
          </div>
          <div className="mt-16">
            <Annotated tone="clay" screen={S("lt-stop")} notes={[
              { n: 1, title: "Show what won't change", body: "Stopping Sky's Direct Debit doesn't close the Sky account. The sheet says so, and says the bank will send Sky a notice of death. People fear the wrong thing happening more than nothing happening." },
              { n: 2, title: "Undo for 14 days", body: "A grieving person will sometimes tap the wrong row. Reversible by default; the irreversible steps (paying money out) get their own screen." },
              { n: 3, title: "The strike", body: "Confirming strikes through the amount, marks the row “Stopped” with a green tick, and moves it to the bottom of its group. The monthly total counts down." },
            ]} />
          </div>
        </Section>

        <Section id="once" n={15} title="Send it once" principle={"“Consumers should not have to repeat information.” FCA FG21/1, para 4.60"}>
          <div>
            <Body>
              <p>
                40% of people sent at least five copies of the death certificate to different organisations <Cite>Marie Curie, 2024</Cite>. In the app, the certificate gets one detail screen: what was read from it, that it was checked against the register, and every team that can now see it. You never send it again.
              </p>
              <p>
                When the photo can&rsquo;t be read, the screen says exactly which field failed, keeps everything else, and gives three ways forward, including posting it.
              </p>
            </Body>
            <div className="mt-10">
              <Shots items={[
                { screen: S("lt-cert"), caption: "Filed once: who can see it, and nothing to send again or post back." },
                { screen: S("lt-cert-error"), caption: "When it can't be read: the field that failed, everything else kept, three ways forward." },
              ]} />
            </div>
          </div>
        </Section>

        <Section id="money" n={16} title="Show the money before the button" principle="Every bank I audited will pay the funeral director from a frozen account, but each has its own rules: phone only, a printed form, no refunds of bills already paid.">
          <Annotated tone="sage" screen={S("lt-funeral-review")} notes={[
            { n: 1, title: "Where it comes from and where it goes", body: "The amount, the account it leaves, the funeral director it goes to, and what's left after. The name is checked with their bank first. Paying the director straight from the account is what the industry's Bereavement Principles allow." },
            { n: 2, title: "Answer the question they're afraid to ask", body: "“Probate: Not needed”, and why: banks let funeral bills come out first, because the funeral can't wait." },
            { n: 3, title: "Hold to pay", body: "This can't be undone, so it takes a press and hold, not a tap. The way out is “Later”." },
          ]} />
        </Section>

        <Section id="waits" n={17} title="Every wait gets a number" principle={"\u201CConstantly chasing things up because they didn't happen in the time frame given.\u201D A respondent quoted by Marie Curie, 2024"}>
          <Body>
            <p>
              The probate step gives two numbers because the data has two shapes. The average grant takes about 5 weeks, but that hides a split: about 2 weeks if nothing goes wrong, about 14 if the case is stopped, for example by a dispute, a problem with the will or a request for more information. With no will, letters of administration took about 10. Many banks release smaller balances without a grant, often up to about £50,000, so Peter&rsquo;s sample accounts add up to more than that.
            </p>
          </Body>
          <Chart title="Weeks from probate application to grant">
            <ProbateWeeks />
          </Chart>
          <div className="mt-16">
            <Shots items={[
              { screen: S("lt-probate"), caption: "Drag the weeks forward to see what the grant changes." },
              { screen: S("lt-who"), caption: "Who does what, including the parts the bank doesn't own." },
              { screen: S("lt-home"), caption: "Day one: what's next, with a date." },
              { screen: S("lt-home-after"), caption: "Two weeks on: what's done, and what's still waiting." },
            ]} />
          </div>
        </Section>

        <Section id="person" n={18} title="A person, and permission to stop" principle="The research says people move between grieving and doing. The app should let them leave without losing their place.">
          <Shots items={[
            { screen: S("lt-chat"), caption: "An AI assistant that already knows the case, answers in plain words, can't move money, and hands over to a person in one tap." },
            { screen: S("lt-helper"), caption: "A helper role, so family members stop sharing passwords. Only the person in charge of the estate can move money." },
            { screen: S("lt-pause"), caption: "“That's enough for today.” What's done, where you'll start, and a reminder you choose." },
            { screen: S("lt-home-night"), caption: "Dark mode, because a lot of this happens late at night." },
          ]} />
        </Section>

        <Section id="evaluate" n={19} title="Evaluating it without users" principle="I couldn't test with bereaved people, so I evaluated the design four ways and fixed most of what I found. The colour fields and pull-off payments came later; their contrast has been checked, but the other checks haven't been repeated on them.">
          <Chart title="Heuristic evaluation">
            <Heuristics />
          </Chart>
          <Chart title="Cognitive walkthrough: stop the Sky Direct Debit, first time">
            <Walkthrough />
          </Chart>
          <Chart title="Reading ease of every screen">
            <Readability />
          </Chart>
          <Chart title="Accessibility">
            <Access />
          </Chart>
        </Section>

        <section id="next" className="scroll-mt-6 px-5 sm:px-10 py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Kicker theme={theme}>Testing with people</Kicker>
              <H2>The gaps in the literature are my hypotheses</H2>
              <p className="mt-6 text-[14px] leading-[1.65] max-w-[46ch]" style={{ color: theme.muted }}>
                Testing with bereaved people needs care: recruitment through bereavement charities, an opt-out at every step, no sessions in the first weeks after a death, and support details at the end. Nothing here has been tested yet. The numbers below are targets I&rsquo;d test against, not results.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                {[["Under 5 min", "to stop a payment, first time"], ["1", "upload of the death certificate"], ["0", "times asked to repeat information"], ["< 3 months", "to settle a simple estate"]].map(([v, l]) => (
                  <div key={l}><p className="text-[28px] tracking-[-0.03em] tabular-nums">{v}</p><p className="text-[13px]" style={{ color: theme.muted }}>{l}</p></div>
                ))}
              </div>
            </div>
            <ol style={{ borderTop: `1px solid ${theme.line}` }}>
              {[
                ["Role-based stewardship works for money, not just profiles.", "Card sort and comprehension test of the four roles with executors and next of kin. Do people pick the right one?"],
                ["A list built from statements finds what people would have missed.", "Compare it against what participants remember of the person's regular payments."],
                ["Tiered checks feel fair rather than suspicious.", "Show the tier screen and the alternative (everything up front); measure trust and perceived burden."],
                ["“That's enough for today” helps people come back.", "Diary study over a month: how many come back, and where do they pick up?"],
                ["Naming control lowers distress without hiding what matters.", "Ask participants to choose, then check that letters and legal steps still read clearly."],
              ].map(([h, t], i) => (
                <li key={i} className="grid grid-cols-[28px_1fr] gap-2 py-4" style={{ borderBottom: `1px solid ${theme.line}` }}>
                  <span className="text-[13px] tabular-nums pt-[2px]" style={{ color: theme.muted }}>H{i + 1}</span>
                  <div>
                    <p className="text-[15px] font-semibold leading-[1.45]">{h}</p>
                    <p className="mt-1 text-[14px] leading-[1.6]" style={{ color: theme.muted }}>{t}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Chart title="Usability test plan">
            <TestPlan />
          </Chart>
        </section>

        <Section id="reflect" n={20} title="What I learned" principle="Desk research can tell you what's broken and why. It can't tell you whether your fix feels right to someone who has just lost someone.">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Body>
              <p>
                <strong>The audit changed the brief.</strong>{" "}I expected banks to be failing the basics. They aren&rsquo;t: on their public pages, every one covers them. The opportunity moved from &ldquo;make it possible&rdquo; to &ldquo;make it knowable&rdquo;: what you&rsquo;ll need, how long, and who you are in this.
              </p>
              <p>
                <strong>I designed for one person and called it everyone.</strong>{" "}Tolu&rsquo;s dad was my example for so long that the assistant said &ldquo;sorry about your dad&rdquo; to whoever opened it. Asking who died fixed the words, and then showed me a bigger gap: the legal route changes too.
              </p>
              <p>
                <strong>Evaluating my own work found real bugs.</strong>{" "}The walkthrough caught a stopped payment offering to stop itself again, and the heuristic pass caught an Undo that didn&rsquo;t undo. Both are fixed. What&rsquo;s left untested is listed in the accessibility checks: Dynamic Type and VoiceOver need a real device.
              </p>
            </Body>
            <Body>
              <p>
                <strong>What I&rsquo;d do differently.</strong>{" "}Interview bank bereavement-team staff: they&rsquo;re not a vulnerable group, and they know the backstage the blueprint guesses at. Get a second reviewer to screen sources. And test the phone route with the same case record, because the people least able to use an app often carry the most admin.
              </p>
            </Body>
          </div>
        </Section>

        <section id="screens" className="scroll-mt-6 px-5 sm:px-10 py-12 sm:py-16">
          <Kicker theme={theme}>Every screen</Kicker>
          <H2>{allScreens.length} screens. Scroll sideways.</H2>
          <div className="mt-12">
            <Shots items={allScreens.map((s) => ({ screen: s, caption: s.title }))} />
          </div>
        </section>

        <section id="sources" className="scroll-mt-6 px-5 sm:px-10 py-12 sm:py-16">
          <Kicker theme={theme}>Sources</Kicker>
          <H2>Selected references</H2>
          <p className="mt-4 text-[14px]" style={{ color: theme.muted }}>Thirty-one of the 60. APA 7th edition.</p>
          <ul className="mt-8 grid gap-x-10 gap-y-3 text-[13px] leading-[1.55] lg:grid-cols-2" style={{ color: theme.ink }}>
            {[
              "Barber, P., Soubutts, E., Knowles, B., & Singh, A. (2025). Beyond the \"unofficial proxy\": Navigating technology support for older adults' banking activities with close others. In Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (pp. 1–16). ACM.",
              "Bitner, M. J., Ostrom, A. L., & Morgan, F. N. (2008). Service blueprinting: A practical technique for service innovation. California Management Review, 50(3), 66–94.",
              "British Bankers' Association. (2016). Bereavement principles [Industry code; reported in \"New banking code will ease the burden of grieving families\"]. The Gazette.",
              "Brubaker, J. R., Dombrowski, L. S., Gilbert, A. M., Kusumakaulika, N., & Hayes, G. R. (2014). Stewarding a legacy: Responsibilities and relationships in the management of post-mortem data. In Proceedings of the SIGCHI Conference on Human Factors in Computing Systems (pp. 4157–4166). ACM.",
              "Chen, J. X., McDonald, A., Zou, Y., Tseng, E., Roundy, K. A., Tamersoy, A., Schaub, F., Ristenpart, T., & Dell, N. (2022). Trauma-informed computing: Towards safer technology experiences for all. In Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems (pp. 1–20). ACM.",
              "Cifas. (2020, May 7). Cifas weekly coronavirus scam update: Callous fraudsters prey on bereaved families.",
              "Cifas. (2025, August 5). AI fuels surge in identity fraud, as people sell their personal information: Fraudscape six-month report.",
              "Doyle, D. T., & Brubaker, J. R. (2023). Digital legacy: A systematic literature review. Proceedings of the ACM on Human-Computer Interaction, 7(CSCW2), 1–26.",
              "Financial Conduct Authority. (2021). Guidance for firms on the fair treatment of vulnerable customers (FG21/1).",
              "Financial Conduct Authority. (2022). Final non-Handbook guidance for firms on the Consumer Duty (FG22/5).",
              "Financial Conduct Authority. (2025). Retail banks' treatment of customers in vulnerable circumstances multi-firm review: Good practice and areas for improvement.",
              "Gach, K. Z., & Brubaker, J. R. (2021). Getting your Facebook affairs in order: User expectations in post-mortem profile management. Proceedings of the ACM on Human-Computer Interaction, 5(CSCW1), 1–29.",
              "Getty, E., Cobb, J., Gabeler, M., Nelson, C., Weng, E., & Hancock, J. (2011). I said your name in an empty room: Grieving and continuing bonds on Facebook. In Proceedings of the SIGCHI Conference on Human Factors in Computing Systems (pp. 997–1000). ACM.",
              "Latulipe, C., Dsouza, R., & Cumbers, M. (2022). Unofficial proxies: How close others help older adults with banking. In Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems (pp. 1–13). ACM.",
              "Lundorff, M., Holmgren, H., Zachariae, R., Farver-Vestergaard, I., & O'Connor, M. (2017). Prevalence of prolonged grief disorder in adult bereavement: A systematic review and meta-analysis. Journal of Affective Disorders, 212, 138–149.",
              "Marie Curie. (2024). Making \"sadmin\" simple: Policy briefing.",
              "Massimi, M., & Charise, A. (2009). Dying, death, and mortality: Towards thanatosensitivity in HCI. In CHI '09 Extended Abstracts on Human Factors in Computing Systems (pp. 2459–2468). ACM.",
              "Ministry of Justice. (2026, September 24). Family Court Statistics Quarterly: April to June 2026. GOV.UK.",
              "Moynihan, D., Herd, P., & Harvey, H. (2015). Administrative burden: Learning, psychological, and compliance costs in citizen-state interactions. Journal of Public Administration Research and Theory, 25(1), 43–69.",
              "O'Connor, M.-F., & Arizmendi, B. J. (2014). Neuropsychological correlates of complicated grief in older spousally bereaved adults. The Journals of Gerontology, Series B: Psychological Sciences and Social Sciences, 69(1), 12–18.",
              "Office for Health Improvement and Disparities. (2022, November 2). Working definition of trauma-informed practice. GOV.UK.",
              "Office for National Statistics. (2026, May 27). Death registration summary statistics, England and Wales: 2025.",
              "Saavedra Pérez, H. C., Ikram, M. A., Direk, N., Prigerson, H. G., Freak-Poli, R., Verhaaren, B. F. J., Hofman, A., Vernooij, M., & Tiemeier, H. (2015). Cognition, structural brain changes and complicated grief: A population-based study. Psychological Medicine, 45(7), 1389–1399.",
              "Shostack, G. L. (1984). Designing services that deliver. Harvard Business Review, 62(1), 133–139.",
              "Stroebe, M., & Schut, H. (1999). The dual process model of coping with bereavement: Rationale and description. Death Studies, 23(3), 197–224.",
              "Sunstein, C. R. (2019). Sludge and ordeals. Duke Law Journal, 68(8), 1843–1883.",
              "Towers, L., Reed, K., & Balazs, A. (2023). \"It would be quite good if there was somewhere that just did everything\": Perspectives on death administration following a bereavement. Bereavement: Journal of Grief and Responses to Death, 2.",
              "UK Commission on Bereavement. (2022). Bereavement is everyone's business: Full report.",
              "Ward, L., Mathias, J. L., & Hitchings, S. E. (2007). Relationships between bereavement and cognitive functioning in older adults. Gerontology, 53(6), 362–372.",
              "Weiser, M., & Brown, J. S. (1997). The coming age of calm technology. In P. J. Denning & R. M. Metcalfe (Eds.), Beyond calculation: The next fifty years of computing (pp. 75–85). Springer.",
              "Which? (2025, August 7). Probate unpacked: Executors reveal the challenges they've faced when dealing with banks (H. Lanyon).",
            ].map((r) => <li key={r} className="pl-4 -indent-4">{r}</li>)}
          </ul>
        </section>

        <MoreWork theme={theme} items={[
          { title: "Sooner", sub: "Healthcare concept for people on hospital waiting lists: short-notice slots, check-ins that reach a nurse.", org: "Concept", year: "2026", href: "/projects/sooner" },
          { title: "Wearable Fall Detection", sub: "A wearable fall-detection system for elderly patients. 93% accuracy across 200 real-world tests.", org: "HCI thesis", year: "2024", href: "/hci/fall-detection" },
          { title: "SafePulse", sub: "Civic safety intelligence: verified incidents, KYC reporting and risk patterns across Nigeria.", org: "Web app", year: "2026", href: "/projects/safepulse" },
        ]} />
        <div className="px-5 sm:px-10 py-8 pb-24 text-[12px] leading-[1.6]" style={{ borderTop: `1px solid ${theme.line}`, color: theme.muted }}>
          Last Things is a design concept by Femi Jimoh for UK banks in general. It isn&rsquo;t affiliated with or endorsed by any bank and imitates no bank&rsquo;s branding. Company names, colours and marks in the sample payments are used only as realistic examples of what appears on a statement. Faces are stock photos from Unsplash. People, amounts and dates are made up. Statistics are cited to their published sources. Nothing here is legal or financial advice.
        </div>
      </div>
      </div>
      <Scrubber toc={toc} />
    </main>
  );
}
