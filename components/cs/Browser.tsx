"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Desktop browser window for staff-side web views. Content is a fixed 1280×800 canvas scaled to fit. */
export const WEB_W = 1280;
export const WEB_H = 800;
const BAR = 44;

export function BrowserCanvas({ children, url = "sooner.example/staff", bg = "#fff" }: { children: ReactNode; url?: string; bg?: string }) {
  return (
    <div className="overflow-hidden" style={{ width: WEB_W, height: WEB_H + BAR, borderRadius: 12, background: bg, boxShadow: "0 0 0 1px rgba(0,0,0,.1), 0 40px 80px -40px rgba(0,0,0,.35)" }}>
      <div className="flex items-center gap-3 px-4" style={{ height: BAR, background: "#EDEDEA", borderBottom: "1px solid rgba(0,0,0,.08)" }}>
        <span className="flex gap-2">{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} className="inline-block rounded-full" style={{ width: 12, height: 12, background: c }} />)}</span>
        <span className="mx-auto rounded-md px-24 text-[12px]" style={{ height: 26, lineHeight: "26px", background: "#fff", color: "#6b6b6b", fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif" }}>{url}</span>
        <span style={{ width: 52 }} />
      </div>
      <div className="relative" style={{ width: WEB_W, height: WEB_H }}>{children}</div>
    </div>
  );
}

export function Browser({ children, url, bg }: { children: ReactNode; url?: string; bg?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / WEB_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="w-full" style={{ height: (WEB_H + BAR) * scale }}>
      <div className="origin-top-left" style={{ transform: `scale(${scale})`, width: WEB_W }}>
        <BrowserCanvas url={url} bg={bg}>{children}</BrowserCanvas>
      </div>
    </div>
  );
}
