import type { CSSProperties, ReactNode } from "react";
import {
  CalendarClock, ClipboardCheck, ListOrdered, ChartColumn, Search, ChevronDown, CalendarDays, MapPin, Clock,
  Phone, Check, Info, Smartphone, MessageSquareText, ArrowUp, ArrowRight, Send, ArrowUpToLine, NotebookPen,
  Users, ShieldCheck, SlidersHorizontal,
} from "lucide-react";
import type { ScreenDef } from "@/components/cs/types";
import { sooner } from "../tokens";

/* Staff-side web views (1280 × 800, rendered inside BrowserCanvas). Dense but calm: 13px UI text, hairlines, one accent. */

const C = sooner.color;
const SW = 1.75;
const NOW = "10:08";
const TODAY = "Wednesday 9 December 2026";

/* ── Shell ─────────────────────────────────────────────── */

type NavKey = "backfill" | "review" | "list" | "reports";

function Shell({ active, user, children, crumb }: { active: NavKey; user: { initials: string; name: string; role: string }; crumb: [string, string]; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex" style={{ background: C.surface, fontFamily: sooner.font.text, color: C.ink, fontSize: 13, lineHeight: "18px", letterSpacing: "-0.005em" }}>
      <Sidebar active={active} user={user} />
      <main className="flex flex-col min-w-0 flex-1 overflow-hidden" style={{ margin: "8px 8px 8px 0", background: C.card, borderRadius: 12, border: `1px solid ${C.line}` }}>
        <header className="flex items-center justify-between shrink-0" style={{ height: 48, padding: "0 20px", borderBottom: `1px solid ${C.line}` }}>
          <div className="flex items-center gap-[8px]" style={{ color: C.muted }}>
            <span>{crumb[0]}</span>
            <span style={{ color: C.faint }}>/</span>
            <span style={{ color: C.ink, fontWeight: 600 }}>{crumb[1]}</span>
          </div>
          <div className="flex items-center gap-[12px]">
            <ConceptTag />
            <span className="inline-flex items-center gap-[6px]" style={{ color: C.muted }}>
              <CalendarDays size={14} strokeWidth={SW} />
              {TODAY} · <span style={{ color: C.ink, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{NOW}</span>
            </span>
          </div>
        </header>
        <div className="flex flex-1 min-h-0">{children}</div>
      </main>
    </div>
  );
}

function Sidebar({ active, user }: { active: NavKey; user: { initials: string; name: string; role: string } }) {
  const items: { key: NavKey; label: string; icon: ReactNode; count?: string }[] = [
    { key: "backfill", label: "Backfill", icon: <CalendarClock size={16} strokeWidth={SW} />, count: "1" },
    { key: "review", label: "Review queue", icon: <ClipboardCheck size={16} strokeWidth={SW} />, count: "7" },
    { key: "list", label: "Waiting list", icon: <ListOrdered size={16} strokeWidth={SW} /> },
    { key: "reports", label: "Reports", icon: <ChartColumn size={16} strokeWidth={SW} /> },
  ];
  return (
    <aside className="flex flex-col shrink-0" style={{ width: 200, padding: "14px 10px 12px" }}>
      <div className="flex items-center gap-[10px]" style={{ padding: "2px 8px 14px" }}>
        <span className="relative inline-flex items-center justify-center" style={{ width: 26, height: 26, borderRadius: 7, background: C.night }}>
          <span style={{ width: 8, height: 8, borderRadius: 99, background: C.dawn }} />
        </span>
        <div className="min-w-0">
          <p style={{ fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 100, "opsz" 72', fontWeight: 600, fontSize: 16, lineHeight: "18px", letterSpacing: "-0.02em" }}>Sooner <span style={{ fontFamily: sooner.font.text, fontSize: 12, fontWeight: 500, color: C.muted, letterSpacing: 0 }}>Staff</span></p>
          <p style={{ fontSize: 11.5, color: C.muted, lineHeight: "15px" }}>Northgate &amp; Westfield</p>
        </div>
      </div>
      <div className="flex items-center gap-[8px]" style={{ height: 32, padding: "0 10px", borderRadius: 8, background: C.card, border: `1px solid ${C.line}`, color: C.faint, marginBottom: 18 }}>
        <Search size={14} strokeWidth={SW} />
        <span className="flex-1">Search patients</span>
        <span style={{ fontSize: 11, color: C.faint, border: `1px solid ${C.line}`, borderRadius: 4, padding: "0 4px", lineHeight: "16px" }}>⌘K</span>
      </div>
      <p style={{ fontSize: 11, fontWeight: 600, color: C.muted, letterSpacing: "0.04em", textTransform: "uppercase", padding: "0 10px 6px" }}>Trauma &amp; orthopaedics</p>
      <nav className="flex flex-col gap-[2px]">
        {items.map((it) => {
          const on = it.key === active;
          return (
            <span key={it.key} className="flex items-center gap-[10px]" style={{ height: 32, padding: "0 10px", borderRadius: 8, background: on ? C.card : "transparent", boxShadow: on ? `0 0 0 1px ${C.line}, 0 1px 2px rgba(19,32,30,.05)` : undefined, color: on ? C.ink : C.muted, fontWeight: on ? 600 : 500 }}>
              <span style={{ color: on ? C.accent : C.muted, display: "inline-flex" }}>{it.icon}</span>
              <span className="flex-1">{it.label}</span>
              {it.count && <span style={{ fontSize: 11.5, fontWeight: 600, color: on ? C.accent : C.muted, fontVariantNumeric: "tabular-nums" }}>{it.count}</span>}
            </span>
          );
        })}
      </nav>
      <div className="flex-1" />
      <div className="flex items-center gap-[10px]" style={{ padding: "10px 8px 2px", borderTop: `1px solid ${C.line}` }}>
        <Avatar initials={user.initials} tone="accent" />
        <div className="min-w-0">
          <p style={{ fontWeight: 600 }}>{user.name}</p>
          <p style={{ fontSize: 11.5, color: C.muted, lineHeight: "15px" }}>{user.role}</p>
        </div>
      </div>
    </aside>
  );
}

/* ── Small parts ───────────────────────────────────────── */

function Avatar({ initials, tone = "neutral", size = 28 }: { initials: string; tone?: "neutral" | "accent"; size?: number }) {
  return (
    <span className="inline-flex items-center justify-center shrink-0" style={{ width: size, height: size, borderRadius: 99, background: tone === "accent" ? C.accentTint : C.surface, color: tone === "accent" ? C.accent : C.ink, border: tone === "accent" ? "none" : `1px solid ${C.line}`, fontSize: size > 32 ? 14 : 11, fontWeight: 600 }}>
      {initials}
    </span>
  );
}

function ConceptTag() {
  return (
    <span className="inline-flex items-center gap-[5px]" style={{ height: 22, padding: "0 8px", borderRadius: 6, border: `1px dashed ${C.faint}`, color: C.muted, fontSize: 11.5, fontWeight: 600 }}>
      Concept data
    </span>
  );
}

type Tone = "neutral" | "accent" | "amber" | "urgent" | "outline";
function Pill({ children, tone = "neutral", style }: { children: ReactNode; tone?: Tone; style?: CSSProperties }) {
  const map: Record<Tone, CSSProperties> = {
    neutral: { background: C.surface, color: C.muted },
    accent: { background: C.accentTint, color: C.accent },
    amber: { background: C.amberTint, color: C.amber },
    urgent: { background: C.urgentTint, color: C.urgent },
    outline: { background: C.card, color: C.accent, boxShadow: `inset 0 0 0 1px ${C.accent}` },
  };
  return <span className="inline-flex items-center gap-[5px] whitespace-nowrap" style={{ height: 22, padding: "0 8px", borderRadius: 6, fontSize: 12, fontWeight: 600, ...map[tone], ...style }}>{children}</span>;
}

function Btn({ children, kind = "secondary", icon, style }: { children: ReactNode; kind?: "primary" | "secondary" | "ghost"; icon?: ReactNode; style?: CSSProperties }) {
  const k: Record<string, CSSProperties> = {
    primary: { background: C.accent, color: C.accentInk },
    secondary: { background: C.card, color: C.ink, boxShadow: `inset 0 0 0 1px ${C.line}, 0 1px 1px rgba(19,32,30,.04)` },
    ghost: { background: "transparent", color: C.muted },
  };
  return <span className="inline-flex items-center justify-center gap-[6px] whitespace-nowrap" style={{ height: 32, padding: "0 12px", borderRadius: 8, fontWeight: 600, ...k[kind], ...style }}>{icon}{children}</span>;
}

function FilterBtn({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-[6px]" style={{ height: 28, padding: "0 10px", borderRadius: 7, boxShadow: `inset 0 0 0 1px ${C.line}`, color: C.ink, fontWeight: 500 }}>
      {children}<ChevronDown size={13} strokeWidth={SW} color={C.muted} />
    </span>
  );
}

function SectionLabel({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
      <p style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: C.muted }}>{children}</p>
      {right}
    </div>
  );
}

function PageTitle({ children }: { children: ReactNode }) {
  return <h1 style={{ fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 50, "opsz" 72', fontSize: 26, lineHeight: "30px", fontWeight: 560, letterSpacing: "-0.015em", margin: 0 }}>{children}</h1>;
}

/* ── Backfill board ────────────────────────────────────── */

type Row = {
  rank: number; name: string; initials: string; pri: "P3" | "P4"; weeks: number; notice: string; miles: string;
  contact: "App" | "App + text" | "Text only"; status: "declined" | "offered" | "next" | "none";
};

const shortlist: Row[] = [
  { rank: 1, name: "Joseph A.", initials: "JA", pri: "P3", weeks: 19, notice: "Same day", miles: "3.1 mi", contact: "App", status: "declined" },
  { rank: 2, name: "Margaret H.", initials: "MH", pri: "P4", weeks: 38, notice: "24 hours", miles: "6.2 mi", contact: "App + text", status: "offered" },
  { rank: 3, name: "Shirley K.", initials: "SK", pri: "P4", weeks: 36, notice: "Same day", miles: "11.8 mi", contact: "Text only", status: "next" },
  { rank: 4, name: "Tomasz W.", initials: "TW", pri: "P4", weeks: 33, notice: "24 hours", miles: "4.0 mi", contact: "App", status: "none" },
  { rank: 5, name: "Aisha R.", initials: "AR", pri: "P4", weeks: 29, notice: "Same day", miles: "8.6 mi", contact: "App + text", status: "none" },
  { rank: 6, name: "Graham P.", initials: "GP", pri: "P4", weeks: 27, notice: "24 hours", miles: "18.5 mi", contact: "Text only", status: "none" },
];

const COLS = "22px 124px 50px 58px 70px 60px 92px 1fr 88px";

function ContactCell({ c }: { c: Row["contact"] }) {
  const icon = c === "Text only" ? <MessageSquareText size={13} strokeWidth={SW} /> : <Smartphone size={13} strokeWidth={SW} />;
  return <span className="inline-flex items-center gap-[6px]" style={{ color: C.muted }}>{icon}<span style={{ color: C.ink }}>{c}</span></span>;
}

function StatusCell({ r }: { r: Row }) {
  if (r.status === "declined") return <span className="inline-flex items-center gap-[8px]"><Pill>Declined</Pill><span style={{ color: C.muted, fontSize: 12 }}>08:41</span></span>;
  if (r.status === "offered")
    return (
      <div className="min-w-0">
        <div className="flex items-center gap-[6px]">
          <Pill tone="amber"><span style={{ width: 6, height: 6, borderRadius: 9, background: C.amber }} />Offered · seen</Pill>
        </div>
        <div className="flex items-center gap-[8px]" style={{ marginTop: 5 }}>
          <span className="rounded-full overflow-hidden" style={{ width: 32, height: 4, background: C.line, flexShrink: 0 }}>
            <span className="block h-full" style={{ width: "40%", background: C.amber }} />
          </span>
          <span style={{ fontSize: 12, color: C.ink, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}><b style={{ fontWeight: 600 }}>1h 12m</b> <span style={{ color: C.muted }}>left · 11:20</span></span>
        </div>
      </div>
    );
  if (r.status === "next") return <Pill tone="outline"><ArrowRight size={12} strokeWidth={2} />Next in line</Pill>;
  return <span style={{ color: C.faint, whiteSpace: "nowrap" }}>Not offered</span>;
}

function Backfill() {
  return (
    <Shell active="backfill" crumb={["Backfill", "Short-notice slots"]} user={{ initials: "PS", name: "Priya S.", role: "Waiting list coordinator" }}>
      {/* Left: slot + shortlist */}
      <section className="flex-1 min-w-0 flex flex-col" style={{ padding: "20px 24px 16px" }}>
        <div className="flex items-end justify-between" style={{ marginBottom: 16 }}>
          <div>
            <PageTitle>Short-notice slots</PageTitle>
            <div className="flex items-center gap-[8px]" style={{ marginTop: 12 }}>
              <FilterBtn>Trauma and orthopaedics</FilterBtn>
              <FilterBtn>This week</FilterBtn>
              <FilterBtn>All sites</FilterBtn>
            </div>
          </div>
          <div className="flex items-center gap-[16px]" style={{ color: C.muted, paddingBottom: 4 }}>
            <span><b style={{ color: C.ink, fontWeight: 600 }}>1</b> open</span>
            <span><b style={{ color: C.ink, fontWeight: 600 }}>3</b> filled today</span>
          </div>
        </div>

        {/* Slot card */}
        <div className="flex items-stretch" style={{ borderRadius: 12, border: `1px solid ${C.line}`, boxShadow: "0 1px 2px rgba(19,32,30,.04), 0 6px 16px -10px rgba(19,32,30,.15)", overflow: "hidden" }}>
          <span style={{ width: 4, background: C.amber }} />
          <div className="flex-1 flex items-center justify-between" style={{ padding: "14px 18px" }}>
            <div>
              <div className="flex items-center gap-[8px]" style={{ marginBottom: 6 }}>
                <Pill tone="amber">Cancelled 08:12 · just in</Pill>
                <span style={{ color: C.muted, fontSize: 12 }}>Patient rang the booking line</span>
              </div>
              <p style={{ fontSize: 18, lineHeight: "24px", fontWeight: 600, letterSpacing: "-0.01em" }}>Pre-op assessment</p>
              <div className="flex items-center gap-[14px] whitespace-nowrap" style={{ marginTop: 4, color: C.muted }}>
                <span className="inline-flex items-center gap-[5px]"><CalendarDays size={14} strokeWidth={SW} /><span style={{ color: C.ink }}>Thu 10 Dec, 09:20</span> · 30 min</span>
                <span className="inline-flex items-center gap-[5px]"><MapPin size={14} strokeWidth={SW} /><span style={{ color: C.ink }}>Westfield Treatment Centre</span></span>
              </div>
            </div>
            <div className="flex items-center gap-[20px] whitespace-nowrap">
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 11.5, color: C.muted, fontWeight: 500 }}>Slot starts in</p>
                <p style={{ fontSize: 22, lineHeight: "26px", fontWeight: 600, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>23h 12m</p>
              </div>
              <span style={{ width: 1, alignSelf: "stretch", background: C.line }} />
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 11.5, color: C.muted, fontWeight: 500 }}>Offers</p>
                <p style={{ fontSize: 22, lineHeight: "26px", fontWeight: 600, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>2 <span style={{ fontSize: 13, color: C.muted, fontWeight: 500, letterSpacing: 0 }}>of 6</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Shortlist */}
        <div className="flex items-center justify-between" style={{ margin: "22px 0 4px" }}>
          <p style={{ fontSize: 15, fontWeight: 600 }}>Ready for this appointment <span style={{ color: C.muted, fontWeight: 500 }}>· 6 patients</span></p>
          <Btn kind="ghost" icon={<SlidersHorizontal size={14} strokeWidth={SW} />} style={{ height: 28, padding: "0 6px" }}>Filters</Btn>
        </div>
        <p className="inline-flex items-center gap-[6px]" style={{ color: C.muted, marginBottom: 10 }}>
          <ListOrdered size={14} strokeWidth={SW} color={C.accent} />
          Ranked by clinical priority, then time waited. Location and notice only filter, never rank.
        </p>

        <div style={{ borderTop: `1px solid ${C.line}` }}>
          <div className="grid items-center" style={{ gridTemplateColumns: COLS, height: 34, color: C.muted, fontSize: 12, fontWeight: 500, borderBottom: `1px solid ${C.line}`, padding: "0 8px" }}>
            <span>#</span><span>Patient</span><span>Priority</span><span>Waited</span><span>Notice</span><span>Distance</span><span>Contact</span><span>Status</span><span />
          </div>
          {shortlist.map((r) => {
            const sel = r.status === "offered";
            const done = r.status === "declined";
            return (
              <div key={r.rank} className="grid items-center" style={{ gridTemplateColumns: COLS, height: sel ? 56 : 46, padding: "0 8px", borderBottom: `1px solid ${C.line}`, background: sel ? "#FBF8F1" : undefined, boxShadow: sel ? `inset 2px 0 0 ${C.amber}` : undefined, color: done ? C.muted : C.ink }}>
                <span style={{ color: C.muted, fontVariantNumeric: "tabular-nums" }}>{r.rank}</span>
                <span className="flex items-center gap-[8px] min-w-0">
                  <Avatar initials={r.initials} size={24} />
                  <span style={{ fontWeight: 600, textDecoration: done ? "line-through" : undefined, textDecorationColor: C.faint }}>{r.name}</span>
                </span>
                <span><span style={{ display: "inline-block", minWidth: 28, textAlign: "center", borderRadius: 5, fontSize: 12, fontWeight: 700, lineHeight: "20px", background: r.pri === "P3" ? C.ink : C.surface, color: r.pri === "P3" ? "#fff" : C.ink, boxShadow: r.pri === "P3" ? undefined : `inset 0 0 0 1px ${C.line}` }}>{r.pri}</span></span>
                <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.weeks} wks</span>
                <span>{r.notice}</span>
                <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.miles}</span>
                <ContactCell c={r.contact} />
                <span className="min-w-0"><StatusCell r={r} /></span>
                <span className="flex justify-end">
                  {r.status === "next" ? <Btn kind="primary" icon={<Send size={13} strokeWidth={SW} />} style={{ height: 28, padding: "0 10px" }}>Send offer</Btn>
                    : r.status === "offered" ? <Btn style={{ height: 28, padding: "0 10px" }}>View</Btn>
                    : null}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex items-start gap-[8px]" style={{ marginTop: 12, color: C.muted, fontSize: 12, lineHeight: "17px" }}>
          <ShieldCheck size={14} strokeWidth={SW} style={{ marginTop: 1, flexShrink: 0 }} />
          <span>Only patients the clinical team has marked ready for pre-op are shown. Hidden by filters: 7 can’t come that day · 5 outside their travel distance · 3 need more notice.</span>
        </div>
      </section>

      {/* Right: timeline + week */}
      <aside className="flex flex-col shrink-0" style={{ width: 280, borderLeft: `1px solid ${C.line}`, padding: "20px 18px 16px", background: "#FCFCFA" }}>
        <SectionLabel>Offer timeline</SectionLabel>
        <Timeline
          items={[
            { t: "08:12", text: "Slot cancelled", sub: "Released by booking line", tone: "amber" },
            { t: "08:13", text: "Shortlist built · 6 ready", sub: "From 21 patients ready for pre-op" },
            { t: "08:15", text: "Offer sent to Joseph A.", sub: "App notification" },
            { t: "08:41", text: "Joseph A. declined", sub: "“Can’t get time off work”" },
            { t: "09:20", text: "Offer sent to Margaret H.", sub: "App + text · Priya S." },
            { t: "09:26", text: "Seen by Margaret H.", sub: "Opened in the app", tone: "accent" },
            { t: "11:20", text: "Reply deadline", sub: "If no reply, Shirley K. is next (by text)", future: true },
          ]}
        />

        <div style={{ height: 1, background: C.line, margin: "18px 0 16px" }} />

        <SectionLabel right={<ConceptTag />}>This week</SectionLabel>
        <div className="grid grid-cols-2" style={{ gap: 8 }}>
          {[
            ["Slots released", "14", ""],
            ["Filled", "9", "of 14"],
            ["Median to fill", "1h 46m", ""],
            ["Offers per fill", "2.1", ""],
          ].map(([l, v, s]) => (
            <div key={l} style={{ padding: "10px 12px", borderRadius: 10, background: C.card, border: `1px solid ${C.line}` }}>
              <p style={{ fontSize: 11.5, color: C.muted, fontWeight: 500 }}>{l}</p>
              <p style={{ fontSize: 19, lineHeight: "24px", fontWeight: 600, letterSpacing: "-0.02em", marginTop: 2, fontVariantNumeric: "tabular-nums" }}>{v} <span style={{ fontSize: 12, color: C.muted, fontWeight: 500, letterSpacing: 0 }}>{s}</span></p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12 }}>
          <div className="flex items-center justify-between" style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>
            <span className="inline-flex items-center gap-[5px]"><Users size={13} strokeWidth={SW} />Offers by contact</span>
            <span>App 14 · Text only 9</span>
          </div>
          <div className="flex overflow-hidden" style={{ height: 6, borderRadius: 9, gap: 2 }}>
            <span style={{ flex: 14, background: C.accent }} />
            <span style={{ flex: 9, background: "#9DB9B1" }} />
          </div>
          <p style={{ fontSize: 11.5, color: C.muted, marginTop: 6, lineHeight: "15px" }}>Watch that people without the app still get offers.</p>
        </div>
      </aside>
    </Shell>
  );
}

function Timeline({ items }: { items: { t: string; text: string; sub?: string; tone?: "amber" | "accent"; future?: boolean }[] }) {
  return (
    <ol className="flex flex-col">
      {items.map((it, i) => {
        const last = i === items.length - 1;
        const dot = it.tone === "amber" ? C.amber : it.tone === "accent" ? C.accent : it.future ? C.card : C.faint;
        return (
          <li key={i} className="grid" style={{ gridTemplateColumns: "40px 14px 1fr", columnGap: 8 }}>
            <span style={{ fontSize: 12, color: it.future ? C.faint : C.muted, fontVariantNumeric: "tabular-nums", lineHeight: "18px" }}>{it.t}</span>
            <span className="flex flex-col items-center">
              <span style={{ width: 9, height: 9, borderRadius: 9, marginTop: 4.5, background: dot, boxShadow: it.future ? `inset 0 0 0 1.5px ${C.faint}` : `0 0 0 3px #FCFCFA` }} />
              {!last && <span className="flex-1" style={{ width: 1, background: C.line, marginTop: 2, borderLeft: items[i + 1]?.future ? `1px dashed ${C.faint}` : undefined }} />}
            </span>
            <div style={{ paddingBottom: last ? 0 : 10 }}>
              <p style={{ fontWeight: 600, color: it.future ? C.muted : C.ink }}>{it.text}</p>
              {it.sub && <p style={{ fontSize: 12, color: C.muted, lineHeight: "16px" }}>{it.sub}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ── Clinical review queue ─────────────────────────────── */

type QItem = { name: string; initials: string; proc: string; flag: string; change: string; by: "Patient" | "Helper"; due: string; dueTone: "amber" | "neutral"; pct: number };

const queue: QItem[] = [
  { name: "Margaret H.", initials: "MH", proc: "Right knee replacement", flag: "Pain when walking up", change: "6 → 8", by: "Patient", due: "Today", dueTone: "amber", pct: 82 },
  { name: "Kevin O.", initials: "KO", proc: "Left hip replacement", flag: "Pain at rest up", change: "3 → 6", by: "Helper", due: "Today", dueTone: "amber", pct: 70 },
  { name: "Dorothy L.", initials: "DL", proc: "Left knee replacement", flag: "Walking distance down", change: "1 band", by: "Patient", due: "Thu 10 Dec", dueTone: "neutral", pct: 45 },
  { name: "Ian M.", initials: "IM", proc: "Shoulder decompression", flag: "Pain at rest up", change: "2 → 4", by: "Patient", due: "Thu 10 Dec", dueTone: "neutral", pct: 38 },
  { name: "Sunita P.", initials: "SP", proc: "Right hip replacement", flag: "Pain when walking up", change: "5 → 7", by: "Helper", due: "Fri 11 Dec", dueTone: "neutral", pct: 20 },
  { name: "Brian T.", initials: "BT", proc: "Knee arthroscopy", flag: "Sleep worse", change: "2 bands", by: "Patient", due: "Fri 11 Dec", dueTone: "neutral", pct: 12 },
  { name: "Elaine W.", initials: "EW", proc: "Bunion correction", flag: "Pain when walking up", change: "4 → 6", by: "Patient", due: "Mon 14 Dec", dueTone: "neutral", pct: 4 },
];

function QueueRow({ q, selected }: { q: QItem; selected: boolean }) {
  return (
    <div className="flex gap-[10px]" style={{ padding: "10px 12px", borderRadius: 10, background: selected ? C.accentTint : "transparent", boxShadow: selected ? `inset 0 0 0 1px ${C.accent}` : undefined }}>
      <Avatar initials={q.initials} size={28} tone={selected ? "accent" : "neutral"} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="truncate" style={{ fontWeight: 600, minWidth: 0 }}>{q.name} <span style={{ color: C.muted, fontWeight: 400 }}>· {q.proc}</span></span>
          <span style={{ fontSize: 12, fontWeight: 600, color: q.dueTone === "amber" ? C.amber : C.muted, whiteSpace: "nowrap", marginLeft: 8 }}>{q.due}</span>
        </div>
        <div className="flex items-center justify-between" style={{ marginTop: 3 }}>
          <span style={{ color: C.muted }}>{q.flag} <span style={{ color: C.ink, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{q.change}</span>{q.by === "Helper" && <Pill style={{ height: 18, padding: "0 6px", fontSize: 11, marginLeft: 6 }}>Helper</Pill>}</span>
          <span className="rounded-full overflow-hidden" style={{ width: 44, height: 4, background: selected ? "#C7DDD5" : C.line }}>
            <span className="block h-full" style={{ width: `${q.pct}%`, background: q.dueTone === "amber" ? C.amber : C.faint }} />
          </span>
        </div>
      </div>
    </div>
  );
}

function Cell({ children, flag, head, muted }: { children: ReactNode; flag?: boolean; head?: boolean; muted?: boolean }) {
  return (
    <span className="flex items-center gap-[4px] whitespace-nowrap" style={{ height: head ? 30 : 34, padding: "0 10px", borderBottom: `1px solid ${C.line}`, fontSize: head ? 12 : 13, fontWeight: head ? 500 : flag ? 600 : 400, color: head || muted ? C.muted : flag ? C.amber : C.ink, background: flag ? C.amberTint : undefined }}>
      {flag && <ArrowUp size={13} strokeWidth={2} />}{children}
    </span>
  );
}

function Review() {
  const rows: [string, string, string, string, boolean][] = [
    ["Pain at rest", "4", "5", "5", false],
    ["Pain walking", "6", "6", "8", true],
    ["Walking", "10–30 min", "10–30 min", "Under 10 min", true],
    ["Sleep", "Some bad nights", "Some bad nights", "Most nights bad", false],
  ];
  return (
    <Shell active="review" crumb={["Review queue", "Check-ins to review"]} user={{ initials: "RA", name: "Ruth A.", role: "Specialist nurse" }}>
      {/* Queue */}
      <section className="flex flex-col shrink-0" style={{ width: 364, borderRight: `1px solid ${C.line}`, padding: "20px 12px 12px" }}>
        <div style={{ padding: "0 12px" }}>
          <PageTitle>Check-ins to review</PageTitle>
          <div className="flex items-center gap-[6px]" style={{ marginTop: 12 }}>
            <Pill tone="neutral" style={{ color: C.ink }}>7 to review</Pill>
            <Pill tone="amber">2 due today</Pill>
            <Pill tone="accent"><Check size={12} strokeWidth={2.5} />0 overdue</Pill>
          </div>
          <p style={{ color: C.muted, fontSize: 12, margin: "14px 0 8px" }}>Oldest first · reviewed within 2 working days of the check-in</p>
        </div>
        <div className="flex flex-col gap-[2px]">
          {queue.map((q, i) => <QueueRow key={q.name} q={q} selected={i === 0} />)}
        </div>
        <div className="flex-1" />
        <p className="flex items-center gap-[6px]" style={{ fontSize: 12, color: C.muted, padding: "0 12px" }}>
          <Check size={13} strokeWidth={2} color={C.accent} />12 reviewed this week · 5 marked no change
        </p>
      </section>

      {/* Detail */}
      <section className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between" style={{ padding: "18px 24px 14px", borderBottom: `1px solid ${C.line}` }}>
          <div className="flex gap-[12px]">
            <Avatar initials="MH" size={40} tone="accent" />
            <div>
              <p style={{ fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 50, "opsz" 72', fontSize: 22, lineHeight: "26px", fontWeight: 560, letterSpacing: "-0.015em" }}>Margaret H.</p>
              <p style={{ color: C.muted, marginTop: 2 }}>67 · Right knee replacement · Mr A. Okafor</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-[6px] whitespace-nowrap">
            <Pill tone="amber"><Clock size={12} strokeWidth={2} />Due by end of today</Pill>
            <span style={{ fontSize: 12, color: C.muted }}>Flagged 2 days ago · Mon 7 Dec</span>
          </div>
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Main column */}
          <div className="flex-1 min-w-0 flex flex-col" style={{ padding: "16px 24px 16px" }}>
            <SectionLabel right={<span style={{ fontSize: 12, color: C.muted }}>Answered by <b style={{ color: C.ink, fontWeight: 600 }}>Margaret</b>, not a helper</span>}>What changed</SectionLabel>
            <div className="grid" style={{ gridTemplateColumns: "0.9fr 1fr 1fr 1.1fr", borderTop: `1px solid ${C.line}` }}>
              <Cell head>Question</Cell><Cell head>Start 14 Oct</Cell><Cell head>Last 23 Nov</Cell><Cell head>Now 7 Dec</Cell>
              {rows.map(([q, a, b, c, f]) => [
                <Cell key={q + 0} muted>{q}</Cell>, <Cell key={q + 1}>{a}</Cell>, <Cell key={q + 2}>{b}</Cell>, <Cell key={q + 3} flag={f}>{c}</Cell>,
              ])}
            </div>
            <div className="flex flex-wrap items-center gap-[6px]" style={{ marginTop: 10 }}>
              <span style={{ fontSize: 12, color: C.muted }}>Rules met:</span>
              <Pill tone="neutral" style={{ color: C.ink }}>Pain when walking up 2 or more</Pill>
              <Pill tone="neutral" style={{ color: C.ink }}>Walking distance down a band</Pill>
            </div>

            <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 10, background: C.surface, borderLeft: `3px solid ${C.line}` }}>
              <p style={{ fontSize: 12, color: C.muted }}>Patient’s note</p>
              <p style={{ fontSize: 14, lineHeight: "20px", marginTop: 2 }}>“Worse since last time, stairs are hard.”</p>
            </div>

            <div style={{ marginTop: 16 }}>
              <SectionLabel>Decide</SectionLabel>
              <div className="flex items-center gap-[8px]">
                <Btn kind="primary" icon={<Phone size={14} strokeWidth={SW} />}>Call patient</Btn>
                <Btn icon={<ArrowUpToLine size={14} strokeWidth={SW} />}>Bring forward</Btn>
                <Btn icon={<Check size={14} strokeWidth={SW} />}>No change</Btn>
              </div>
              <p style={{ fontSize: 12, color: C.muted, marginTop: 6 }}>Bring forward asks Mr Okafor’s team to review her priority. It doesn’t change it on its own.</p>
              <div className="flex items-start gap-[8px]" style={{ marginTop: 10, height: 58, padding: "9px 12px", borderRadius: 8, boxShadow: `inset 0 0 0 1px ${C.line}`, color: C.faint }}>
                <NotebookPen size={14} strokeWidth={SW} style={{ marginTop: 2, flexShrink: 0 }} />
                <span>Add a note. Required for “No change”, so the team can tune thresholds.</span>
              </div>
            </div>
          </div>

          {/* Context + audit */}
          <aside className="flex flex-col shrink-0" style={{ width: 208, borderLeft: `1px solid ${C.line}`, padding: "16px 16px", background: "#FCFCFA" }}>
            <SectionLabel>Contact</SectionLabel>
            <dl className="flex flex-col gap-[6px]" style={{ fontSize: 12.5 }}>
              {[
                ["Prefers", "App + text"],
                ["Calls", "Not before 9am"],
                ["Helper", "Funmi (daughter)"],
                ["Text size", "Large"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between"><dt style={{ color: C.muted }}>{k}</dt><dd style={{ fontWeight: 500 }}>{v}</dd></div>
              ))}
            </dl>

            <div style={{ height: 1, background: C.line, margin: "14px 0" }} />

            <SectionLabel>Audit trail</SectionLabel>
            <ol className="flex flex-col gap-[9px]" style={{ fontSize: 12, lineHeight: "16px" }}>
              {[
                ["Mon 7 Dec 08:52", "Check-in submitted by patient"],
                ["08:52", "Flagged by 2 rules"],
                ["08:52", "Patient shown result and safety netting"],
                ["Wed 9 Dec 10:05", "Opened by Ruth A."],
              ].map(([t, e], i) => (
                <li key={i} className="flex gap-[8px]">
                  <span style={{ width: 5, height: 5, borderRadius: 9, background: i === 3 ? C.accent : C.faint, marginTop: 5.5, flexShrink: 0 }} />
                  <div><p style={{ color: C.ink }}>{e}</p><p style={{ color: C.muted, fontVariantNumeric: "tabular-nums" }}>{t}</p></div>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div className="flex items-start gap-[8px] shrink-0" style={{ padding: "10px 24px", borderTop: `1px solid ${C.line}`, background: C.accentTint, color: C.ink, fontSize: 12, lineHeight: "17px" }}>
          <Info size={14} strokeWidth={SW} color={C.accent} style={{ marginTop: 1.5, flexShrink: 0 }} />
          <span><b style={{ fontWeight: 600 }}>Sooner doesn’t diagnose.</b> Flags are a prompt for review, not a clinical assessment. Thresholds were set with the clinical team (concept).</span>
        </div>
      </section>
    </Shell>
  );
}

export const screens: ScreenDef[] = [
  { id: "clinic-backfill", title: "Staff: cancellation backfill board", tone: "dark", bg: C.surface, Component: Backfill, kind: "web" },
  { id: "clinic-review", title: "Staff: clinical review queue", tone: "dark", bg: C.surface, Component: Review, kind: "web" },
];
