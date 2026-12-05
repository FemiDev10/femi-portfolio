"use client";

import type { ReactNode } from "react";
import type { ScreenDef } from "./types";
import { caseStudyFonts } from "./fonts";
import {
  Shell, TitleRow, HeroBand, ContextGrid, Statement, Row, Kicker, Funnel, TextRow, BeforeAfter,
  ScreenStrip, Results, MoreWork, Reveal, type Theme, type FunnelData,
} from "./kit";

/* One template for both concept case studies. Each app passes its content, screens and theme. */

type Item = string | { title: string; body: string };
export type CaseContent = {
  meta: { name: string; year: string; tagline: string; role: string; type: string; timeline: string; platform: string; team?: string };
  context: string;
  targets: { value: string; label: string; detail: string }[];
  problem: string[] | string;
  insights: { title: string; body: string }[];
  oldFunnel: FunnelData;
  newFunnel: FunnelData;
  testing: string | string[];
  sections: { key: string; title: string; kicker?: string; body: string[] | string }[];
  beforeAfter: { key: string; title: string; beforeId: string; afterId: string; caption?: string }[];
  decisions: { title: string; body: string }[];
  measure: Item[] | string;
  next: Item[];
};

const paras = (x: string | string[]) => (Array.isArray(x) ? x : [x]);
const asItem = (x: Item) => (typeof x === "string" ? { title: "", body: x } : x);

export type FlowGroup = { title: string; caption?: string; ids: string[] };

export default function CaseStudyPage({
  content, theme, find, heroIds, icons, flows, funnel, brand, band, more, live,
}: {
  content: CaseContent;
  theme: Theme;
  find: (id: string) => ScreenDef | undefined;
  heroIds: [string, string, string];
  icons: Record<string, ReactNode>;
  flows: FlowGroup[];
  funnel: { entry: string; inLabel: string; outLabel: string };
  brand?: ReactNode;
  band?: ReactNode;
  more: { title: string; sub: string; org: string; year: string; href: string }[];
  live?: ReactNode;
}) {
  const { meta } = content;
  const hero = heroIds.map(find).filter(Boolean) as ScreenDef[];
  const pairs = content.beforeAfter
    .map((p) => ({ ...p, before: find(p.beforeId), after: find(p.afterId) }))
    .filter((p): p is typeof p & { before: ScreenDef; after: ScreenDef } => Boolean(p.before && p.after));

  return (
    <main className={caseStudyFonts}>
      <Shell theme={theme}>
        <TitleRow theme={theme} name={meta.name} year={`’${meta.year.slice(2)}`} badge={meta.type} />

        {hero.length === 3 && <HeroBand theme={theme} screens={hero as [ScreenDef, ScreenDef, ScreenDef]}>{band}</HeroBand>}

        <ContextGrid
          theme={theme}
          statement={<Statement theme={theme} text={content.context} icons={icons} />}
          role={meta.role}
          targets={content.targets}
          facts={[
            { label: "Platform", value: meta.platform },
            { label: "Timeline", value: meta.timeline },
            ...(meta.team ? [{ label: "Team", value: meta.team }] : []),
            { label: "Tagline", value: meta.tagline },
          ]}
        />

        {/* The problem + insights */}
        <TextRow theme={theme} kicker="The problem" title={meta.tagline}>
          {paras(content.problem).map((p, i) => <p key={i}>{p}</p>)}
        </TextRow>
        <Row theme={theme}>
          <Kicker theme={theme}>What I found</Kicker>
          <div className="grid gap-px sm:grid-cols-2" style={{ background: theme.line, border: `1px solid ${theme.line}` }}>
            {content.insights.map((it, i) => (
              <Reveal key={it.title} delay={(i % 2) * 0.06}>
                <div className="h-full p-6 sm:p-8" style={{ background: theme.page }}>
                  <p className="text-[12px] mb-3" style={{ color: theme.muted }}>{String(i + 1).padStart(2, "0")}</p>
                  <p className="text-[17px] font-semibold tracking-[-0.01em] mb-2">{it.title}</p>
                  <p className="text-[14px] leading-[1.65]" style={{ opacity: 0.75 }}>{it.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Row>

        {/* Funnels */}
        <Row theme={theme}>
          <div className="flex items-baseline justify-between mb-8">
            <Kicker theme={theme}>(the usual approach)</Kicker>
          </div>
          <Reveal><Funnel theme={theme} title="Old funnel" data={content.oldFunnel} {...funnel} /></Reveal>
        </Row>
        <TextRow theme={theme} kicker="(testing concepts)" title="Longer, on purpose">
          {paras(content.testing).map((p, i) => <p key={i}>{p}</p>)}
        </TextRow>
        <Row theme={theme}>
          <Kicker theme={theme}>(personalisation first)</Kicker>
          <Reveal><Funnel theme={theme} title="New funnel" data={content.newFunnel} {...funnel} /></Reveal>
        </Row>

        {/* Long-form sections interleaved with before/after pairs */}
        {content.sections.map((s, i) => (
          <div key={s.key}>
            <TextRow theme={theme} kicker={s.kicker} title={s.title}>
              {paras(s.body).map((p, j) => <p key={j}>{p}</p>)}
            </TextRow>
            {pairs[i] && <BeforeAfter theme={theme} title={pairs[i].title} before={pairs[i].before} after={pairs[i].after} caption={pairs[i].caption} />}
          </div>
        ))}
        {pairs.slice(content.sections.length).map((p) => (
          <BeforeAfter key={p.key} theme={theme} title={p.title} before={p.before} after={p.after} caption={p.caption} />
        ))}

        {/* The full flow */}
        {flows.map((f) => {
          const items = f.ids.map(find).filter(Boolean).map((s) => ({ screen: s as ScreenDef, caption: (s as ScreenDef).title }));
          if (!items.length) return null;
          return (
            <Row theme={theme} key={f.title}>
              <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16 mb-12">
                <h2 className="font-medium tracking-[-0.025em] leading-[1.1]" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}>{f.title}</h2>
                {f.caption && <p className="text-[15px] leading-[1.65] max-w-[58ch]" style={{ opacity: 0.82 }}>{f.caption}</p>}
              </div>
              <ScreenStrip theme={theme} items={items} cols={items.length % 3 === 0 && items.length % 4 !== 0 ? 3 : 4} />
            </Row>
          );
        })}

        {live}

        {brand && (
          <Row theme={theme}>
            <Kicker theme={theme}>(identity)</Kicker>
            <Reveal>{brand}</Reveal>
          </Row>
        )}

        {/* Decisions */}
        <Row theme={theme}>
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="font-medium tracking-[-0.025em] leading-[1.1]" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}>Decisions I&rsquo;d defend</h2>
            <ol className="space-y-8">
              {content.decisions.map((d, i) => (
                <li key={d.title} className="grid grid-cols-[36px_1fr] gap-2">
                  <span className="text-[12px] pt-1" style={{ color: theme.muted }}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="text-[17px] font-semibold tracking-[-0.01em]">{d.title}</p>
                    <p className="mt-2 text-[14px] leading-[1.65] max-w-[62ch]" style={{ opacity: 0.75 }}>{d.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Row>

        <Results theme={theme} title="What difference would it make?" note="This is a self-initiated concept, so these are targets, not results. Each one names how I'd measure it." items={content.targets} />

        <TextRow theme={theme} kicker="(after launch)" title="How I&rsquo;d know it worked">
          {(Array.isArray(content.measure) ? content.measure : [content.measure]).map((m, i) => {
            const it = asItem(m as Item);
            return <p key={i}>{it.title && <strong className="font-semibold">{it.title}. </strong>}{it.body}</p>;
          })}
        </TextRow>
        <TextRow theme={theme} kicker="(next)" title="What I&rsquo;d test next">
          {content.next.map((n, i) => {
            const it = asItem(n);
            return <p key={i}>{it.title && <strong className="font-semibold">{it.title}. </strong>}{it.body}</p>;
          })}
        </TextRow>

        <MoreWork theme={theme} items={more} />
        <div className="px-5 sm:px-10 py-8 text-[12px]" style={{ borderTop: `1px solid ${theme.line}`, color: theme.muted }}>
          {meta.name} is a design concept by Femi Jimoh. It isn&rsquo;t a real company. Photography from Unsplash; credits in the repo.
        </div>
      </Shell>
    </main>
  );
}
