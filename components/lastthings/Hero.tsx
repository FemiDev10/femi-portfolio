"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Phone } from "@/components/cs/Phone";
import type { ScreenDef } from "@/components/cs/types";
import { byId } from "./screens";
import { Grain, INK, LINE, MUTED, type GrainTone } from "./Editorial";

/* Title, main image, meta. Learned from Nitish Gannu's Pogo case study: an outcome sentence as the
   title, the real product as the main image on a grainy colour field, cropped by the frame so it feels
   like a window onto the app, and Role / Timeline / Team / Tools underneath.
   The main image plays: one phone, the moments Tolu meets in her first fortnight, each screen running
   its own motion. The segments under it are the timeline; the caption says what's happening. */

const MOMENTS: { id: string; date: string; title: string; sub: string; ms: number; tone: GrainTone }[] = [
  { id: "lt-welcome", date: "2 Dec", title: "Tell the bank once.", sub: "It's in the banking app she already has, under Help. Nothing new to download.", ms: 4200, tone: "dusk" },
  { id: "lt-relation", date: "2 Dec", title: "Say who has died.", sub: "Never assumed. It sets the words, and who can apply if there's no will.", ms: 6400, tone: "heather" },
  { id: "lt-home", date: "2 Dec", title: "One line for every year.", sub: "The home screen belongs to the person who died, without using a photo.", ms: 4600, tone: "clay" },
  { id: "lt-cert", date: "12 Dec", title: "Cover what hurts to read.", sub: "The certificate has to say how he died. It stays covered until she chooses to look.", ms: 6000, tone: "clay" },
  { id: "lt-pull", date: "12 Dec", title: "Pull off what should stop.", sub: "£418.81 a month was still trying to leave his account. Each payment comes away in the hand, and the total falls.", ms: 11500, tone: "dusk" },
  { id: "lt-funeral", date: "13 Dec", title: "Pay the funeral director.", sub: "Before probate, straight from his account. The name is checked with their bank first.", ms: 7000, tone: "clay" },
  { id: "lt-funeral-sent", date: "13 Dec", title: "Paid, and on its way.", sub: "Where the money is, when it lands, and a receipt kept for probate.", ms: 4800, tone: "sage" },
  { id: "lt-chat", date: "Any time", title: "Ask in her own words.", sub: "An assistant that knows his accounts. A person is one tap away.", ms: 6200, tone: "heather" },
  { id: "lt-probate", date: "Next", title: "Probate, in plain words.", sub: "Drag six weeks ahead and see what the grant opens up.", ms: 7200, tone: "sage" },
];

export function LastThingsHero({ meta }: { meta: [string, string][] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const playing = !reduce && !hover && inView;
  const m = MOMENTS[i];
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setI((k) => (k + 1) % MOMENTS.length), m.ms);
    return () => clearTimeout(id);
  }, [playing, i, m.ms]);
  const s = byId(m.id) as ScreenDef;

  return (
    <header className="px-5 pt-14 sm:px-10 sm:pt-20">
      <p className="text-[14px]" style={{ color: MUTED }}>Last Things, a concept for UK banks</p>
      <h1 className="mt-2 max-w-[30ch] text-[clamp(1.9rem,4vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.025em]" style={{ color: INK }}>
        Designing the bank&rsquo;s side of a death
      </h1>
      <p className="mt-3 text-[14px]" style={{ color: MUTED }}>Estimated read: 14 min</p>

      {/* The main image */}
      <div ref={ref} className="mt-8" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className="relative">
          <AnimatePresence initial={false}>
            <motion.div key={m.tone} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
              <Grain tone={m.tone} className="h-full" />
            </motion.div>
          </AnimatePresence>
          {/* The whole phone sits in frame, with room around it */}
          <div className="relative flex justify-center px-6 py-10 sm:py-14">
            <div className="w-[min(78%,330px)]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={m.id} inert
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}>
                  <Phone tone={s.tone} bg={s.bg}><s.Component /></Phone>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Timeline segments, then the caption: title in ink, the rest muted */}
        <div className="mt-4 flex gap-1.5" role="tablist" aria-label="Moments">
          {MOMENTS.map((x, k) => (
            <button key={x.id} role="tab" aria-selected={k === i} aria-label={`${x.date}: ${x.title}`} onClick={() => setI(k)} className="flex h-6 items-center" style={{ width: k === i ? 40 : 18 }}>
              <span className="relative block h-[3px] w-full overflow-hidden rounded-full" style={{ background: LINE }}>
                {k < i && <span className="absolute inset-0" style={{ background: INK }} />}
                {k === i && (
                  <motion.span key={`${i}-${playing}`} className="absolute inset-0 origin-left" style={{ background: INK }}
                    initial={{ scaleX: playing ? 0 : 1 }} animate={{ scaleX: 1 }} transition={playing ? { duration: x.ms / 1000, ease: "linear" } : { duration: 0 }} />
                )}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-2 min-h-[52px]" aria-live="polite">
          <p className="text-[15px]" style={{ color: INK }}><span className="tabular-nums" style={{ color: MUTED }}>{m.date}&ensp;</span>{m.title}</p>
          <p className="mt-1 max-w-[62ch] text-[15px] leading-[1.55]" style={{ color: MUTED }}>{m.sub}</p>
        </div>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
        {meta.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[14px]" style={{ color: INK }}>{k}</dt>
            <dd className="mt-1 whitespace-pre-line text-[14px] leading-[1.6]" style={{ color: MUTED }}>{v}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
