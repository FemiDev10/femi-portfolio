"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Phone } from "./Phone";
import type { ScreenDef } from "./types";

/* Case-study page kit, modelled on the editorial layout of christinegu.com/hellofresh:
   a cream page framed by hairlines, a title row, a brand hero band, a context grid,
   funnel diagrams, before/after panels, long-form rows and a results band. */

export type Theme = {
  page: string;          // page background
  line: string;          // hairline colour
  ink: string;
  muted: string;
  band: string;          // hero band background (CSS background)
  afterPanel: string;    // "After" panel background
  afterChipBg: string;
  afterChipInk: string;
  beforePanel: string;
  number: string;        // results numbers
  nodeIn: string;        // funnel: positive branch node
  nodeOut: string;       // funnel: negative branch node
  newTag: string;        // "(new)" tag colour
};

export type FunnelData = { durationLabel: string; steps: { n: number | string; label: string; isNew?: boolean }[]; footnote?: string };

/* ── Primitives ─────────────────────────────────────────── */

export function Reveal({ children, delay = 0, y = 18 }: { children: ReactNode; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/** The framed page: hairlines down both sides of the content column. */
export function Shell({ theme, children, className = "" }: { theme: Theme; children: ReactNode; className?: string }) {
  return (
    <div className={className} style={{ background: theme.page, color: theme.ink }}>
      <div className="mx-auto max-w-[1240px]" style={{ borderLeft: `1px solid ${theme.line}`, borderRight: `1px solid ${theme.line}` }}>
        {children}
      </div>
    </div>
  );
}

/** A full-width row with a top hairline. */
export function Row({ theme, children, pad = true, className = "" }: { theme: Theme; children: ReactNode; pad?: boolean; className?: string }) {
  return (
    <section className={`${pad ? "px-5 sm:px-10 py-14 sm:py-20" : ""} ${className}`} style={{ borderTop: `1px solid ${theme.line}` }}>
      {children}
    </section>
  );
}

export function Kicker({ theme, children }: { theme: Theme; children: ReactNode }) {
  return <p className="text-[13px] font-medium mb-5" style={{ color: theme.muted }}>{children}</p>;
}

/* ── Title + hero ───────────────────────────────────────── */

export function TitleRow({ theme, name, year, badge }: { theme: Theme; name: ReactNode; year: string; badge?: string }) {
  return (
    <header className="px-5 sm:px-10 pt-12 pb-8 sm:pt-16 sm:pb-10 flex items-end justify-between gap-6">
      <div>
        {badge && <p className="text-[12px] mb-4 inline-flex items-center gap-2" style={{ color: theme.muted }}><span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: theme.number }} />{badge}</p>}
        <h1 className="font-medium tracking-[-0.035em] leading-none" style={{ fontSize: "clamp(2.6rem, 6vw, 4.4rem)" }}>{name}</h1>
      </div>
      <p className="font-medium tracking-[-0.035em] leading-none" style={{ fontSize: "clamp(2.6rem, 6vw, 4.4rem)", color: theme.ink }}>{year}</p>
    </header>
  );
}

/** Brand band with three live phones, the middle one raised. */
export function HeroBand({ theme, screens, children }: { theme: Theme; screens: [ScreenDef, ScreenDef, ScreenDef]; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden" style={{ background: theme.band, borderTop: `1px solid ${theme.line}` }}>
      {children}
      <div className="relative mx-auto grid max-w-[980px] grid-cols-3 items-start gap-[4%] px-[5%] pt-12 sm:pt-20 pb-12 sm:pb-20">
        {screens.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08} y={30}>
            <div className={i === 1 ? "" : "mt-[16%]"}>
              <Phone tone={s.tone} bg={s.bg}><s.Component /></Phone>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ── Context grid ───────────────────────────────────────── */

/** Renders a statement containing {icon:name} tokens, swapping each for a small inline glyph. */
export function Statement({ text, icons, theme }: { text: string; icons: Record<string, ReactNode>; theme: Theme }) {
  const parts = text.split(/(\{icon:[a-z-]+\})/g);
  return (
    <p className="font-medium tracking-[-0.02em]" style={{ fontSize: "clamp(1.45rem, 2.6vw, 2.05rem)", lineHeight: 1.28, color: theme.ink }}>
      {parts.map((p, i) => {
        const m = p.match(/^\{icon:([a-z-]+)\}$/);
        if (m) return <span key={i} className="inline-flex align-middle mx-[0.18em] -translate-y-[0.06em]">{icons[m[1]] ?? null}</span>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </p>
  );
}

export function ContextGrid({
  theme, statement, role, targets, facts,
}: {
  theme: Theme;
  statement: ReactNode;
  role: string;
  targets: { value: string; label: string }[];
  facts?: { label: string; value: string }[];
}) {
  return (
    <section className="grid lg:grid-cols-[1.7fr_1fr]" style={{ borderTop: `1px solid ${theme.line}` }}>
      <div className="px-5 sm:px-10 py-14 sm:py-20">
        <Kicker theme={theme}>Context</Kicker>
        <div className="max-w-[30ch]">{statement}</div>
      </div>
      <div className="px-5 sm:px-10 py-14 sm:py-20 lg:border-l" style={{ borderColor: theme.line, borderTop: undefined }}>
        <Kicker theme={theme}>Role</Kicker>
        <p className="text-[15px] font-medium mb-10">{role}</p>
        <Kicker theme={theme}>Targets</Kicker>
        <ul className="space-y-2.5 mb-10">
          {targets.map((t) => (
            <li key={t.label} className="text-[15px]"><span className="font-semibold" style={{ color: theme.number }}>{t.value}</span> <span style={{ color: theme.ink }}>{t.label}</span></li>
          ))}
        </ul>
        {facts && (
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[12px] mb-1" style={{ color: theme.muted }}>{f.label}</dt>
                <dd className="text-[14px] leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

/* ── Funnel diagram ─────────────────────────────────────── */

export function Funnel({
  theme, title, data, entry, inLabel, outLabel, footLeft, footRight, panel = "rgba(0,0,0,.035)",
}: {
  theme: Theme; title: string; data: FunnelData; entry: string; inLabel: string; outLabel: string; footLeft?: string; footRight?: string; panel?: string;
}) {
  return (
    <div className="rounded-[4px] p-4 sm:p-7" style={{ background: panel }}>
      <div className="flex items-center justify-between text-[12px] mb-8" style={{ color: theme.muted }}>
        <span>{title}</span><span>{data.durationLabel}</span>
      </div>
      <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] md:gap-10 items-center">
        {/* Left: entry node splitting into two branches */}
        <div className="grid grid-cols-[auto_1fr] items-center gap-0">
          <div className="text-[12px] sm:text-[13px] px-3 py-3 rounded-[3px] text-center" style={{ background: "rgba(0,0,0,.07)", minWidth: 92 }}>{entry}</div>
          <div className="relative h-[220px]">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 220" preserveAspectRatio="none" aria-hidden>
              <path d="M0 110 C 30 110, 30 40, 55 40" fill="none" stroke={theme.ink} strokeOpacity=".35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path d="M0 110 C 30 110, 30 180, 55 180" fill="none" stroke={theme.ink} strokeOpacity=".35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="absolute right-0 top-[40px] -translate-y-1/2 w-[48%] rounded-[3px] px-2.5 py-2.5 text-center text-[11px] sm:text-[12px] leading-tight text-white" style={{ background: theme.nodeIn }}>{inLabel}</div>
            <div className="absolute right-0 top-[180px] -translate-y-1/2 w-[48%] rounded-[3px] px-2.5 py-2.5 text-center text-[11px] sm:text-[12px] leading-tight text-white" style={{ background: theme.nodeOut }}>{outLabel}</div>
          </div>
        </div>
        {/* Right: numbered steps */}
        <ol className="rounded-[3px] overflow-hidden" style={{ background: "rgba(0,0,0,.05)" }}>
          {data.steps.map((s, i) => (
            <li key={i} className="grid grid-cols-[44px_1fr_auto] items-center px-4 py-[9px] text-[12.5px] sm:text-[13px]" style={{ borderTop: i ? `1px solid ${theme.line}` : undefined }}>
              <span style={{ color: theme.muted }}>{typeof s.n === "number" ? String(s.n).padStart(2, "0") + "." : s.n}</span>
              <span className="text-center">{s.label}</span>
              <span className="text-[11px] w-12 text-right" style={{ color: theme.newTag }}>{s.isNew ? "(new)" : ""}</span>
            </li>
          ))}
        </ol>
      </div>
      {(footLeft || footRight || data.footnote) && (
        <div className="flex items-center justify-between gap-6 text-[12px] mt-8" style={{ color: theme.muted }}>
          <span>{footLeft ?? data.footnote}</span><span>{footRight}</span>
        </div>
      )}
    </div>
  );
}

/* ── Long-form rows ─────────────────────────────────────── */

export function TextRow({ theme, title, kicker, children }: { theme: Theme; title: ReactNode; kicker?: string; children: ReactNode }) {
  return (
    <Row theme={theme}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          {kicker && <Kicker theme={theme}>{kicker}</Kicker>}
          <h2 className="font-medium tracking-[-0.025em] leading-[1.1]" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}>{title}</h2>
        </div>
        <div className="space-y-4 text-[15px] leading-[1.65] max-w-[58ch]" style={{ color: theme.ink, opacity: 0.82 }}>{children}</div>
      </div>
    </Row>
  );
}

/* ── Before / after ─────────────────────────────────────── */

function Chip({ bg, ink, children }: { bg: string; ink: string; children: ReactNode }) {
  return <span className="absolute left-4 top-4 sm:left-5 sm:top-5 z-10 rounded-[3px] px-2.5 py-1 text-[11px] font-medium" style={{ background: bg, color: ink }}>{children}</span>;
}

export function BeforeAfter({ theme, title, before, after, caption }: { theme: Theme; title: string; before: ScreenDef; after: ScreenDef; caption?: string }) {
  return (
    <section style={{ borderTop: `1px solid ${theme.line}` }}>
      <div className="px-5 sm:px-10 py-6 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
        <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{title}</h3>
        {caption && <p className="text-[13px] max-w-[62ch]" style={{ color: theme.muted }}>{caption}</p>}
      </div>
      <div className="grid grid-cols-2">
        {[{ s: before, bg: theme.beforePanel, chip: <Chip bg="rgba(0,0,0,.08)" ink={theme.ink}>Before</Chip> }, { s: after, bg: theme.afterPanel, chip: <Chip bg={theme.afterChipBg} ink={theme.afterChipInk}>After</Chip> }].map(({ s, bg, chip }, i) => (
          <div key={i} className="relative overflow-hidden px-[11%] sm:px-[17%] pt-16 sm:pt-20 pb-10 sm:pb-14" style={{ background: bg }}>
            {chip}
            <Reveal delay={i * 0.08}><Phone tone={s.tone} bg={s.bg}><s.Component /></Phone></Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Screen strip (a run of phones with captions) ───────── */

export function ScreenStrip({ theme, items, cols = 4 }: { theme: Theme; items: { screen: ScreenDef; caption?: string }[]; cols?: 3 | 4 | 5 }) {
  const grid = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" }[cols];
  return (
    <div className={`grid grid-cols-2 ${grid} gap-x-5 gap-y-12`}>
      {items.map(({ screen, caption }, i) => (
        <Reveal key={screen.id} delay={(i % cols) * 0.05}>
          <figure>
            <Phone tone={screen.tone} bg={screen.bg} shadow={false}><screen.Component /></Phone>
            {caption && <figcaption className="mt-4 text-[13px] leading-relaxed" style={{ color: theme.muted }}>{caption}</figcaption>}
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

/* ── Results ────────────────────────────────────────────── */

export function Results({ theme, title, note, items }: { theme: Theme; title: string; note?: string; items: { value: string; label: string; detail: string }[] }) {
  return (
    <section style={{ borderTop: `1px solid ${theme.line}` }}>
      <div className="px-5 sm:px-10 pt-14 sm:pt-20 pb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-medium tracking-[-0.025em]" style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>{title}</h2>
        {note && <p className="text-[13px] max-w-[46ch]" style={{ color: theme.muted }}>{note}</p>}
      </div>
      <div className="grid sm:grid-cols-3" style={{ borderTop: `1px solid ${theme.line}` }}>
        {items.map((it, i) => (
          <div key={it.label} className="px-5 sm:px-10 py-10 sm:py-12" style={{ borderLeft: i ? `1px solid ${theme.line}` : undefined }}>
            <p className="font-medium tracking-[-0.04em] leading-none mb-6" style={{ fontSize: "clamp(2.6rem, 4.5vw, 3.6rem)", color: theme.number }}>{it.value}</p>
            <p className="text-[15px] font-semibold mb-3">{it.label}</p>
            <p className="text-[13px] leading-relaxed" style={{ color: theme.muted }}>{it.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Cards for "Interested in more?" ────────────────────── */

export function MoreWork({ theme, items }: { theme: Theme; items: { title: string; sub: string; org: string; year: string; href: string }[] }) {
  return (
    <section style={{ borderTop: `1px solid ${theme.line}` }}>
      <div className="px-5 sm:px-10 pt-14 sm:pt-20 pb-8">
        <h2 className="font-medium tracking-[-0.025em]" style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>Interested in more?</h2>
      </div>
      <div className="grid sm:grid-cols-3" style={{ borderTop: `1px solid ${theme.line}` }}>
        {items.map((it, i) => (
          <Link key={it.href} href={it.href} className="group px-5 sm:px-10 py-10 flex flex-col justify-between min-h-[200px] transition-colors hover:bg-black/[.025]" style={{ borderLeft: i ? `1px solid ${theme.line}` : undefined }}>
            <div>
              <p className="text-[17px] font-semibold mb-2 group-hover:underline underline-offset-4">{it.title}</p>
              <p className="text-[13px] leading-relaxed max-w-[34ch]" style={{ color: theme.muted }}>{it.sub}</p>
            </div>
            <div className="flex items-center justify-between text-[12px] mt-8" style={{ color: theme.muted }}>
              <span>{it.org}</span><span>{it.year}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ── Scale a fixed-size board (e.g. a 1200×720 brand sheet) to its container width ── */


export function FitBoard({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className="w-full overflow-hidden" style={{ height: height * scale }}>
      <div className="origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>{children}</div>
    </div>
  );
}
