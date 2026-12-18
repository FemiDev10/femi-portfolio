"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Phone } from "@/components/cs/Phone";
import { C, EASE_DRAWER, LiveContext, NavContext, PAYMENTS, stepScreen, type Step } from "./screens";
import { PEOPLE, ageOf, type Person, type Rel } from "./people";
import { YearMark } from "./craft";

const labelFor = (step: Step, p: Person, name: string): string => ({
  welcome: "Tell us about a death",
  relation: "Who are you here for?",
  role: "What's your part in this?",
  naming: `What do you call ${p.him}?`,
  verify: "What you can do, and when",
  home: `${name}'s accounts`,
  payments: "Payments still going out",
  cert: "Death certificate filed",
  funeral: "Pay for the funeral",
  funeralSent: "Sent to Hartley & Sons",
  probate: "Probate",
  chat: "Ask the assistant",
  helper: `Let ${p.helper} help`,
  pause: "Enough for today",
  who: "Who does what",
})[step];

/** Four people to start as. The wheel inside the phone has the rest. */
const people: Rel[] = ["dad", "husband", "sister", "son"];

const push = {
  enter: (d: number) => ({ x: d > 0 ? "100%" : "-30%", zIndex: d > 0 ? 2 : 1 }),
  center: { x: 0 },
  exit: (d: number) => ({ x: d > 0 ? "-30%" : "100%", zIndex: d > 0 ? 1 : 2 }),
};
const fade = { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } };

/** The whole journey, clickable. Payments you stop stay stopped; the path you took is written out beside the phone. */
export default function Prototype({ ink = C.ink, muted = C.ink2, line = C.rule }: { ink?: string; muted?: string; line?: string }) {
  const [path, setPath] = useState<Step[]>(["welcome"]);
  const [stopped, setStopped] = useState<string[]>([]);
  const [sheet, setSheet] = useState<string | null>(null);
  const [person, setPerson] = useState<Person>(PEOPLE.dad);
  const [noWill, setNoWill] = useState(PEOPLE.dad.noWill);
  const [name, setName] = useState(PEOPLE.dad.name);
  const [trail, setTrail] = useState<string[]>([labelFor("welcome", PEOPLE.dad, "")]);
  const step = path[path.length - 1];
  const Screen = stepScreen[step];
  const reduce = useReducedMotion();
  // Push forward from the right; going back to the screen you just left slides it in from the left, as iOS does.
  const [dir, setDir] = useState(1);
  const go = (next: Step) => { setDir(next === path[path.length - 2] ? -1 : 1); setSheet(null); setPath((p) => [...p, next]); setTrail((t) => [...t, labelFor(next, person, name)]); };
  const setRel = (r: Rel) => { const p = PEOPLE[r]; setPerson(p); setName(p.name); setNoWill(p.noWill); };
  const live = {
    person,
    setRel: (r: Rel) => { setRel(r); setTrail((t) => [...t, r === "other" ? "Someone else died" : `My ${r} has died`]); },
    noWill,
    setNoWill,
    cert: path.includes("cert"),
    paid: path.includes("funeralSent"),
    stopped,
    stop: (id: string) => { setStopped((s) => (s.includes(id) ? s : [...s, id])); setTrail((t) => [...t, `Stopped ${PAYMENTS.find((p) => p.id === id)!.name}`]); },
    unstop: (id: string) => { setStopped((s) => s.filter((x) => x !== id)); setTrail((t) => [...t, `Undid ${PAYMENTS.find((p) => p.id === id)!.name}`]); },
    name,
    setName: (n: string) => { setName(n); if (n !== name) setTrail((t) => [...t, `Calls ${person.him} “${n}”`]); },
    sheet,
    setSheet,
  };
  const reset = () => { setDir(-1); setRel("dad"); setPath(["welcome"]); setStopped([]); setSheet(null); setTrail([labelFor("welcome", PEOPLE.dad, "")]); };
  const jumps: { to: Step; text: string }[] = [{ to: "home", text: "Home" }, { to: "payments", text: "Payments" }, { to: "probate", text: "Probate" }, { to: "chat", text: "The assistant" }, { to: "pause", text: "Stop for today" }];

  return (
    <div className="grid items-start gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
      <div className="mx-auto w-full max-w-[340px]">
        <NavContext.Provider value={go}>
          <LiveContext.Provider value={live}>
            <Phone tone="dark" bg={C.paper}>
              <AnimatePresence initial={false} custom={dir}>
                <motion.div
                  key={path.length}
                  custom={dir}
                  variants={reduce ? fade : push}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduce ? 0.15 : 0.45, ease: EASE_DRAWER }}
                  className="absolute inset-0"
                >
                  <Screen />
                </motion.div>
              </AnimatePresence>
            </Phone>
          </LiveContext.Provider>
        </NavContext.Provider>
      </div>
      <div className="md:pt-8" style={{ color: ink }}>
        <p className="text-[13px] font-medium" style={{ color: muted }}>Sample data. Nothing is real.</p>
        <p className="mt-3 text-[15px] leading-[1.65] max-w-[46ch]">
          Start from the beginning and turn the word to say who has died, or pick someone below. The words, the names, who can apply for probate and the year mark all change. The screens don&rsquo;t.
        </p>
        <div role="radiogroup" aria-label="Who has died" className="mt-6 flex flex-wrap gap-2">
          {people.map((r) => (
            <button key={r} role="radio" aria-checked={person.rel === r} onClick={() => { setRel(r); if (path.length < 3) go("home"); }} className="flex items-center gap-2.5 rounded-full pl-2 pr-4 text-[15px] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]" style={{ minHeight: 48, boxShadow: `inset 0 0 0 ${person.rel === r ? 1.5 : 1}px ${person.rel === r ? ink : line}` }}>
              <YearMark name={PEOPLE[r].full} born={PEOPLE[r].born} years={ageOf(PEOPLE[r])} tint={PEOPLE[r].tint} size={34} quiet />
              A {r}
            </button>
          ))}
        </div>
        <p className="mt-8 text-[13px] font-medium" style={{ color: muted }}>Go to</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {jumps.map((j) => (
            <button key={j.to} onClick={() => go(j.to)} className="rounded-[10px] px-4 text-[14px] font-medium transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]" style={{ minHeight: 44, boxShadow: `inset 0 0 0 ${step === j.to ? 1.5 : 1}px ${step === j.to ? ink : line}`, background: "transparent", fontWeight: step === j.to ? 600 : 400 }}>
              {j.text}
            </button>
          ))}
        </div>
        <p className="mt-8 text-[13px] font-medium" style={{ color: muted }}>Your path</p>
        <ol className="mt-3 max-h-[360px] overflow-auto" aria-live="polite">
          {trail.map((p, i) => (
            <li key={i} className="flex gap-4 py-2 text-[15px]" style={{ borderTop: `1px solid ${line}`, fontWeight: i === trail.length - 1 ? 600 : 400 }}>
              <span className="w-6 tabular-nums" style={{ color: muted }}>{i + 1}</span>
              {p}
            </li>
          ))}
        </ol>
        <button onClick={reset} className="mt-6 text-[15px] font-semibold underline underline-offset-4 transition-opacity duration-150 active:opacity-50" style={{ minHeight: 44 }}>
          Start again
        </button>
      </div>
    </div>
  );
}
