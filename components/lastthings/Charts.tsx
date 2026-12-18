"use client";

/* Last Things: research charts for the case study page.
   Every number comes from docs/case-studies/last-things/literature-review.md (sections 1.5, 3 and 5), except the
   payment map, which is the persona's sample data and says so. Charts draw in when scrolled into view, keep
   identity off colour alone (labels, legends, patterns), and turn motion off under Reduce Motion. */

import { useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const K = {
  ink: "#1C1B18",
  ink2: "#5F5B53",
  rule: "#E6E3DC",
  peer: "#1C1B18",
  book: "#3F5E45",
  grey: "#C9C3B6",
  moss: "#3F5E45",
  ochre: "#93600F",
  wash: "#F6F4EF",
};
const ease = [0.23, 1, 0.32, 1] as const; // ease-out: things arriving
const HIDE = "inset(0 100% 0 0)", SHOW = "inset(0 0% 0 0)"; // left-to-right reveal; width never animates
const TAB = { fontVariantNumeric: "tabular-nums" as const };

function useShow(amount = 0.35) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount });
  const reduce = useReducedMotion();
  return { ref, on: seen || !!reduce, reduce: !!reduce };
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-[13px] leading-[1.6] max-w-[70ch]" style={{ color: K.ink2 }}>{children}</p>;
}

/* ── 1. How the review was done: records found, screened, kept, read in full ── */

export function SourceFlow() {
  const { ref, on, reduce } = useShow();
  const stages = [
    { n: 120, t: "Records found", s: "Web search, Crossref, Semantic Scholar, PubMed, ACM DL" },
    { n: 85, t: "Screened", s: "Title, abstract or landing page" },
    { n: 60, t: "Included", s: "Met the criteria and the source was checked to exist" },
    { n: 13, t: "Read directly", s: "In full or the relevant sections: 12 regulator, charity and statistics documents, 1 paper" },
  ];
  const split = [
    { n: 38, t: "Peer-reviewed", c: K.peer },
    { n: 6, t: "Books, chapters and articles", c: K.book },
    { n: 16, t: "Regulator, government, charity and industry", c: K.grey },
  ];
  return (
    <div ref={ref}>
      <div className="space-y-5">
        {stages.map((st, i) => (
          <div key={st.t} className="grid items-center gap-x-6 gap-y-1 sm:grid-cols-[180px_1fr]">
            <div>
              <p className="text-[15px] font-semibold">{st.t}</p>
              <p className="text-[12px] leading-[1.45]" style={{ color: K.ink2 }}>{st.s}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative h-[28px] flex-1">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-r-[4px]"
                  style={{ width: `${(st.n / 120) * 100}%`, background: i === 2 ? K.ink : i === 3 ? K.moss : "#D9D4C9" }}
                  initial={{ clipPath: reduce ? SHOW : HIDE }}
                  animate={on ? { clipPath: SHOW } : {}}
                  transition={{ duration: 0.7, delay: i * 0.14, ease }}
                />
              </div>
              <span className="w-10 text-right text-[17px]" style={TAB}>{st.n}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-2 sm:grid-cols-[180px_1fr]">
        <p className="text-[15px] font-semibold">The 60, by kind</p>
        <div>
          <motion.div className="flex h-[28px] gap-[2px] overflow-hidden"
            initial={{ clipPath: reduce ? SHOW : HIDE }} animate={on ? { clipPath: SHOW } : {}} transition={{ duration: 0.8, delay: 0.55, ease }}>
            {split.map((s) => (
              <div key={s.t} className="h-full first:rounded-l-[4px] last:rounded-r-[4px]" style={{ background: s.c, flexGrow: s.n }} />
            ))}
          </motion.div>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[13px]">
            {split.map((s) => (
              <li key={s.t} className="flex items-center gap-2"><span className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: s.c }} />{s.t} <span style={{ color: K.ink2, ...TAB }}>{s.n}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <Caption>A narrative review by one reviewer in one session, not a systematic review. Every DOI was checked against Crossref; psychology findings are reported from their abstracts.</Caption>
    </div>
  );
}

/* ── 2. Where the evidence for each theme comes from ── */

type Cell = { n: number; who: string };
const THEMES: { t: string; short: string; peer: Cell; book: Cell; grey: Cell }[] = [
  { short: "1", t: "Death in HCI: memory and data", peer: { n: 12, who: "Massimi, Odom, Moncur, Brubaker, Gach, Doyle" }, book: { n: 0, who: "" }, grey: { n: 0, who: "" } },
  { short: "2", t: "Grief, attention and decisions", peer: { n: 9, who: "Stroebe & Schut, Shear, Lundorff, Ward, Saavedra Pérez, O'Connor, Sweller, Mani" }, book: { n: 0, who: "" }, grey: { n: 0, who: "" } },
  { short: "3", t: "Administrative burden and sludge", peer: { n: 4, who: "Towers et al., Towers & Reed, Moynihan et al., Sunstein (2022)" }, book: { n: 2, who: "Herd & Moynihan, Sunstein (2019, law review)" }, grey: { n: 5, who: "UK Commission on Bereavement, Marie Curie, Which? (2), FCA" } },
  { short: "4", t: "Bereavement as regulated vulnerability", peer: { n: 0, who: "" }, book: { n: 0, who: "" }, grey: { n: 5, who: "FCA (4), Bereavement Principles" } },
  { short: "5", t: "Fraud and proportionate checks", peer: { n: 2, who: "Latulipe et al., Barber et al." }, book: { n: 0, who: "" }, grey: { n: 4, who: "Cifas (2), FCA, Chayn (Hussain)" } },
  { short: "6", t: "Care, tone and calm", peer: { n: 9, who: "Waycott, Chen, Randazzo (2), Nielsen, Massimi, Getty, Sas & Whittaker, Herron" }, book: { n: 3, who: "Friedman & Hendry, Norman, Weiser & Brown" }, grey: { n: 3, who: "OHID, Chayn (Hussain), Nielsen Norman Group" } },
  { short: "7", t: "A service that crosses organisations", peer: { n: 2, who: "Bitner et al., Towers et al." }, book: { n: 1, who: "Shostack" }, grey: { n: 3, who: "Marie Curie, Ministry of Justice, FCA" } },
];

export function EvidenceByTheme() {
  const { ref, on, reduce } = useShow(0.25);
  const [hover, setHover] = useState<string | null>(null);
  const max = 15;
  const kinds = [
    { k: "peer" as const, t: "Peer-reviewed", c: K.peer },
    { k: "book" as const, t: "Books, chapters and articles", c: K.book },
    { k: "grey" as const, t: "Regulator, government, charity", c: K.grey },
  ];
  return (
    <div ref={ref}>
      <ul className="mb-6 flex flex-wrap gap-x-6 gap-y-1 text-[13px]">
        {kinds.map((k) => <li key={k.k} className="flex items-center gap-2"><span className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: k.c }} />{k.t}</li>)}
      </ul>
      <div className="space-y-3">
        {THEMES.map((th, i) => {
          const total = th.peer.n + th.book.n + th.grey.n;
          return (
            <div key={th.t} className="grid items-center gap-x-6 gap-y-1 sm:grid-cols-[260px_1fr]">
              <p className="text-[14px]"><span className="mr-2 inline-block w-4" style={{ color: K.ink2, ...TAB }}>{th.short}</span>{th.t}</p>
              <div className="flex items-center gap-3">
                <motion.div className="flex h-[24px] flex-1 origin-left items-stretch gap-[2px]"
                  initial={{ scaleX: reduce ? 1 : 0 }} animate={on ? { scaleX: 1 } : {}} transition={{ duration: 0.6, delay: 0.06 * i, ease }}>
                  {kinds.map((k) => {
                    const c = th[k.k];
                    if (!c.n) return null;
                    const id = `${i}-${k.k}`;
                    return (
                      <button key={k.k} type="button" aria-label={`${th.t}: ${c.n} ${k.t.toLowerCase()} — ${c.who}`}
                        onMouseEnter={() => setHover(id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(id)} onBlur={() => setHover(null)}
                        className="relative first:rounded-l-[3px] last:rounded-r-[3px]" style={{ width: `${(c.n / max) * 100}%`, background: k.c, opacity: hover && hover !== id ? 0.45 : 1, transition: "opacity .15s ease" }}>
                        {hover === id && (
                          <span className="absolute bottom-[calc(100%+8px)] left-0 z-10 w-[260px] rounded-[8px] px-3 py-2 text-left text-[12px] leading-[1.45]" style={{ background: K.ink, color: "#fff" }}>
                            <strong style={TAB}>{c.n}</strong> {k.t.toLowerCase()}<br />{c.who}
                          </span>
                        )}
                      </button>
                    );
                  })}
                  <span className="flex-1" />
                </motion.div>
                <span className="w-6 text-right text-[15px]" style={TAB}>{total}</span>
              </div>
            </div>
          );
        })}
      </div>
      <Caption>Sources cited under each theme in the review&rsquo;s summary table; some sources appear under more than one theme. Hover or tab to a segment to see who. The pattern is the finding: the work on death and grief (themes 1 and 2) is entirely peer-reviewed but is about memory and cognition, while the money itself (themes 3, 4 and 7) leans much more on regulators, charities and consumer bodies.</Caption>
    </div>
  );
}

/* ── 3. The load on one bereaved person, out of 100 ── */

const LOAD: { p: number; t: string; src: string; note?: string }[] = [
  { p: 61, t: "had difficulty with at least one practical or admin task", src: "UK Commission on Bereavement, 2022 (adults with admin responsibilities)" },
  { p: 59, t: "had never heard of Tell Us Once", src: "Marie Curie, 2024 (Opinium, n = 2,500)", note: "Tell Us Once is a free government service. After the death is registered, one call or form tells the council, the DWP (pensions and benefits), HMRC, the DVLA and the Passport Office. Most people don’t know it exists, so they ring each one themselves." },
  { p: 40, t: "sent at least five copies of the death certificate", src: "Marie Curie, 2024" },
  { p: 31, t: "spoke to five or more people at one organisation", src: "Marie Curie, 2024" },
  { p: 28, t: "took seven months or more to close the accounts", src: "Marie Curie, 2024" },
  { p: 26, t: "had to tell ten or more organisations", src: "Marie Curie, 2024" },
];

export function LoadDots() {
  const { ref, on, reduce } = useShow(0.2);
  const [i, setI] = useState(0);
  const cur = LOAD[i];
  return (
    <div ref={ref} className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
      <div>
        <div role="tablist" aria-label="Statistic" className="flex flex-col">
          {LOAD.map((l, j) => (
            <button key={l.t} role="tab" aria-selected={i === j} onClick={() => setI(j)} className="grid grid-cols-[56px_1fr] items-baseline gap-3 py-3 text-left" style={{ borderTop: `1px solid ${K.rule}` }}>
              <span className="text-[22px] tracking-[-0.02em]" style={{ ...TAB, fontWeight: i === j ? 600 : 300, color: i === j ? K.ink : K.ink2 }}>{l.p}%</span>
              <span className="text-[15px] leading-[1.45]" style={{ color: i === j ? K.ink : K.ink2 }}>{l.t}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-[12px]" style={{ color: K.ink2 }}>Source: {cur.src}</p>
      </div>
      <div>
        <div className="grid grid-cols-10 gap-[6px]" aria-label={`${cur.p} out of 100 people ${cur.t}`} role="img">
          {Array.from({ length: 100 }).map((_, d) => {
            const filled = on && d < cur.p;
            return (
              <motion.span key={d} className="aspect-square rounded-full"
                animate={{ backgroundColor: filled ? K.ink : "rgba(0,0,0,0)", borderColor: filled ? K.ink : "#CFC9BD" }}
                transition={{ duration: reduce ? 0 : 0.25, delay: reduce ? 0 : (filled ? d * 0.006 : 0) }}
                style={{ borderWidth: 1.25, borderStyle: "solid" }} />
            );
          })}
        </div>
        <p className="mt-4 text-[15px] leading-[1.5]"><strong style={TAB}>{cur.p}</strong> in every 100 bereaved people{cur.p === 61 ? " handling the admin" : ""} {cur.t}.</p>
        {cur.note && <p className="mt-3 text-[14px] leading-[1.55]" style={{ color: K.ink2 }}>{cur.note}</p>}
      </div>
    </div>
  );
}

/* ── 4. Probate: the average hides two very different waits ── */

export function ProbateWeeks() {
  const { ref, on, reduce } = useShow(0.4);
  const rows = [
    { w: 2, t: "Grant not stopped", s: "Most applications", c: K.moss },
    { w: 5, t: "Average, all probate grants", s: "April to June 2026", c: "#9C978B" },
    { w: 14, t: "Grant stopped", s: "A dispute, a will problem or a query", c: K.ink },
  ];
  const ticks = [0, 2, 4, 6, 8, 10, 12, 14, 16];
  return (
    <div ref={ref}>
      <div className="space-y-4">
        {rows.map((r, i) => (
          <div key={r.t} className="grid items-center gap-x-6 gap-y-1 sm:grid-cols-[200px_1fr]">
            <div><p className="text-[15px] font-semibold">{r.t}</p><p className="text-[12px]" style={{ color: K.ink2 }}>{r.s}</p></div>
            <div className="relative h-[28px]">
              <motion.div className="absolute inset-y-0 left-0 flex items-center justify-end rounded-r-[4px] pr-2" style={{ width: `${(r.w / 16) * 100}%`, background: r.c }}
                initial={{ clipPath: reduce ? SHOW : HIDE }} animate={on ? { clipPath: SHOW } : {}} transition={{ duration: 0.8, delay: i * 0.12, ease }}>
                <span className="text-[13px] font-semibold" style={{ color: r.c === K.ink || r.c === K.moss ? "#fff" : K.ink, ...TAB }}>{r.w} wk</span>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid sm:grid-cols-[200px_1fr] sm:gap-x-6">
        <span />
        <div className="relative h-5 text-[11px]" style={{ color: K.ink2, borderTop: `1px solid ${K.rule}` }}>
          {ticks.map((t) => <span key={t} className="absolute top-1 -translate-x-1/2" style={{ left: `${(t / 16) * 100}%`, ...TAB }}>{t}</span>)}
        </div>
      </div>
      <Caption>Mean weeks from application to probate grant, England and Wales. Letters of administration without a will took about 10. Ministry of Justice, Family Court Statistics Quarterly, April to June 2026 (published 24 September 2026). This is why the tracker gives two numbers, not one.</Caption>
    </div>
  );
}

/* ── 5. How the list of payments is built: 12 months of Peter's account (sample data) ── */

const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const ROWS: { n: string; amt: string; hits: number[]; regular: boolean; note?: string }[] = [
  { n: "Lewisham council tax", amt: "£142.18", hits: [0, 1, 4, 5, 6, 7, 8, 9, 10, 11], regular: true, note: "10 instalments a year" },
  { n: "Bola Adeyemi", amt: "£100.00", hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true },
  { n: "Aviva home insurance", amt: "£52.40", hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true },
  { n: "Sky", amt: "£46.00", hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true },
  { n: "PureGym", amt: "£24.99", hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true },
  { n: "EE", amt: "£18.00", hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true },
  { n: "TV Licence", amt: "£13.25", hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true },
  { n: "Spotify", amt: "£11.99", hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true },
  { n: "RNLI", amt: "£10.00", hits: [3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true, note: "Started in March" },
  { n: "State Pension (in)", amt: "£739.60", hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], regular: true, note: "Every 4 weeks" },
  { n: "Argos", amt: "£34.99", hits: [4], regular: false, note: "Once: not regular" },
  { n: "Hospital car park", amt: "varies", hits: [8, 9, 10], regular: false, note: "Amount changes: not regular" },
];

export function PaymentMap() {
  const { ref, on, reduce } = useShow(0.2);
  const [onlyRegular, setOnlyRegular] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  return (
    <div ref={ref}>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button onClick={() => setOnlyRegular(false)} className="rounded-[10px] px-4 text-[14px]" style={{ minHeight: 40, background: !onlyRegular ? K.ink : "transparent", color: !onlyRegular ? "#fff" : K.ink, boxShadow: onlyRegular ? `inset 0 0 0 1px ${K.rule}` : "none" }}>Everything that left</button>
        <button onClick={() => setOnlyRegular(true)} className="rounded-[10px] px-4 text-[14px]" style={{ minHeight: 40, background: onlyRegular ? K.ink : "transparent", color: onlyRegular ? "#fff" : K.ink, boxShadow: !onlyRegular ? `inset 0 0 0 1px ${K.rule}` : "none" }}>What the bank keeps</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-[13px]">
          <thead>
            <tr>
              <th className="pb-2 text-left font-normal" style={{ color: K.ink2 }}>Payment</th>
              {MONTHS.map((m) => <th key={m} className="pb-2 font-normal" style={{ color: K.ink2, width: 34 }}>{m}</th>)}
              <th className="pb-2 pl-3 text-right font-normal" style={{ color: K.ink2 }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r, ri) => {
              const hide = onlyRegular && !r.regular;
              return (
                <motion.tr key={r.n} animate={{ opacity: hide ? 0.12 : 1 }} transition={{ duration: 0.2, ease: "easeInOut" }} style={{ borderTop: `1px solid ${K.rule}` }}>
                  <td className="py-[7px] pr-3">
                    <span style={{ color: r.regular ? K.ink : K.ink2 }}>{r.n}</span>
                    {r.note && <span className="ml-2 text-[12px]" style={{ color: K.ink2 }}>{r.note}</span>}
                  </td>
                  {MONTHS.map((m, mi) => {
                    const hit = r.hits.includes(mi);
                    const id = `${ri}-${mi}`;
                    return (
                      <td key={m} className="relative text-center">
                        {hit && (
                          <motion.span
                            onMouseEnter={() => setTip(id)} onMouseLeave={() => setTip(null)}
                            className="mx-auto block h-[12px] w-[12px] rounded-full"
                            style={{ background: r.regular ? (r.n.includes("(in)") ? K.moss : K.ink) : "transparent", border: r.regular ? "none" : `1.25px solid ${K.ink2}` }}
                            initial={reduce ? { opacity: 0 } : { scale: 0.5, opacity: 0 }} animate={on ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 0.25, ease, delay: reduce ? 0 : mi * 0.04 + ri * 0.02 }} />
                        )}
                        {tip === id && (
                          <span className="pointer-events-none absolute bottom-[calc(100%+2px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-[6px] px-2 py-1 text-[12px]" style={{ background: K.ink, color: "#fff" }}>
                            {r.n} · {m} · {r.amt}
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td className="py-[7px] pl-3 text-right" style={TAB}>{r.amt}</td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Caption>Peter&rsquo;s sample account, December 2025 to November 2026. Filled dots are payments the bank would list; open dots don&rsquo;t qualify. The rule I&rsquo;d test: the same payee, a similar amount, at least three times in twelve months, or any Direct Debit or standing order still set up. Money in (green) is listed too, because a pension paid after a death has to be returned.</Caption>
    </div>
  );
}
