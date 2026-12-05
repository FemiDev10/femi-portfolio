"use client";

import { Phone } from "./Phone";
import { caseStudyFonts } from "./fonts";
import type { ScreenDef } from "./types";

/* Homepage card thumbnail: a brand-colour field with two live phones from the case study. */
export default function CaseThumb({ bg, screens }: { bg: string; screens: (ScreenDef | undefined)[] }) {
  const [a, b] = screens;
  return (
    <div className={`${caseStudyFonts} relative h-full w-full overflow-hidden`} style={{ background: bg }}>
      <div className="absolute left-[14%] top-[12%] w-[34%] rotate-[-4deg]">{a && <Phone tone={a.tone} bg={a.bg}><a.Component /></Phone>}</div>
      <div className="absolute right-[14%] top-[20%] w-[34%] rotate-[4deg]">{b && <Phone tone={b.tone} bg={b.bg}><b.Component /></Phone>}</div>
    </div>
  );
}
