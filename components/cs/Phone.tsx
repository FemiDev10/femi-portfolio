"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* iPhone frame for live React screens.
   The screen is a fixed 390×844pt canvas; the frame scales to its container's width.
   Status bar (top 54pt) and home indicator (bottom 34pt) are drawn by the frame, so
   screens must keep content out of those safe areas. */

export const SCREEN_W = 390;
export const SCREEN_H = 844;
export const SAFE_TOP = 54;
export const SAFE_BOTTOM = 34;

const BEZEL = 12, BAND = 3;
const OUTER_W = SCREEN_W + (BEZEL + BAND) * 2;
const OUTER_H = SCREEN_H + (BEZEL + BAND) * 2;

function useFit(width: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return { ref, scale };
}

function StatusBar({ tone }: { tone: "dark" | "light" }) {
  const c = tone === "light" ? "#fff" : "#111";
  return (
    <div
      className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[34px] pointer-events-none"
      style={{ height: SAFE_TOP, color: c, fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif" }}
    >
      <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em", paddingTop: 4 }}>9:41</span>
      <span className="flex items-center gap-[6px]" style={{ paddingTop: 4 }}>
        <svg width="18" height="12" viewBox="0 0 17 11" aria-hidden><rect y="7" width="3" height="4" rx="1" fill={c} /><rect x="4.6" y="5" width="3" height="6" rx="1" fill={c} /><rect x="9.2" y="2.5" width="3" height="8.5" rx="1" fill={c} /><rect x="13.8" width="3" height="11" rx="1" fill={c} /></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden><path d="M8 2.5c2.3 0 4.4.9 6 2.4l1-1.1A10 10 0 0 0 8 1 10 10 0 0 0 1 3.8l1 1.1a8.5 8.5 0 0 1 6-2.4zm0 3c1.5 0 2.8.6 3.8 1.5l1-1.1A7 7 0 0 0 8 4a7 7 0 0 0-4.8 1.9l1 1.1C5.2 6.1 6.5 5.5 8 5.5zm0 3c.7 0 1.3.3 1.7.7L8 11 6.3 9.2c.4-.4 1-.7 1.7-.7z" fill={c} /></svg>
        <svg width="27" height="13" viewBox="0 0 24 12" aria-hidden><rect x=".5" y=".5" width="20" height="11" rx="3.5" fill="none" stroke={c} opacity=".4" /><rect x="2" y="2" width="17" height="8" rx="2" fill={c} /><rect x="21.5" y="4" width="1.6" height="4" rx=".8" fill={c} opacity=".4" /></svg>
      </span>
    </div>
  );
}

/** The bare 390×844 screen with status bar, island and home indicator. No hardware. */
export function ScreenCanvas({ children, tone = "dark", bg = "#fff" }: { children: ReactNode; tone?: "dark" | "light"; bg?: string }) {
  return (
    <div className="relative overflow-hidden" style={{ width: SCREEN_W, height: SCREEN_H, background: bg }}>
      {children}
      <StatusBar tone={tone} />
      <div className="absolute left-1/2 top-[11px] z-40 h-[35px] w-[122px] -translate-x-1/2 rounded-full bg-black" />
      <div
        className="absolute bottom-[8px] left-1/2 z-40 h-[5px] w-[136px] -translate-x-1/2 rounded-full"
        style={{ background: tone === "light" ? "rgba(255,255,255,.9)" : "rgba(0,0,0,.85)" }}
      />
    </div>
  );
}

/** A live screen inside realistic iPhone hardware, scaled to fill its container's width. */
export function Phone({
  children,
  tone = "dark",
  bg = "#fff",
  shadow = true,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  bg?: string;
  shadow?: boolean;
}) {
  const PAD = 6;
  const { ref, scale } = useFit(OUTER_W + PAD * 2);
  return (
    <div ref={ref} className="w-full" style={{ height: (OUTER_H + PAD * 2) * scale }}>
      <div className="origin-top-left" style={{ transform: `scale(${scale})`, padding: PAD, width: OUTER_W + PAD * 2 }}>
        <div className="relative" style={{ width: OUTER_W, height: OUTER_H }}>
          <span className="absolute rounded-l-[3px]" style={{ left: -4, top: 170, width: 5, height: 32, background: "#2c2c30" }} />
          <span className="absolute rounded-l-[3px]" style={{ left: -4, top: 228, width: 5, height: 62, background: "#2c2c30" }} />
          <span className="absolute rounded-l-[3px]" style={{ left: -4, top: 302, width: 5, height: 62, background: "#2c2c30" }} />
          <span className="absolute rounded-r-[3px]" style={{ right: -4, top: 256, width: 5, height: 98, background: "#2c2c30" }} />
          <div
            className="absolute inset-0 rounded-[68px]"
            style={{
              background: "linear-gradient(145deg,#4a4a50 0%,#1d1d21 30%,#3b3b41 52%,#18181b 78%,#3a3a40 100%)",
              padding: BAND,
              boxShadow: shadow ? "0 60px 100px -50px rgba(17,17,17,.55), 0 30px 50px -35px rgba(17,17,17,.4)" : undefined,
            }}
          >
            <div className="h-full w-full rounded-[65px] bg-black" style={{ padding: BEZEL, boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.07)" }}>
              <div className="relative h-full w-full overflow-hidden rounded-[53px]">
                <ScreenCanvas tone={tone} bg={bg}>{children}</ScreenCanvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
