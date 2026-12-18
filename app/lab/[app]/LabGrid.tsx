"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ScreenCanvas, Phone } from "@/components/cs/Phone";
import { caseStudyFonts } from "@/components/cs/fonts";
import { allScreens as ojaScreens } from "@/components/oja/screens";
import { allScreens as soonerScreens } from "@/components/sooner/screens";
import { allScreens as ltScreens, peopleScreens } from "@/components/lastthings/screens";
import { BrowserCanvas } from "@/components/cs/Browser";

function Grid({ app }: { app: "oja" | "sooner" | "lastthings" }) {
  const q = useSearchParams();
  const only = q.get("id");
  const frame = q.get("frame") === "1";
  const list = (app === "oja" ? ojaScreens : app === "lastthings" ? [...ltScreens, ...peopleScreens] : soonerScreens).filter((s) => !only || only.split(",").includes(s.id) || (only.endsWith("*") && s.id.startsWith(only.slice(0, -1))));
  return (
    <main className={`${caseStudyFonts} px-6 py-10`} style={{ background: "#e9e7e2", minHeight: "100vh" }}>
      <p className="mb-6 text-xs text-[#111]/50">{list.length} screens · ?id=&lt;id&gt; to isolate · ?frame=1 for hardware</p>
      <div className="flex flex-wrap gap-8">
        {list.map((s) => (
          <figure key={s.id} id={s.id}>
            {s.kind === "web" ? (
              <BrowserCanvas><s.Component /></BrowserCanvas>
            ) : frame ? (
              <div style={{ width: 300 }}><Phone tone={s.tone} bg={s.bg}><s.Component /></Phone></div>
            ) : (
              <div style={{ boxShadow: "0 0 0 1px rgba(0,0,0,.12)" }}><ScreenCanvas tone={s.tone} bg={s.bg}><s.Component /></ScreenCanvas></div>
            )}
            <figcaption className="mt-2 text-xs text-[#111]/60">{s.title} <span className="text-[#111]/35">· {s.id}</span></figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}

export default function LabGrid({ app }: { app: "oja" | "sooner" | "lastthings" }) {
  return <Suspense><Grid app={app} /></Suspense>;
}
